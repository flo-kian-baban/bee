"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** The same media queries that gate this motion in app/globals.css. */
const MOTION = "(prefers-reduced-motion: no-preference)";
const UNFOLD = `(scripting: enabled) and ${MOTION}`;

/**
 * On a screen too short to hold the title's share of the section, the title
 * unfolds once the section fills this much of the screen instead, while the
 * title is still in view.
 */
const UNFOLD_SCREEN = 0.75;

/** A character's box in a text node, or nothing if the node is not text. */
function letterBox(node: ChildNode | null | undefined, index: number) {
  if (!(node instanceof Text) || index >= node.length) return undefined;
  const range = document.createRange();
  range.setStart(node, index);
  range.setEnd(node, index + 1);
  return range.getBoundingClientRect();
}

type Place = { x: number; y: number };

/**
 * Where each word of the title stands before each step of the unfold. Before
 * step s, the first s words are open in their own lines, and the rest are
 * still folded to their initials, together, as close as the letters of the
 * short form: after the last open word if the next word shares its line, at
 * the start of the next word's line otherwise. Every line is centred on what
 * it holds. `letters` are the short form's letters and `boxes` the words in
 * their final places; before the first step, the initials stand exactly on
 * the letters.
 */
function unfoldStages(letters: DOMRect[], boxes: DOMRect[]): Place[][] {
  const count = boxes.length;
  const centre = (letters[0].left + letters[count - 1].right) / 2;
  const sameLine = (a: number, b: number) => Math.abs(boxes[a].top - boxes[b].top) < 1;

  return boxes.map((_, stage) => {
    const places: Place[] = [];
    for (let first = 0; first < count; ) {
      let last = first;
      while (last + 1 < count && sameLine(first, last + 1)) last++;

      // What this line holds, each with its distance from the line's start.
      const held: [word: number, offset: number][] = [];
      let width = 0;
      for (let word = first; word <= Math.min(last, stage); word++) {
        if (held.length > 0) width += boxes[word].left - boxes[word - 1].right;
        if (word < stage) {
          held.push([word, width]);
          width += boxes[word].width;
        } else {
          for (let folded = stage; folded < count; folded++) {
            held.push([folded, width + letters[folded].left - letters[stage].left]);
          }
          width += letters[count - 1].right - letters[stage].left;
        }
      }
      for (const [word, offset] of held) places[word] = { x: centre - width / 2 + offset, y: boxes[first].top };
      first = last + 1;
    }
    return places;
  });
}

/**
 * The Mission section's motion (DESIGN.md, Motion), around its title and text.
 *
 * Unfold: once enough of the section is in view, the title's short form gives
 * way to its words, once. This measures where each letter of the short form
 * stands and where each word belongs, works out where the words stand before
 * each step, and CSS moves them from one to the next (app/globals.css,
 * unfold).
 *
 * Scroll text: each word turns from dim brand to white as the scroll brings
 * it up to the reading line, a little below the middle of the screen, and
 * the words of a line turn one after another, left to right, as the line
 * crosses it. The reading line's furthest place in the page is all that is
 * kept, and it only moves down, so a word that has turned white stays white
 * when the reader scrolls back up. Words in view as the page loads are white
 * from the start, so nothing in view changes colour unasked.
 *
 * Scrolling stays the browser's own. The scroll listener is passive and only
 * asks for a frame; each frame reads the scroll position once and writes the
 * few words that are turning. It is removed once every word is white and the
 * title has unfolded. With reduced motion none of this runs, and the title
 * and the text keep their final state.
 */
