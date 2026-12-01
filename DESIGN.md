---
name: B.E.E. Design System (website v1)
source: reference/stitch/code.html
colors:
  bg: '#111112'
  bg-alt: '#0B0B0C'
  card-low: '#161618'
  card: '#1C1C1F'
  divider: '#2E2E33'
  edge: 'rgba(255,255,255,0.1)'
  chip: '#27272A'
  chip-border: '#3F3F46'
  control-border: '#6B6B70'
  text: '#FFFFFF'
  text-body: '#E4E4E7'
  text-soft: '#D4D4D8'
  text-secondary: '#A1A1AA'
  brand: '#F0EA0E'
  brand-hover: '#D9D30A'
  on-brand: '#161500'
  success: '#4ADE80'
  warning: '#FB923C'
  error: '#F87171'
fonts:
  display: Space Grotesk
  body: Inter
  mono: JetBrains Mono
radius:
  tag: 4px
  chip: 6px
  tile: 8px
  container: 12px
  card: 16px
spacing-base: 4px
---

# B.E.E. Design System (website v1)

## Source

The Stitch export, `reference/stitch/code.html`, is the visual and motion source of truth for Home. The values below come from it: its Tailwind config, its classes (read as the Tailwind v3 defaults it loads) and its hero script. Each section's layout also comes from the export; this file holds the tokens, the components and the motion.

Where a Stitch value would break a rule in CLAUDE.md or CONTENT.md, the rule wins, and this file says what is used instead. Those rules cover contrast, text size, tap targets, claims, looping animation, canvas and particles, icon fonts and invented content. Never copy the export's markup or its text.

## What the brand is

B.E.E. turns site inspections, photos, equipment records and utility bills into traceable engineering assessments that qualified people review.
The visual metaphor is **a field instrument with an audit trail**: precise, calm, evidence-first.

B.E.E. is **not** a real-time monitoring or building-automation product. Do not use telemetry, control-room, live-data or sensor-stream imagery or language.

## Colours

Ratios are measured (WCAG 2.x).

| Token | Value | Use | On bg | On bg-alt | On card-low | On card |
|---|---|---|---|---|---|---|
| bg | #111112 | Page background: hero, Mission, How it works, Principles, Team | n/a | n/a | n/a | n/a |
| bg-alt | #0B0B0C | Problem, Evidence chain, Who it's for and Pilot sections; footer; panels inside cards | n/a | n/a | n/a | n/a |
| card-low | #161618 | Problem and How it works cards; icon tiles; status chips; the Who it's for audit row and planned-next tiles | n/a | n/a | n/a | n/a |
| card | #1C1C1F | Evidence nodes, principles, primary building tiles, Team and pilot cards; badge; secondary button | n/a | n/a | n/a | n/a |
| divider | #2E2E33 | Borders of cards, sections and the nav; secondary button border | 1.40 | 1.46 | 1.34 | 1.26 |
| edge | white at 10% | Borders of How it works cards, evidence nodes and the pilot card | 1.30 | 1.25 | 1.31 | 1.35 |
| chip | #27272A | Chip fill | n/a | n/a | n/a | n/a |
| chip-border | #3F3F46 | Chip border; Evidence chain connectors off the trail | 1.81 | 1.88 | 1.73 | 1.63 |
| control-border | #6B6B70 | Input, checkbox and select borders, which need 3:1. Not in Stitch, which has no form. | 3.56 | 3.71 | 3.41 | 3.21 |
| text | #FFFFFF | Headings, card titles, button labels; the Mission text | 18.87 | 19.67 | 18.07 | 17.00 |
| text-body | #E4E4E7 | Default text colour | 14.87 | 15.50 | 14.24 | 13.40 |
| text-soft | #D4D4D8 | Badge, values inside panels, chip text (10.08 on chip) | 12.77 | 13.31 | 12.23 | 11.50 |
| text-secondary | #A1A1AA | Descriptions, supporting text, eyebrows, nav and footer links (5.81 on chip) | 7.36 | 7.68 | 7.05 | 6.63 |
| brand | #F0EA0E | Primary buttons, highlighted words, active and selected states, focus ring, honeycomb | 14.81 | 15.44 | 14.18 | 13.34 |
| brand-hover | #D9D30A | Primary button hover | n/a | n/a | n/a | n/a |
| on-brand | #161500 | Text on brand fills: 14.44 on brand, 11.63 on brand-hover | n/a | n/a | n/a | n/a |
| success | #4ADE80 | Form success state; the "Captured" status in How it works. Not in Stitch. | 10.83 | 11.29 | 10.37 | 9.76 |
| warning | #FB923C | Warning statuses in example panels, always with an icon or a dashed mark, and text; never brand yellow. Not in Stitch. | 8.34 | 8.69 | 7.98 | 7.51 |
| error | #F87171 | Form errors; error statuses in example panels, always with an icon and text. Not in Stitch. | 6.82 | 7.11 | 6.53 | 6.15 |

