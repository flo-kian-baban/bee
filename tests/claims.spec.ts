import { expect, test, type Page } from "@playwright/test";
import { BRAND, evidenceChain, exampleLabel, howItWorks, mission, problem } from "../content/site";
import { home, pages, widths } from "./pages";

/** The banned terms in CLAUDE.md, hard rule 2. */
const bannedTerms = [
  "compliant",
  "certified",
  "ASHRAE Guideline 14",
  "P.Eng",
  "sealed",
  "sealable",
  "stamp",
  "autonomous",
  "revolutionary",
  "guaranteed",
  "real-time",
  "telemetry",
  "live",
  "AI",
  "ballpark",
  "generative",
  // Every form of "estimate".
  "estimate",
  "estimated",
  "estimates",
  "estimating",
  "estimation",
  // Until accuracy is validated.
  "accurate",
  "accuracy",
  "free audit",
  // The product's internal names, which never appear on the site.
  "Bee",
  "Colony",
  "Honey",
];

const escape = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const bannedTerm = new RegExp(`\\b(?:${bannedTerms.map(escape).join("|")})\\b`, "gi");
const percentage = /\d+\s?%/g;

/** Banned terms (whole words, any case) and percentages in `text`. */
function findClaims(text: string) {
  return [...(text.match(bannedTerm) ?? []), ...(text.match(percentage) ?? [])];
}

// The one exception (CLAUDE.md, rule 2): the Mission title spells the name
// out, "BEE" into "Building Energy Engine", and the check for the internal
// name "Bee" would catch it. So that title's text is checked apart from the
// page's, with the name taken out of it by exact match: a whole word, in
// capitals. "Bee" in any other case is still caught there, and "BEE" is
// still caught everywhere else.
const missionTitle = "#mission-heading";
const nameInTitle = new RegExp(`\\b${escape(mission.title.short)}\\b`, "g");
const findClaimsInTitle = (text: string) => findClaims(text.replace(nameInTitle, ""));

/** A page's visible text without the Mission title, and that title's visible text. */
function visibleText(page: Page) {
  return page.evaluate((selector) => {
    const title = document.querySelector<HTMLElement>(selector);
    if (!title) return { text: document.body.innerText, title: "" };
    const titleText = title.innerText;
    // Text that is not displayed is not in innerText.
    title.style.display = "none";
    const text = document.body.innerText;
    title.style.removeProperty("display");
    return { text, title: titleText };
  }, missionTitle);
}

test("the matcher finds every banned term and percentage, and only whole words", () => {
  for (const term of bannedTerms) {
    expect(findClaims(`Our ${term.toUpperCase()} service`)).toEqual([term.toUpperCase()]);
  }
  expect(findClaims("Up to 30% less, or 30 % more")).toEqual(["30%", "30 %"]);
  expect(findClaims("Delivered alive, with timestamps and a sealing plan")).toEqual([]);
  expect(findClaims("Detailed maintenance logs, kept by hand")).toEqual([]);
  // The brand name, as the site writes it, holds no whole word "bee".
  expect(findClaims(`${BRAND} draws a honeycomb`)).toEqual([]);
});

test("the name may be written without its dots in the Mission title only, and only in capitals", () => {
  // Anywhere else, the name without its dots is the internal name.
  expect(findClaims(`Why ${mission.title.short}`)).toEqual([mission.title.short]);
  expect(findClaims(mission.heading)).toEqual([mission.title.short]);
  // In the title it passes, by exact match; the internal names do not.
  expect(findClaimsInTitle(mission.heading)).toEqual([]);
  expect(findClaimsInTitle(`${mission.title.short}\n${mission.title.words.join(" ")}`)).toEqual([]);
  expect(findClaimsInTitle("Bee, Building Energy Engine")).toEqual(["Bee"]);
  expect(findClaimsInTitle("bee colony honey")).toEqual(["bee", "colony", "honey"]);
  // Every other banned term is still caught in the title.
  expect(findClaimsInTitle(`${mission.title.short}, the certified engine`)).toEqual(["certified"]);
});

for (const { name, path } of pages) {
  for (const width of widths) {
    test(`${name} at ${width}px shows no banned claims`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const { text, title } = await visibleText(page);
      expect(findClaims(text)).toEqual([]);
      expect(findClaimsInTitle(title)).toEqual([]);
    });
  }
}

// CLAUDE.md, rule 2: example panels appear only in these sections, and each
// of them shows the "Illustrative example" label.
test("every section with example panels shows the Illustrative example label", async ({ page }) => {
  await page.goto(home.path);
  for (const heading of [problem.heading, howItWorks.heading, evidenceChain.heading]) {
    const section = page.locator("section").filter({ has: page.getByRole("heading", { level: 2, name: heading }) });
    await expect(section.getByText(exampleLabel), heading).toBeVisible();
  }
});