export function MissionMotion({ children, className }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia(MOTION).matches) return;

    const section = root.closest("section") ?? root;
    const title = root.querySelector<HTMLElement>("[data-unfold]");
    const text = root.querySelector<HTMLElement>("[data-scroll-text]");
    const words = text ? [...text.querySelectorAll<HTMLElement>("[data-word]")] : [];

    const tokens = getComputedStyle(document.documentElement);
    const token = (name: string) => parseFloat(tokens.getPropertyValue(name));
    const unfoldAt = token("--unfold-at");
    const readingLine = token("--scroll-text-line");
    const band = token("--scroll-text-band");

    let folded = Boolean(title && window.matchMedia(UNFOLD).matches && !title.hasAttribute("data-unfolded"));
    let armed = false;
    let running = false;
    let cancelled = false;
    let frame = 0;
    // Page coordinates: the section, and for each word the place the reading
    // line must reach for it to be white.
    let sectionTop = 0;
    let sectionHeight = 0;
    let reach: number[] = [];
    /** The furthest down the page the reading line has been. */
    let furthest = 0;
    /** How white each word is, from 0 to 1, and the first word not yet white. */
    const lit = words.map(() => 0);
    let next = 0;

    const measure = () => {
      const { scrollY } = window;
      const box = section.getBoundingClientRect();
      sectionTop = box.top + scrollY;
      sectionHeight = box.height;
      if (!text || !armed) return;
      // A word's place is its line's, plus its share of the way along the
      // line: a line's words turn in order while the line crosses the
      // reading line, and the next line follows on.
      const column = text.getBoundingClientRect();
      const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
      reach = words.map((word) => {
        const wordBox = word.getBoundingClientRect();
        // A word's box sits in the middle of its line.
        const lineTop = (wordBox.top + wordBox.bottom - lineHeight) / 2 + scrollY;
        return lineTop + (lineHeight * (wordBox.left - column.left)) / column.width;
      });
    };

    const light = (index: number, value: number) => {
      if (value <= lit[index]) return;
      lit[index] = value;
      words[index].style.setProperty("--lit", value.toFixed(3));
    };

    const unfold = () => {
      if (!title) return;
      folded = false;
      const short = title.querySelector(".unfold-short")?.firstChild;
      const titleWords = [...title.querySelectorAll<HTMLElement>(".unfold-word")];
      const letters = titleWords.map((_, index) => letterBox(short, index));
      const boxes = titleWords.map((word) => word.getBoundingClientRect());
      if (letters.every((letter) => letter !== undefined)) {
        // How far each word stands from its own place before each step.
        unfoldStages(letters, boxes).forEach((places, stage) => {
          titleWords.forEach((word, index) => {
            word.style.setProperty(`--unfold-x${stage}`, `${places[index].x - boxes[index].left}px`);
            word.style.setProperty(`--unfold-y${stage}`, `${places[index].y - boxes[index].top}px`);
          });
        });
      }
      title.setAttribute("data-unfolded", "");
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      observer.disconnect();
    };

    /** Every word is white: the text goes back to its own colour. */
    const disarm = () => {
      armed = false;
      text?.removeAttribute("data-armed");
      for (const word of words) word.style.removeProperty("--lit");
    };

    const update = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;

      if (folded && scrollY + innerHeight - sectionTop >= Math.min(unfoldAt * sectionHeight, UNFOLD_SCREEN * innerHeight)) {
        unfold();
      }

      if (armed) {
        furthest = Math.max(furthest, scrollY + innerHeight * readingLine);
        while (next < words.length && reach[next] <= furthest) light(next++, 1);
        for (let index = next; index < words.length && reach[index] - band < furthest; index++) {
          light(index, (furthest - reach[index] + band) / band);
        }
        if (next === words.length) disarm();
      }

      if (!folded && !armed) stop();
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function remeasure() {
      measure();
      schedule();
    }
    const observer = new ResizeObserver(remeasure);

    // Lines are measured once the fonts are in, so each word is on its line.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      running = true;
      if (text && words.length > 0) {
        armed = true;
        text.setAttribute("data-armed", "");
        // Words in view now are white from the start.
        furthest = window.scrollY + window.innerHeight;
      }
      measure();
      update();
      if (!running) return;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", remeasure);
      observer.observe(root);
    });

    return () => {
      cancelled = true;
      if (running) stop();
      if (armed) disarm();
    };
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
