import { Fragment } from "react";
import { MissionMotion } from "@/components/MissionMotion";
import { mission } from "@/content/site";

// Each word's place in the order the title's words unfold (app/globals.css, unfold).
const order = ["[--unfold-index:0]", "[--unfold-index:1]", "[--unfold-index:2]"];

/**
 * A paragraph as its words, each in a span the scroll lights in turn
 * (components/MissionMotion.tsx). The spaces between them stay text, so the
 * paragraph reads, wraps and copies as plain text.
 */
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-word="">{word}</span>
    </Fragment>
  ));
}

/**
 * Home, section 2: the name spelled out, then the mission and the vision,
 * centred, with no card and no border.
 *
 * The title starts as "BEE" and unfolds into "Building Energy Engine", and the
 * text turns white word by word as the reader scrolls (DESIGN.md, Motion;
 * components/MissionMotion.tsx). Screen readers get the title once, as one
 * line, whatever it shows: both of its layers are hidden from them. The words
 * layer is always laid out, so the title has its final height from the start.
 */
export function Mission() {
  const { title } = mission;

  return (
    <section aria-labelledby="mission-heading" className="section-x section-y">
      <MissionMotion className="mx-auto flex max-w-4xl flex-col items-center gap-12 text-center">
        <h2 id="mission-heading" data-unfold="" className="unfold-title relative w-full type-display text-text">
          <span className="sr-only">{mission.heading}</span>
          <span aria-hidden="true" className="unfold-short text-brand">
            {title.short}
          </span>
          <span aria-hidden="true" className="unfold-words">
            {title.words.map((word, index) => (
              <Fragment key={word}>
                {index > 0 && " "}
                <span className={`unfold-word ${order[index]}`}>
                  <span className="unfold-initial text-brand">{word[0]}</span>
                  <span className="unfold-window">
                    <span className="unfold-letters">{word.slice(1)}</span>
                  </span>
                </span>
              </Fragment>
            ))}
          </span>
        </h2>

        <div data-scroll-text="" className="flex max-w-measure flex-col gap-6 text-pretty type-lead text-text">
          {mission.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <Words text={paragraph} />
            </p>
          ))}
        </div>
      </MissionMotion>
    </section>
  );
}
