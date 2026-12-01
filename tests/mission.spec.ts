import { expect, test, type Page } from "@playwright/test";
import { hero, mission, problem } from "../content/site";
import { home } from "./pages";

// The Mission section (CLAUDE.md, Key behaviours; DESIGN.md, Motion): under
// the hero, a title that starts as "BEE" and unfolds once into "Building
// Energy Engine", and text that turns from dim brand to white, word by word,
// as the reader scrolls. With reduced motion or without script, the title
// shows its words and the text is white.

const section = (page: Page) => page.locator("section[aria-labelledby='mission-heading']");
const title = (page: Page) => page.locator("#mission-heading");
const short = (page: Page) => title(page).locator(".unfold-short");
const unfolded = (page: Page) => title(page).locator(".unfold-words");
const text = (page: Page) => section(page).locator("[data-scroll-text]");

const WHITE = "rgb(255, 255, 255)";
/** White, as the browser reports it for plain text or for a word the scroll has turned fully white. */
const isWhite = (colour: string | undefined) => colour === WHITE || colour === "color(srgb 1 1 1)";
/** The longest the title may take to unfold. */
const UNFOLD_MAX_MS = 1600;

/** Loads Home and waits until the section's motion is set up: its text is armed. */
async function open(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.goto(home.path);
  await expect(text(page)).toHaveAttribute("data-armed");
}

/** Scrolls to `top` at once, and waits for the frame that follows the scroll. */
async function scrollTo(page: Page, top: number) {
  await page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, top);
}

/** The scroll position that puts `share` of the section in view from the bottom of the screen. */
function scrollWith(page: Page, share: number) {
  return section(page).evaluate((element, portion) => {
    const box = element.getBoundingClientRect();
    return box.top + window.scrollY + portion * box.height - window.innerHeight;
  }, share);
}

/** Where the title and the text stand in the page, and the title's height. */
function layout(page: Page) {
  return section(page).evaluate((element) => {
    const heading = element.querySelector("h2") as HTMLElement;
    const body = element.querySelector("[data-scroll-text]") as HTMLElement;
    return {
      titleHeight: heading.getBoundingClientRect().height,
      lineHeight: parseFloat(getComputedStyle(heading).lineHeight),
      textTop: body.getBoundingClientRect().top + window.scrollY,
      sectionHeight: element.getBoundingClientRect().height,
    };
  });
}

/** Each word of the text: how white it is, and where its line stands on the screen. */
function words(page: Page) {
  return text(page).evaluate((element) => {
    const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
    return [...element.querySelectorAll<HTMLElement>("[data-word]")].map((word) => ({
      lit: Number(word.style.getPropertyValue("--lit") || 0),
      colour: getComputedStyle(word).color,
      // The bottom of the word's line: its box sits in the middle of the line.
      lineBottom: (word.getBoundingClientRect().top + word.getBoundingClientRect().bottom + lineHeight) / 2,
    }));
  });
}

test("the section sits between the hero and the Problem section, with CONTENT.md's words", async ({ page }) => {
  await page.goto(home.path);
  const order = await page
    .locator("main > section")
    .evaluateAll((sections) => sections.slice(0, 3).map((element) => element.getAttribute("aria-labelledby")));
  expect(order).toEqual(["hero-heading", "mission-heading", "problem-heading"]);
  await expect(page.getByRole("heading", { level: 1, name: hero.headline })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: problem.heading })).toBeAttached();

  // Real text: each paragraph reads as CONTENT.md has it.
  expect(await section(page).locator("p").allInnerTexts()).toEqual(mission.paragraphs);
  // No card and no border around it.
  await expect(section(page)).toHaveCSS("border-top-width", "0px");
  await expect(section(page)).toHaveCSS("border-bottom-width", "0px");
});