Opacity steps Stitch uses:
- divider at 70% (borders of sections, the nav and card headers) and 60% (the footer's bottom row, rows inside panels);
- brand at 50% (card borders on hover), 40% (borders on hover for principles, building tiles, Team and pilot cards), 30% (words of the Mission text the reader has not reached; see Motion, scroll text), 20% (text selection, with brand text) and 5% (glows);
- bg at 80% (nav), card at 90% (badge) and 80% (secondary button), card-low at 90% (Problem cards).

Not used from Stitch:
- Its dimmest grey text, #71717A: 3.52 to 4.07:1, below the 4.5:1 that AA requires. That text uses text-secondary.
- The red and amber of the statuses in its Problem panels. Example panels use the error and warning tokens instead, always with an icon or a dashed mark, and text.
- The colours its config defines but its page never uses.

Rules:
- Yellow is the brand colour, not a status colour.
- On any light background, yellow is allowed only as a fill behind on-brand text. Yellow text or lines on white measure 1.27:1.
- Never convey meaning with colour alone. Every status shows a text label or an icon too.
- No colours outside this table.

## Typography

Fonts: Space Grotesk for display, headings, card titles and buttons; Inter for text, links and the badge; JetBrains Mono for labels. Stitch sets its mono text in the system stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`). This site keeps JetBrains Mono, from the CLAUDE.md stack, so labels look the same on every platform.

Sizes are px, as size/line height. Where a style changes with width, the later columns apply from that width up.

| Style | Font | Base | From 640px | From 1024px | Weight | Tracking | Use |
|---|---|---|---|---|---|---|---|
| display | Space Grotesk | 36/40.32 | 60/60 | 68/68 | 600 | −0.025em | Hero headline; the Mission title |
| h2-lg | Space Grotesk | 30/36 | 48/48 | | 500 | −0.025em | Problem and How it works headings |
| h2 | Space Grotesk | 30/36 | 36/40 | | 500 | −0.025em | Other section headings |
| h3 | Space Grotesk | 24/32 | | | 500 | 0 | How it works, Who it's for primary and Team card titles |
| numeral | Space Grotesk | 36/40 | | | 700 | −0.025em | How it works step numbers |
| title | Space Grotesk | 18/28 | | | 500 | 0 | Principles; Evidence chain step titles in the list below 1024px; the Who it's for audit row's title |
| cell | Space Grotesk | 16/22 | | | 500 | 0 | Evidence chain step titles in the comb, up to two lines |
| body-lg | Inter | 16/26 | 18/28 | | 400 | 0 | Hero subtext |
| lead | Inter | 18/28 | | | 400 | 0 | Section leads; the Mission text |
| body | Inter | 16/26 | | | 400 | 0 | Every paragraph |
| base | Inter | 16/24 | | | 400 | 0 | Default for text with no style |
| small | Inter | 14/20 | | | 400; 500 when active | 0 | Nav and footer links |
| badge | Inter | 14/20 | | | 400 | 0.025em | Hero badge (Stitch: 12/16) |
| button | Space Grotesk | 14/20 | | | 600 primary, 400 secondary | 0 | Buttons (Stitch: the nav button at 12/16 below 640px) |
| label | JetBrains Mono | 12/16 | | | 400; 500 for the How it works eyebrow and card action words, Problem card titles and step numbers | 0.1em, uppercase | Eyebrows, card and panel labels, chips, value tags, the footer's bottom row |

- Paragraphs are 16px or larger (CLAUDE.md quality bar). Stitch sets card text at 14/22.75, and at 12px in the evidence nodes; here every paragraph is body, 16/26.
- One exception: the Evidence chain's comb scales whole with its column, text included, so between 1024 and 1247px its type is smaller than these sizes, down to 0.81 of them at 1024px, where body text renders at about 13px (Components, Evidence chain).
- 12px is for uppercase mono labels only. Other text, such as links, buttons and the badge, is 14px or larger. Stitch's panel details at 9–11px become labels at 12/16 where they are uppercase, and small type at 14/20 otherwise.
- Use `font-variant-numeric: tabular-nums` on numeric text only (values, counts, dates), never on running text: in Inter it also widens the hyphen.
- Example values show both unit systems: the nameplate's unit, then the SI value in brackets, as in "2,000 MBH (586 kW)". A no-break space joins each number to its unit, so a line never splits them. In uppercase labels, the SI value keeps its symbols' case: kW, never KW.

## Layout and spacing

- Spacing: a 4px base. Stitch uses 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112 and 128.
- Breakpoints: 640px, 768px and 1024px.
- Content widths: 1280px (Problem; How it works; the nav and footer, whose logo and button line up with this column), 1152px (Evidence chain, Who it's for, Team, Pilot), 896px (Principles; the hero headline; the Mission title), 768px (the hero subtext), 672px (the Pilot text), 576px (the Mission text: about 65 characters of lead type a line).
- Side padding: 24px, and 48px from 1024px, on sections, the nav and the footer alike.
- Section padding, top and bottom, at every width: hero 80px (96px from 640 to 767px); Problem 96px; Mission, How it works, Evidence chain, Principles, Who it's for and Team 112px; Pilot 80px; footer 64px.
- Nav height: 80px.
- Hero height: on phones, its content's. From 768px, at least 70% of the screen below the nav (`svh` units), never under 520px or over 720px, with its content centred vertically, so the Mission title shows below it on most screens and a short scroll unfolds it. Its 80px padding is then the least space above and below the content.
- Hero headline: from 1024px it breaks after "Every Building.", so the second line reads "Better Energy Intelligence."; below that it wraps by itself, balanced.
- From a section header to its content: 48px (Mission, Problem, Evidence chain, Who it's for, Team), 56px (How it works), 40px (Principles).
- Grid gaps: 24px (Problem; the Mission paragraphs), 32px (How it works, Team), 16px (Principles), 20px (Who it's for: its primary tiles and the audit row below them; 12px between the planned-next tiles, which sit 48px below). The Evidence chain's cells are 272px wide and 80px apart at full size (Components, Evidence chain).
- Card padding: 24px, 28px from 1024px (Problem); 28px (How it works); 24px (principles, the Who it's for audit row); 32px (Who it's for primary tiles, Team); 12px 16px (planned-next tiles); 40px, 56px from 768px (pilot card). Panels inside cards: 16px; 20px in the Site photos viewfinder, as in Stitch.
- From 1024 to 1279px, where its three cards are narrowest, How it works takes 20px at the sides of its cards and 12px at the sides of their panels, so the panel rows fit. From 1280px it is back to 28px and 16px.
- Tap targets: 44px or larger (CLAUDE.md), so the nav button is 44px tall where Stitch has 36–40px.

## Shape and depth

| Radius | Value | Stitch | Use |
|---|---|---|---|
| tag | 4px | `rounded` | Chips, value tags, rows inside panels |
| chip | 6px | `rounded-md` | The "Illustrative example" label |
| tile | 8px | `rounded-lg` | Icon tiles, the nav button, status chips |
| container | 12px | `rounded-xl` | Buttons, panels inside cards, principles, building tiles, form fields |
| card | 16px | `rounded-2xl` | Problem, How it works, Team and pilot cards |
| full | | `rounded-full` | Badge, dots |

Borders are 1px: divider (often at 70%), or edge on How it works cards, Evidence chain cells and the pilot card.

| Shadow | Value | Use |
|---|---|---|
| shadow-sm | 0 1px 2px 0 rgb(0 0 0 / 0.05) | Badge, secondary button, icon tiles |
| shadow-md | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) | Problem closing banner; the Who it's for audit row |
| shadow-lg | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) | Problem cards |
| shadow-xl | 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1) | How it works cards |
| shadow-2xl | 0 25px 50px -12px rgb(0 0 0 / 0.25) | Pilot card |
| shadow-card-hover | 0 8px 30px rgb(0 0 0 / 0.6) | Problem cards on hover |
| shadow-card-hover-soft | 0 8px 30px rgb(0 0 0 / 0.5) | How it works cards on hover |
| shadow-glow-sm | 0 0 20px rgb(240 234 14 / 0.18); hover 0 0 25px rgb(240 234 14 / 0.32) | Nav button |
| shadow-glow | 0 0 24px rgb(240 234 14 / 0.22); hover 0 0 32px rgb(240 234 14 / 0.38) | Hero primary button |
| shadow-glow-lg | 0 0 24px rgb(240 234 14 / 0.2); hover 0 0 36px rgb(240 234 14 / 0.4) | Pilot button |

Glows:
- Hero: a 700 × 360px ellipse of brand at 5%, blurred 120px, centred on the headline, so it stays behind it at any hero height.
- Highlighted headline words: a drop shadow, 0 0 28px rgb(240 234 14 / 0.3).
- Pilot card: a 288px circle of brand at 5%, blurred 90px, 40px in from the top right; and along the top edge a 2px line, `linear-gradient(90deg, transparent, rgb(240 234 14 / 0.3), transparent)` at 90% opacity.
- Hero light: see Motion.
- Evidence chain flow: each dot glows 8px, brand at 60%. An outline the flow lights is 2px of brand with the hero light's glow, 0 0 12px brand at 40%.

Backdrop blur: 24px behind the nav; 12px behind the badge and the secondary button.

## Motion

- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-standard) on every transition and on draw. Reveal and tick use `cubic-bezier(0, 0, 0.2, 1)` (ease-out), its decelerating half.
- Only colour, background, border colour, box-shadow, opacity, transform and stroke-dashoffset change.

| Token | Timing | What changes | When |
|---|---|---|---|
| hover | 150ms for links, icons and the nav button; 200ms for buttons, cards and tiles | Colour, border colour, box-shadow; primary building tiles also rise 4px | While hovered |
| reveal | 400ms, ease-out; 60ms stagger | Opacity 0 → 1 and translateY 12px → 0 | Once, as an element enters the viewport |
| draw | 800ms, ease-standard | stroke-dashoffset to 0 | Once, as a line enters the viewport |
| tick | 200ms, ease-out; the first 400ms after its list enters, then 300ms apart | A dashed circle gives way to a check and "Captured" | Once, as the input list enters the viewport |
| unfold | 1.5s in all: three steps of 500ms, one for each word, ease-out | A word's letters appear from its initial, left to right, by transform and opacity; the other words move over to keep each line centred | Once, when about 40% of the Mission section is in view |
| scroll text | No timing: it follows the scroll position | Colour, from brand at 30% to white, word by word | While the reader scrolls the Mission text up the screen; one way only |
| flow | A 4.5s cycle. Each connector's leg takes 1s, linear, and legs start 1.15s apart; a step lights over 250ms, holds 350ms and fades over 700ms, ease-standard | A train of three dots crosses each connector; 06 and 07 light as the dots reach them | In a loop, only while the Evidence chain is in view and not paused |

- **Hover:** card borders turn brand at 50% (40% on principles, building tiles, Team and pilot cards, as in Stitch); icons not already in brand turn brand; Problem and How it works cards deepen their shadow; the primary building tiles rise 4px, and the smaller planned-next tiles stay where they are.
- **Reveal:** section headers and cards in Home sections 3 to 9. Elements that enter together follow one another 60ms apart, in page order. The hero is not revealed: it is in view on arrival.
- **Draw:** the How it works line joining 01, 02 and 03, from 1024px. A line behind cards waits until the cards entering with it have faded in (the reveal plus four staggers), so it never shows through them.
- **Tick:** the five inputs in the Field app panel, one by one.
- **Unfold:** the Mission title only. It starts as "BEE", in brand, centred, and unfolds into "Building Energy Engine": B into Building, then E into Energy, then E into Engine, a step each.
  - In its step, a word's other letters appear from its initial, left to right, as if a window opened over them: they stand still in the word, and only the window's edge moves. The initials still folded ride ahead of that edge, as close together as in "BEE".
  - Every line stays centred on what it holds, so the words already open move over as the next one opens.
  - Where the title wraps, an initial that ends on another line drops to it first, then slides along it: on phones the second E drops to the second line as "Energy" opens.
  - Each step opens with the drops, over its first 30%; the windows and the moves along a line take from 15% of it to its end.
  - The title is always laid out as its three words, so it has its final height from the start at every width, and nothing below it moves. The initials end in brand and the other letters in white.
  - It starts once about 40% of the section is in view; on a screen too short to hold that much of the section, once the section fills three quarters of the screen. It plays once.
- **Scroll text:** the Mission text only, and the second exception to the rule that scroll motion plays once, beside the flow; Kian asked for it. Its words wait in brand at 30% and turn white, one after another, as the reader scrolls them up the screen.
  - The scroll position alone drives it, with no timer: a word starts to turn one line (28px) before the reading line, 55% of the way down the screen, and is white when it reaches it. A line's words turn from left to right as the line crosses, so every word is white by about the middle of the screen, and people read white text.
  - One way only: a word that has turned white stays white when the reader scrolls back up. Words in view as the page loads are white from the start, so nothing in view changes colour unasked.
  - Scrolling stays the browser's own: no scroll-jacking and no pinning. The scroll listener is passive and only asks for a frame; each frame writes the few words that are turning, and the listener is removed once every word is white.
  - The text is real text: each word sits in a span, the spaces between them stay text, and screen readers read plain paragraphs.
  - Contrast: a waiting word measures about 2.3:1 on bg, below the 4.5:1 that AA asks of text, until the scroll brings it to the reading line. Every word is white (18.87:1) with reduced motion, without script, and once read.
- **Flow:** the Evidence chain only, and the one exception to the rule against loops, which Kian approved. The dotted connectors stay as the base. Over them, a train of three brand dots, 6, 5 and 4px with the lead brightest, each glowing, crosses each connector. Each cycle: 01→04, 02→05 and 03→06 together; then 04→06 and 05→06, and 06's outline lights; then 06→07, and 07's outline lights; then a rest. Below 1024px the list runs the same cycle down its rail: the segments below 01, 02 and 03, then below 04 and 05, then below 06. The dots move by transform (translate) keyframes alone, at a linear pace, with no script per frame; each train is clipped to the gap between the walls it joins, so it enters one cell's wall and leaves into the next. The dots run only while the section is in view. The "Pause animation" button in the section header stops them where they are, and "Play animation" starts them again.
- **How it runs:** one IntersectionObserver for the page (`components/Reveal.tsx`); each element starts once it is 10% of the viewport's height inside it, then is no longer watched. The Evidence chain's flow stays watched: the observer marks it in view while it is, and CSS sets its animation-play-state from that. Elements in view or above it when the page loads keep their final state, and so does everything when script does not run. The Mission section has its own script (`components/MissionMotion.tsx`), because its text follows the scroll position: one passive scroll listener, batched once a frame, which also starts the title's unfold. The title's short form is set in CSS, where script runs and motion is allowed (the `scripting` media query), so it shows "BEE" from the first paint; a browser that does not know that query shows the words. CSS runs the motion; no animation library.
- **Press:** primary buttons scale to 0.98.
- In-page links scroll smoothly.
- Scroll motion plays once, there are no infinite animations, and nothing moves for more than 5 seconds, with two exceptions. The Evidence chain's flow loops, only while its section is in view, and its pause button stops it (WCAG 2.2.2). The Mission text's colour follows the scroll position for as long as the reader scrolls through it: nothing changes unless the reader scrolls, and it never loops or runs back. Stitch has five looping animations. The flow takes the place of one, the dashes flowing along its Evidence chain lines; the others are not used: the badge dot's ping, pulsing dots, the dashes along the How it works line, the honeycomb's breathing, and the bee particles.
- With `prefers-reduced-motion: reduce`, every element shows its final state, and every transition, animation, smooth scrolling and the hero light are off. The Mission title shows its three words and its text is white, as they are when script does not run. The Evidence chain keeps its dotted connectors, with no dots moving and nothing lighting, and hides its pause button.

### Hero light

Moving a mouse over the hero lights up the honeycomb cells around the pointer, as in Stitch.

- **What moves:** a light trails the pointer, and every cell whose centre lies within 175px of it brightens. Each cell takes one brightness from its centre's distance d to the light, g = (1 − d/175)², across the whole cell: its fill rises to brand at 14% × g, its outline to brand at 12% + 65% × g, and the outline glows (12px blur, brand at 40%, in proportion to g). The honeycomb itself, the text and the buttons stay where they are.
- **Easing:** each 60Hz frame, the light covers 15% of the remaining way to the pointer (a time constant of about 100ms; within 5% after about 300ms), and each cell 10% of the remaining way to its brightness (about 160ms; settled after about 500ms). At other frame rates the steps scale, so the timing stays the same.
- **Duration:** cells light up as the light reaches them and fade as it moves on; when the pointer leaves the hero, every cell fades out. Frames are requested only while the pointer moves and the cells settle.
- **Bounds:** a 175px radius at every screen size, and only the cells within it; the hero section only. The pointer lights cells anywhere in the hero, including under the text and buttons. The cells are drawn behind the content, clipped to the hero, and never take pointer events.
- **Touch screens and other devices without hover:** no light; the honeycomb stays at rest. Static was chosen over auto-drift, which would be a looping animation.
- **Reduced motion:** no light.
- **Implementation:** one element per lit cell, copied from a template and reused, and made only where the light shows: at most 8 in a frame, nearest first, so the first hover never blocks a frame. Each is placed once when it lights up; after that only its opacity changes, and its layers are composited on their own, so a change of brightness repaints nothing. No React state per pointer event, no canvas.

Differences from Stitch's canvas version:
- Stitch's hexagons are flat-topped. Here they keep the logo's pointy-topped shape (CLAUDE.md), at Stitch's size: 38px from centre to corner.
- Stitch switches a cell's 12% outline on once its brightness passes 0.02; here the outline fades in up to that point. As in Stitch, a fading cell goes dark once its brightness falls below 0.02. Stitch's glow widens with brightness; here it keeps its 12px blur and strengthens instead.
- Stitch parks the light off-screen between visits, so it sweeps in from the left edge on entry. Here a dark light starts at the pointer.
- Not ported, because CLAUDE.md rules out particles and looping animation in the hero: Stitch's 42 bee particles, which wander without stopping, gather within 262px of the pointer and are joined by lines when closer than 92px; and its breathing honeycomb, whose strokes cycle between 6% and 10% every 4.2 seconds.

## Components

**Buttons.** Every variant has a 1px border, transparent where none shows, so buttons side by side share one height.

| Size | Height | Side padding | Radius | Type | Primary glow | Use |
|---|---|---|---|---|---|---|
| sm | 44px | 16px; 20px from 640px | tile | button | shadow-glow-sm | Nav |
| md | 48px | 28px | container | button | shadow-glow | Hero, not-found page |
| lg | 52px | 32px | container | button | shadow-glow-lg | Pilot band |

- Primary: brand fill, on-brand text at 600, its glow at rest; on hover, brand-hover and the stronger glow; pressed, scale 0.98.
- Secondary: card at 80% with a 12px backdrop blur, 1px divider border, white text at 400, shadow-sm; on hover, border brand at 50%, text brand, fill card.
- Ghost: no fill, text-secondary; on hover, white. Not in Stitch.
- Focus, on every interactive element: 2px brand outline, 2px offset. Not in Stitch.

**Badge** (hero status): card at 90% with a 12px backdrop blur, 1px divider border, full radius, 6px 14px padding, shadow-sm; badge type in text-soft; an 8px brand dot, 10px before the text. The dot is static (Stitch's pings).

**Panel** (product-style detail inside a card): bg-alt fill, 1px divider border, container radius, 16px padding. The header row has a label on the left and a value or chip on the right.

**Chip**: chip fill, 1px chip-border, tag radius, 2px 6px padding, label type in text-soft. The format chips in the Problem card headers.

**Status chip** (in example panels): card-low fill, 1px divider border, tile radius, 2px 8px padding, label type. An icon and its text, both in the warning token (triangle) or the error token (circle). Never colour alone.

**"Illustrative example" label**: card fill, 1px divider border, chip radius, 6px 14px padding, label type in text-secondary, after a 6px brand dot. Beside the heading of every section with example panels: Problem, How it works and Evidence chain (CLAUDE.md, rule 2).

**Mission** (not from Stitch): the name spelled out, then the mission and the vision (CONTENT.md, section 2), on bg, straight under the hero, with no card and no border.
- A 896px column, everything centred. The title in display type: "Building Energy Engine", its initials in brand and the rest in white; until it unfolds (Motion, unfold), "BEE" in brand. It is one line wherever it fits. On phones under about 430px wide, and from 640 to about 680px, where the type is larger, it wraps to two: "Building Energy", then "Engine".
- 48px below it, the text: two paragraphs in lead type, white, 24px apart, in a 576px column, about 65 characters a line. Its words turn white as the reader scrolls (Motion, scroll text).
- For screen readers the title is one line, "BEE, Building Energy Engine", read once: the two layers that draw it are hidden from them.
- No eyebrow, no "Illustrative example" label, and no nav link.

**Problem card**:
- Header, on a divider at 70%: the icon in brand, the title in label type at 500, and its value tag; on the right, the source tag (SRC 01 to SRC 04) in text-secondary and a format chip. Below 1024px the header wraps.
- The example panel, which grows so the cards in a row share their height: Site photos, a viewfinder with 2px brand corner reticles at 70%, the photo's tag, a line drawing of a boiler and a dashed equipment tag; Utility bills, a 12-month line in text-secondary at 70% with brand dots and no axis numbers, the missing month dashed in warning, with a dashed tick and its label under it; Equipment records, a two-column list of ratings in a bg box; Spreadsheets and reports, rows of metric, status chip and formula.
- The description, then two labels on a divider at 70%: the first after a 6px dot, in text-secondary; the second in text-soft.
- The closing banner adds a chip on the right: bg-alt, tile radius, an unlinked-chain icon in warning and the text in text-secondary.

**How it works card**: the number (numeral) and an icon tile on a divider; its title (h3) with its action word under it (label type at 500, text-secondary); its text; then its panel, at the foot of the card. The panels:
- **Input list** (01, Field app): one row per input, the input's icon in brand and its name on the left; on the right a dashed circle in text-secondary that ticks over to a check and "Captured" in success (Motion, tick).
- **Analysis rows** (02, Engineering analysis): each row a label in text-secondary and a placeholder line in divider, never a figure. The labels share one column, as wide as the longest, so the lines start together.
- **Report rows** (03, Client results): each row a label in text-soft and "—" in text-secondary, with the Awaiting review tag in the panel's label row.
- Rows are bg on chip-bordered tag-radius strips, 10px padding, label type.

**Who it's for** (not from Stitch, which has eight equal tiles):
- Two primary building tiles, two columns from 768px: card fill, divider border, container radius, 32px padding; a 48px icon tile with its icon in brand; 32px below it, the title (h3) and its line (body, text-secondary).
- Below them, the audit row: card-low, divider border, container radius, 24px padding, shadow-md. Its title (title type), then four items in one, two (from 640px) or four (from 1024px) columns, each a 36px icon tile (bg-alt, icon in brand) beside its text (body, text-body).
- Then, smaller and quieter, "Planned next": a label in text-secondary, then the six building types in one, two (from 640px) or three (from 1024px) columns of compact tiles: card-low, divider border, container radius, 12px 16px padding, an 18px icon and the name (base type), both in text-secondary.

**Evidence chain** (not from Stitch, which has a row of four cards): seven steps that converge on a model and its review (CONTENT.md, section 5), as cells of a comb, the honeycomb of the logo and the hero.
- From 1024px, the comb: seven regular pointy-top hexagon cells, the logo's shape, on a true honeycomb, in three rows: 01 and 04 on top; 03, 06 and 07 in the middle; 02 and 05 below. The top and bottom rows sit half a cell left of the middle one, so every connector points right, from a lower number to a higher one: 01→04, 02→05, 03→06, 04→06, 05→06 and 06→07.
- At full size the cells are 272px wide and 80px apart all round (`--comb-cell`, `--comb-gap`), and the comb is 1152 × 924px, the width of its column. In a narrower column, from 1024 to 1247px, the whole comb scales down with it, text included: to 0.81 at 1024px.
- Each cell holds, on one grid: its number in brand and its action word (label type, at 500), its title (cell type, two lines at most), its text (body, balanced, four lines at most) and its value tag. Every cell reserves two title lines, so the lines in each row of cells align: the rows are 16, 44, 104 and 22px tall and 6, 4 and 8px apart, with the title and text in a 236px column. Nothing comes within 12px of a wall. To keep that clearance for the widest label ("05 Normalize"), the widest tag ("Awaiting review") and the longest one-line titles, the grid sits 9px above the cell's centre, and a one-line title takes the second title line, next to its text. Step 04's title breaks after "Rated input:".
- Cells: card fill and a 1px edge outline, with the action word in text-secondary; 06, the hub, has a brand outline at 60%. Hovering, focusing or tapping a cell lights it and every cell and connector upstream of it, without motion: their outlines turn brand at 60% and their action words brand, and the cell itself takes a 2px brand outline over brand at 6% on card. Focus: a 2px brand hexagon 2px outside the cell. Only the hexagon takes the pointer, not the corners of the cell's box. For screen readers, each cell is named by all it shows, in order (number, action word, title, text and value tag), so its name holds its visible text (WCAG 2.5.3), and is described by the steps it is based on.
- Connectors join the middles of facing walls: 2px dots 6px apart, between 6px ports on the two walls; chip-border, and on a lit trail brand at 80% with brand ports. The flow's dots cross them (Motion).
- Below 1024px, a list in number order: each step a row with a 32px hexagon badge holding its number, then its action word and value tag, its title (title type) and its text (body). The badges sit on a dotted rail in the connectors' dots, and the flow runs down it.
- The pause button: a small ghost button in the section header, beside the "Illustrative example" label, with a pause or play icon and "Pause animation" or "Play animation". It is hidden with reduced motion.

**Value tag** (product vocabulary from CONTENT.md): in the evidence chain, beside the Problem card titles and the principle titles, and in the How it works report panel's label row, where Stitch had status chips. Tags use Stitch's chip metrics: tag radius, 2px 8px padding, label type. Each tag differs by text and border style, not colour alone:

| Tag | Style |
|---|---|
| Observed | Solid 1px white border, white text |
| Assumed | Dashed 1px text-secondary border, text-secondary text |
| Calculated | Solid 1px brand border, brand text |
| Awaiting review | Card fill, text-secondary text, clock icon |

**Form fields** (not in Stitch):
- Label above every field (body size, white); never use the placeholder as the label.
- Input: card fill, 1px control-border, container radius, padding 12px 16px; focus border brand plus the focus ring.
- Error: error-coloured border, plus the message under the field with an icon.
- Checkbox: 20px, 1.5px control-border; when checked, brand fill with an on-brand check mark.

**Section header**: a label eyebrow in text-secondary, then the h2. The Problem eyebrow follows an 8px brand dot; the How it works eyebrow is brand at 500, after the same dot. The Problem header stands on a divider at 60%, the How it works header on one at 70%. Where Stitch puts a status chip beside them, the "Illustrative example" label sits instead; Stitch's chip text is not used.

**Nav**:
- Sticky, 80px tall, bg at 80% with a 24px backdrop blur, divider at 70% along the bottom.
- Logo on the left; links in the centre, 32px apart (small type, text-secondary; on hover white; the active section brand at 500); the sm primary button on the right.
- Below 768px, a menu button opens a full-screen sheet, and the primary button stays visible. Stitch has no mobile menu.
- Not used from Stitch: the logo in a bordered tile with "B.E.E." beside it (see Logo), the "What we analyze" link (not in CONTENT.md) and the account icon (the site has no login).

**Footer**:
- bg-alt, with a divider at 70% along the top; 64px padding top and bottom.
- From 768px, three columns across 5, 4 and 3 of 12: identity (logo and descriptor), links, contact.
- Bottom row, 32px below a divider at 60%: privacy link and copyright in label type, text-secondary.
- Not used from Stitch: its column headings and descriptor (text not in CONTENT.md), its invented email address and legal name, and its status line.

**Placeholder pages** (until milestone 4), both `noindex`:
- Pilot: a 672px column on bg with section padding; the headline in h2-lg type, the focus line and the placeholder line in body-lg text-secondary, 16px apart, then "What happens next" in a card like the pilot band's (card fill, edge border, card radius, shadow-2xl, 32px padding, 40px from 768px): its h3, then the three steps, each its number in brand label type at 500 and its text in title type, divided by lines at 70%.
- Privacy: as the 404 page: the heading in h2 type, then the placeholder line in body-lg text-secondary.

## Logo

- Use the "bee" wordmark on dark backgrounds only, at 28px tall in the nav (minimum 24px).
- Clear space is half the logo's height on every side.
- Never put it in a box, recolour it, add effects, or set "B.E.E." text beside it. Stitch shows the mark in a bordered tile with "B.E.E." and "Energy Intelligence" beside it, which these rules rule out.
- The "b" hexagon on its own is the favicon and the social avatar.
- A one-colour black version is required for light backgrounds. Its file is pending.

## Icons and imagery

- Lucide icons, 1.5px stroke, at Stitch's sizes (14–24px), in Stitch's colours: brand in the Problem cards, the Problem closing line and the principles; text-soft or text-secondary elsewhere, turning brand on hover. A status icon takes its status's token (warning, error or success) and always sits beside its text. Stitch uses the Material Symbols icon font, which CLAUDE.md rules out; each of its icons maps to the closest Lucide icon.
- Illustrations are flat SVG line drawings using these tokens.
- The Problem cards keep the structure of Stitch's mock screens, but hold only the generic example data in CONTENT.md (CLAUDE.md, rule 2): none of Stitch's statistics, percentages, coordinates or compliance terms. The Site photos viewfinder shows a line drawing of a boiler, never a photo.
- No stock photos of people.
- No photos from employers' or clients' projects.
- Thermal images only if licensed or captured by B.E.E. itself.
- The hero honeycomb: the logo's pointy-topped hexagons, 38px from centre to corner (Stitch's size), with 1px strokes in brand at 6%. Stitch's honeycomb breathes between 6% and 10%; here it holds at 6%, the top of the 4–6% range in CLAUDE.md.