test("screen readers get the title once, whatever it shows", async ({ page }) => {
  await open(page, 1440, 900);
  await expect(page.getByRole("heading", { name: mission.heading, exact: true })).toHaveCount(1);
  await expect(title(page)).toHaveAccessibleName(mission.heading);
  await expect(short(page)).toHaveAttribute("aria-hidden", "true");
  await expect(unfolded(page)).toHaveAttribute("aria-hidden", "true");

  await scrollTo(page, await scrollWith(page, 1));
  await expect(title(page)).toHaveAttribute("data-unfolded");
  await expect(title(page)).toHaveAccessibleName(mission.heading);
});

for (const [width, height] of [
  [1440, 900],
  [375, 812],
]) {
  test(`at ${width}px, the title starts as its short form and unfolds once into its words, without moving the text`, async ({
    page,
  }) => {
    await open(page, width, height);
    const brand = await page.evaluate(() => {
      const probe = document.createElement("span");
      probe.className = "text-brand";
      document.body.append(probe);
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    });

    // The title and the text are centred.
    await expect(title(page)).toHaveCSS("text-align", "center");
    await expect(text(page).locator("p").first()).toHaveCSS("text-align", "center");
    const centres = await section(page).evaluate((element) =>
      [element, element.querySelector("h2"), element.querySelector("[data-scroll-text]")].map((part) => {
        const box = (part as Element).getBoundingClientRect();
        return (box.left + box.right) / 2;
      }),
    );
    expect(centres[1]).toBeCloseTo(centres[0], 0);
    expect(centres[2]).toBeCloseTo(centres[0], 0);

    // Below the trigger, it shows "BEE" in brand, at the height its words will need.
    await expect(short(page)).toHaveText(mission.title.short);
    await expect(short(page)).toHaveCSS("display", "block");
    await expect(short(page)).toHaveCSS("color", brand);
    await expect(unfolded(page)).toHaveCSS("visibility", "hidden");
    const before = await layout(page);
    const lines = Math.round(before.titleHeight / before.lineHeight);
    expect(before.titleHeight).toBeCloseTo(lines * before.lineHeight, 0);
    // It wraps on phones.
    expect(lines).toBe(width < 640 ? 2 : 1);

    // It waits until about 40% of the section is in view.
    await scrollTo(page, await scrollWith(page, 0.3));
    await expect(title(page)).not.toHaveAttribute("data-unfolded");
    await scrollTo(page, (await scrollWith(page, 0.4)) + 8);
    await expect(title(page)).toHaveAttribute("data-unfolded");

    // Its words unfold one after another, in under 1.6s, each once.
    const timing = await title(page).evaluate((element) =>
      element.getAnimations({ subtree: true }).map((animation) => {
        const { endTime, iterations, delay, easing } = animation.effect?.getComputedTiming() ?? {};
        const name = (animation as CSSAnimation).animationName;
        return { name, endTime: Number(endTime), iterations, delay: Number(delay), easing };
      }),
    );
    expect(timing.length).toBeGreaterThan(0);
    for (const animation of timing) {
      expect(animation.iterations, animation.name).toBe(1);
      expect(animation.endTime, animation.name).toBeLessThanOrEqual(UNFOLD_MAX_MS);
    }
    const windows = timing.filter((animation) => animation.name === "unfold-window");
    expect(windows).toHaveLength(mission.title.words.length);
    const starts = windows.map((animation) => animation.delay);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    expect(new Set(starts).size).toBe(starts.length);

    await expect.poll(() => title(page).evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);

    // Final state: the words, their initials in brand and the rest white.
    await expect(short(page)).toBeHidden();
    await expect(unfolded(page)).toHaveCSS("visibility", "visible");
    expect((await unfolded(page).innerText()).replace(/\s+/g, " ")).toBe(mission.title.words.join(" "));
    for (const word of await title(page).locator(".unfold-word").all()) {
      await expect(word).toHaveCSS("translate", "none");
      await expect(word).toHaveCSS("transform", "none");
      await expect(word.locator(".unfold-initial")).toHaveCSS("color", brand);
    }
    for (const letters of await title(page).locator(".unfold-letters").all()) {
      await expect(letters).toHaveCSS("color", WHITE);
      await expect(letters).toHaveCSS("opacity", "1");
    }
    // Nothing below the title moved.
    expect(await layout(page)).toEqual(before);

    // It plays once: leaving and coming back starts nothing.
    await scrollTo(page, 0);
    await scrollTo(page, await scrollWith(page, 0.6));
    await expect(title(page)).toHaveAttribute("data-unfolded");
    expect(await title(page).evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
  });
}

test("the title stays centred as it unfolds, each initial starting where its letter stood", async ({ page }) => {
  await open(page, 1440, 900);
  const letters = await short(page).evaluate((element) => {
    const range = document.createRange();
    return [...(element.textContent ?? "")].map((_, index) => {
      range.setStart(element.firstChild as Text, index);
      range.setEnd(element.firstChild as Text, index + 1);
      return range.getBoundingClientRect().left;
    });
  });
  const centre = await title(page).evaluate((element) => {
    const box = element.getBoundingClientRect();
    return (box.left + box.right) / 2;
  });
  await scrollTo(page, (await scrollWith(page, 0.4)) + 8);
  await expect(title(page)).toHaveAttribute("data-unfolded");

  /**
   * `time` into the unfold: where each word's initial stands, where its
   * window has opened to (its initial's right edge while it is closed), and
   * how far its other letters are from its initial.
   */
  const at = (time: number) =>
    title(page).evaluate((element, currentTime) => {
      for (const animation of element.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = currentTime;
      }
      return [...element.querySelectorAll(".unfold-word")].map((word) => {
        const initial = (word.querySelector(".unfold-initial") as Element).getBoundingClientRect();
        return {
          left: initial.left,
          edge: (word.querySelector(".unfold-window") as Element).getBoundingClientRect().right,
          letters: (word.querySelector(".unfold-letters") as Element).getBoundingClientRect().left - initial.left,
        };
      });
    }, time);

  const start = await at(0);
  start.forEach((word, index) => expect(word.left).toBeCloseTo(letters[index], 0));
  const end = await at(UNFOLD_MAX_MS);
  for (let time = 0; time <= UNFOLD_MAX_MS; time += 100) {
    const frame = await at(time);
    // The line is centred on what it shows: from the first initial to the last open edge.
    expect((frame[0].left + (frame.at(-1)?.edge ?? 0)) / 2).toBeCloseTo(centre, 0);
    frame.forEach((word, index) => {
      // A word's letters stand still in it as its window opens.
      expect(word.letters).toBeCloseTo(end[index].letters, 0);
      // The initials after an opening window keep ahead of its edge.
      for (const later of frame.slice(index + 1)) expect(later.left).toBeGreaterThanOrEqual(word.edge - 0.5);
    });
  }
});

test("the text turns white word by word as the reader scrolls, and stays white", async ({ page }) => {
  await open(page, 1440, 900);
  const { readingLine, rest } = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return {
      readingLine: parseFloat(style.getPropertyValue("--scroll-text-line")) * window.innerHeight,
      rest: style.getPropertyValue("--scroll-text-rest").trim(),
    };
  });
  expect(rest).toBe("30%");

  // Below the screen, a word waits in dim brand: brand at 30%.
  const waiting = await words(page);
  expect(waiting.at(-1)?.lit).toBe(0);
  expect(isWhite(waiting.at(-1)?.colour)).toBe(false);
  expect(waiting.at(-1)?.colour).toMatch(/\/ 0\.3\)$/);

  // Scrolling is the browser's own: the section moves exactly as far as the page scrolls.
  const top = () => section(page).evaluate((element) => element.getBoundingClientRect().top);
  const textTop = (await layout(page)).textTop;
  const startTop = await top();
  await scrollTo(page, 300);
  expect(await top()).toBeCloseTo(startTop - 300, 0);
  await expect(section(page)).toHaveCSS("position", "static");

  // Step the text up to the reading line, until the line is two and a half
  // lines into it: the white words always lead in reading order, and a line
  // is white by the time it has crossed.
  const lineHeight = await text(page).evaluate((element) => parseFloat(getComputedStyle(element).lineHeight));
  const target = textTop - readingLine + 2.5 * lineHeight;
  let whiteBefore = 0;
  for (let step = 12; step >= 0; step--) {
    await scrollTo(page, Math.max(0, target - step * 30));
    const now = await words(page);
    const lit = now.map((word) => word.lit);
    expect([...lit].sort((a, b) => b - a)).toEqual(lit);
    for (const word of now) {
      if (word.lineBottom <= readingLine) expect(isWhite(word.colour)).toBe(true);
      if (word.lit === 0) expect(word.colour).toBe(waiting.at(-1)?.colour);
    }
    const white = now.filter((word) => isWhite(word.colour)).length;
    expect(white).toBeGreaterThanOrEqual(whiteBefore);
    whiteBefore = white;
  }
  // Partway through: some words are white, some are turning, and some still wait.
  const partway = await words(page);
  expect(whiteBefore).toBeGreaterThan(0);
  expect(whiteBefore).toBeLessThan(partway.length);
  expect(partway.some((word) => word.lit > 0 && word.lit < 1)).toBe(true);

  // One way only: scrolling back up dims nothing.
  await scrollTo(page, 0);
  const back = await words(page);
  expect(back.map((word) => word.lit)).toEqual(partway.map((word) => word.lit));
  expect(back.filter((word) => isWhite(word.colour))).toHaveLength(whiteBefore);

  // Past the section, every word is white, and the text is left as plain text.
  await scrollTo(page, textTop + (await layout(page)).sectionHeight);
  await expect(text(page)).not.toHaveAttribute("data-armed");
  const done = await words(page);
  expect(done.every((word) => word.colour === WHITE)).toBe(true);
  expect(await text(page).locator("[data-word][style*='--lit']").count()).toBe(0);
  await scrollTo(page, 0);
  expect((await words(page)).every((word) => word.colour === WHITE)).toBe(true);
});

test("words in view as the page loads are white from the start", async ({ page }) => {
  // On a tall screen the top of the text shows under the hero.
  await page.setViewportSize({ width: 1440, height: 1300 });
  await page.goto(home.path);
  await expect(text(page)).toHaveAttribute("data-armed");
  const now = await words(page);
  const inView = now.filter((word) => word.lineBottom <= 1300);
  expect(inView.length).toBeGreaterThan(0);
  expect(inView.length).toBeLessThan(now.length);
  for (const word of inView) expect(isWhite(word.colour)).toBe(true);
  expect(isWhite(now.at(-1)?.colour)).toBe(false);
});

test("with reduced motion, the title shows its words and the text is white", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(home.path);
  await page.evaluate(() => document.fonts.ready);

  for (const scroll of [0, await scrollWith(page, 0.5), await scrollWith(page, 1)]) {
    await scrollTo(page, scroll);
    await expect(short(page)).toBeHidden();
    await expect(unfolded(page)).toHaveCSS("visibility", "visible");
    await expect(text(page)).not.toHaveAttribute("data-armed");
    expect((await words(page)).every((word) => word.colour === WHITE)).toBe(true);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  }
});

test.describe("without script", () => {
  test.use({ javaScriptEnabled: false });

  test("the title shows its words and the text is white", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(home.path);
    await expect(short(page)).toBeHidden();
    await expect(unfolded(page)).toHaveCSS("visibility", "visible");
    expect((await unfolded(page).innerText()).replace(/\s+/g, " ")).toBe(mission.title.words.join(" "));
    expect((await words(page)).every((word) => word.colour === WHITE)).toBe(true);
  });
});
