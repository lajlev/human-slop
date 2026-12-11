# Comic Strip Prompt Generation Guide

How to go from an idea to a finished Human Slop strip. Covers the house style canon, the
hard format rules, the script→prompt pipeline, ready-to-fill prompt templates, and the QA
checklist.

Read this before writing a manuscript or generating art.

---

## 1. The Human Slop thesis

Every strip satirises **a way that modern life has quietly gone stupid, and the sincere
people living inside it who think it's fine.**

The characters are never idiots. They are *correct about their incentives* and wrong about
everything downstream. That's the whole engine:

| Strip | The incentive they're right about | What they're catastrophically wrong about |
|---|---|---|
| The Attention Void | More stimulus feels like more life | Any of it reaching long-term memory |
| The Synergy Loop | Typing jargon reads as productivity | Producing anything |
| The Handoff | Delegation saves effort | Attraction being delegable |
| Proof of Life | LLM text really is detectable | Grief being a text-classification problem |
| Certified Human | Human error really is scarce now | Scarcity surviving industrial manufacture |
| Be Seen | Trauma really does drive engagement | Being a person |
| Undivided | Undivided attention really is scarce | Ever having made eye contact |
| Present | Kids really do mirror the adults around them | Which adults, doing what, right now |
| Mandatory Cozy | Christmas warmth really is worth making time for | Warmth being something you can schedule |
| The Giver | Hosting Christmas really is a sacrifice | Sacrifice still counting once it's a contest |
| I Love It | Gratitude really does protect feelings | What the giver does with a convincing lie |

**Write the thesis as one sentence before you write a single panel.** If you can't, there's
no strip yet. Put that sentence at the top of the manuscript under **The Point**.

---

## 2. Hard format rules

Non-negotiable. These are what make the strips look like a series instead of six unrelated
images.

### Exactly 4 panels, 2×2 grid

No exceptions. Four panels forces the joke to be structural rather than rambling, and it's
the only layout that survives being viewed on a phone.

| Panel | Grid position | Job |
|---|---|---|
| **1** | top-left | **State the thesis out loud.** A character says the insane premise as if it's obviously reasonable. |
| **2** | top-right | **Prove they mean it.** Someone behaves normally and gets punished for it. |
| **3** | bottom-left | **Invert the pity.** A contrast figure — an older generation, a bystander, or the very people being complained about — is objectively fine, and gets diagnosed as broken anyway. The reader's alignment flips here. |
| **4** | bottom-right | **The reveal.** Show the thing the characters cannot see. Land it with a caption box. |

Title in the top-left of Panel 1, black display caps.

### One spot color

Grayscale halftone linework plus **exactly one** spot color per strip, used for a maximum
of four specific things, all named in the manuscript. Pick a color not yet used:

| Color | Claimed by |
|---|---|
| Blue | Be Seen |
| Blue / orange duotone | The Handoff |
| Coral | Undivided (#7) |
| Highlighter yellow-green | Present (#8) |
| Amber | Mandatory Cozy (#9) |
| Tomato red | The Giver (#10) |
| Mustard yellow | I Love It (#11) |

The spot color is a *semantic* device — it marks the thing the strip is about (screens,
the machine, the platform). It is never decoration.

**Advanced use — migration.** The color can move between objects across the strip to make
an equation the dialogue never states. In *Present* it sits on the parents' book covers in
panels 1–3, then appears on the kids' phone screens in Panel 4 in the identical shade. The
books and the phones are the same thing, and the color says so without a single line of
dialogue.

### Character position locking

Each character owns a side of the panel and **never swaps across the strip.** Lead A is
always left, Lead B is always right. This does more for readability than any other single
rule, and it keeps image generators from redesigning your cast between panels.

### Balloon budget

Maximum **4 balloons per panel**, maximum **~14 words per balloon**. If a panel needs more,
the joke is being explained instead of shown.

### The kicker

Small text bottom-right, outside the panel grid, in the voice of a commenter or bystander:

> COMMENT (top): this is literally us 🥹

---

## 3. Making the satire loud

Human Slop is caricature, not dry observational comedy. If a reader can finish the strip
and not know what it's mocking, it has failed. Six ways to turn the volume up:

1. **Say the thesis in Panel 1.** Don't imply it. Have a character state the absurd premise
   flatly and sincerely, as if it were obviously true.
2. **Punish the normal behaviour.** In Panel 2, someone does an ordinary human thing —
   makes eye contact, puts a phone down, speaks aloud — and is treated as having committed
   a betrayal.
3. **Invert the pity.** Panel 3's contrast figure is objectively fine and visibly happy.
   The leads pity them anyway, out loud. The reader's alignment flips here.
4. **Draw the invisible thing.** Panel 4 makes the abstraction physically visible —
   diagram vectors, labels, counters, exploded views. Cold technical rendering against
   sincere emotion is the house punchline style.
5. **Caption in the imperative.** A black bar with a flat declarative sentence in white
   caps. No jokes in the caption — it's the coroner's report.
6. **Exaggerate the faces, never the situation.** The premise stays plausible; the faces
   go full MAD. Enormous eyes, long noses, sweat beads, tear streams, brows doing 100% of
   the emotional labour.

**Calibration test:** show only Panel 1 and Panel 4 to someone. If they can state what the
strip is mocking, it's loud enough.

---

## 4. Writing the manuscript

Use `07-undivided.md` as the reference implementation. Required sections:

```
# TITLE — Strip #N
  Status / Date / Slug / Format

## The Point
  One sentence. Plus an explicit "what this strip is NOT about" line
  to block the nearest lazy misreading.

## Cast — locked appearance and locked position
  Table: panel position, hair, wardrobe, build, face, register.
  Plus any posture that must be identical in every panel.

## Art Direction
  Palette, what the spot color is allowed to touch, light sources,
  linework reference, SFX lettering, grid.

## PANEL 1..4
  Scene prose, then a balloon table, then SFX, then notes.

## Ready-to-paste data.js entry
## Suggested meta description
```

### The balloon table — mandatory

Every panel gets one. Prose is ambiguous about who's speaking; a table isn't. This is what
you hand to a letterer or paste into a prompt.

| # | Speaker | Where they are | Balloon placement | Tail points to | Line |
|---|---|---|---|---|---|
| 1 | **MAYA** | left, foreground | top-left of panel | Maya's phone, bottom edge | "I love FaceTiming you." |
| 2 | **JONAS** | right, foreground | top-right of panel | Jonas's phone, bottom edge | "Babe. We are holding hands." |

Rules:

- `#` is strict reading order — left to right, then top to bottom.
- **Speaker** is the character name in bold caps. Never "she" or "the woman".
- **Where they are** repeats the locked position every time. Redundancy is the point.
- **Tail points to** is exact. If a character is speaking into a phone, the tail points at
  the phone's bottom edge, not their mouth. If they're speaking aloud, it points at the
  mouth — and note in the panel that this tail should look visibly different.
- Captions and SFX are listed separately, below the table, never as balloon rows.

---

## 5. The script → prompt pipeline

**One prompt, whole strip, text baked in.** This is the house default and it is proven —
`comic-strips/undivided.png` was generated this way in a single pass at 2816×1536, all four
panels, every balloon lettered correctly, dialogue verbatim from the manuscript.

```
1. Manuscript          → this repo, reviewed and locked
2. Whole-strip prompt  → written from the manuscript (template §6a)
3. Generate            → one image, 2x2 grid, ~2816x1536, text included
4. Regenerate or patch → only if a panel fails (see below)
5. Publish             → data.js + strips/ page + index card
```

**Why one prompt beats four:** the model holds the cast, the linework, the halftone density,
and the spot-color discipline across all four panels in a single pass. Generating panels
separately and compositing reliably produces four subtly different art styles and four
different versions of your characters, and then you have to letter and assemble by hand.

### Sizing

Match an existing strip so the grid density stays consistent:

| Aspect | Dimensions | Used by |
|---|---|---|
| Landscape 2×2 | 2816×1536 | Undivided, Proof of Life |
| Landscape 2×2 | 2752×1536 | Certified Human, The Synergy Loop |
| Portrait | 1792×2400 | Attention Void, The Handoff (6-panel, pre-standard) |

Landscape 2×2 at ~2816×1536 is the current house standard.

### When the single pass fails

In rough order of what to try:

1. **Regenerate.** Cheapest fix. Text errors and character drift are often just a bad roll.
2. **Shorten the offending lines** in the prompt and regenerate. Garbling scales with
   balloon word count — anything over ~14 words is asking for it.
3. **Regenerate one panel alone** using the §6b panel template, then composite it into the
   grid manually. Pass the full strip as a style reference so the linework matches.
4. **Patch the lettering by hand** in Figma/Affinity — redraw the one broken balloon over
   the generated art. Fastest fix for a single typo in otherwise good art.

Do not switch the whole strip to hand-lettering because one balloon broke. Mixed lettering
inside a single strip is more visible than a slightly imperfect balloon.

---

## 6. Prompt templates

### 6a. Whole-strip prompt — THE DEFAULT

Fill this in from the manuscript and run it as one prompt. Structure matters: global style
first, then the set, then the full cast with locked left-to-right order, then each panel in
reading order with its balloons written out verbatim.

```
A four-panel satirical comic strip in classic MAD Magazine style, arranged in a 2x2 grid
with thick black panel borders and clean white gutters. Heavy black ink linework, grayscale
halftone shading throughout, with ONE single spot color: {COLOR NAME} ({HEX}). The {COLOR}
appears ONLY on {permitted use 1} and {permitted use 2} — everything else in the entire
image is grayscale. Exaggerated cartoon caricature faces with oversized expressive eyes,
long noses, and heavy brows. The title "{TITLE}" in heavy black display caps in the top-left
corner of the first panel. Hand-lettered comic speech balloons with black outlines and
white fill.

SETTING (all four panels): {the set, including any recurring prop that must stay in shot}

THE CHARACTERS, positioned left to right in this exact order in every panel:
- {NAME}, {position}: {age, hair, wardrobe, face, default expression}
- {NAME}, {position}: {age, hair, wardrobe, face, default expression}

PANEL 1 (top-left), {shot type}: {scene description, including posture of every character}
Speech balloons: {NAME}, {placement}, tail to {target} — "{line}" {NAME}, {placement}, tail
to {target} — "{line}" {Sound effect instruction, if any.}

PANEL 2 (top-right), {shot type}: {as above}

PANEL 3 (bottom-left), {shot type}: {as above}

PANEL 4 (bottom-right), {shot type}: {as above, plus:} At the bottom of this panel, a solid
black caption bar running the full width with white italic capital text: "{CAPTION}"
```

Rules that make the difference between a clean strip and a mess:

- **Restate every character's left/right position inside every panel description.** The
  model will otherwise shuffle them by Panel 3.
- **Write balloon text in double quotes, inline, in reading order.** Never as a bulleted
  list — models drop list items.
- **Name the permitted spot-color uses twice** — once in the style block, once as
  "everything else grayscale". Color discipline is the first thing to slip.
- **Describe posture explicitly when the posture is the joke** (Undivided's phone grip,
  Present's raised-book silhouette). Models default to generic poses.
- **Keep the caption bar in Panel 4's paragraph**, not as a trailing global instruction.

A complete worked example is in `08-present.md` under "Whole-strip image prompt".

### 6b. Character sheet prompt (only when a strip has a recurring cast)

```
Model-sheet illustration, MAD Magazine caricature style, heavy black ink linework,
grayscale halftone shading, white background, no text.

Two characters, front view and three-quarter view of each:

CHARACTER A — {NAME}: {build}, {hair}, {wardrobe}, {face description}.
CHARACTER B — {NAME}: {build}, {hair}, {wardrobe}, {face description}.

Exaggerated cartoon caricature proportions: oversized expressive eyes, long noses,
heavy brows. Clean model-sheet layout, consistent line weight, no color except
grayscale halftone.
```

### 6c. Panel prompt (for reworking a single failed panel)

```
Single comic book panel, MAD Magazine satirical caricature style.
Heavy black ink linework, grayscale halftone shading, ONE spot color: {SPOT COLOR},
used only for {list the 3–4 permitted uses}. Everything else grayscale.
Thick black panel border.

SCENE: {scene prose from the manuscript}

CHARACTERS:
- {NAME A} is on the LEFT: {locked appearance}. Expression: {expression}. Pose: {pose}.
- {NAME B} is on the RIGHT: {locked appearance}. Expression: {expression}. Pose: {pose}.

LIGHTING: {light sources — e.g. faces underlit by coral phone screens, everything
else cool flat gray}

SPEECH BALLOONS (classic comic balloons, black outline, white fill, hand-lettered caps):
- Balloon 1, {placement}, tail pointing to {target}: "{line}"
- Balloon 2, {placement}, tail pointing to {target}: "{line}"

SOUND EFFECTS: "{SFX}" in heavy black display caps with white outline, {placement}.

Exaggerated cartoon caricature faces, oversized eyes, long noses. Aspect ratio 4:3.
```

Drop the SPEECH BALLOONS and SOUND EFFECTS blocks if you intend to letter this panel by hand.

### 6d. Worked example — *Undivided*, Panel 3

```
Single comic book panel, MAD Magazine satirical caricature style.
Heavy black ink linework, grayscale halftone shading, ONE spot color: warm coral
(#F26B4E), used only for phone screen glow and the coral underlighting on the two
young characters' faces. Everything else grayscale. Thick black panel border.

SCENE: A busy city sidewalk. An older couple in their sixties walks past in the
opposite direction, hand in hand, heads turned toward each other, laughing, in
unbroken eye contact, no devices. In the foreground a young couple watches them
over the tops of their phones with sincere pity.

CHARACTERS:
- MAYA is on the LEFT: small compact build, dark blunt bob with straight fringe,
  oversized cardigan, canvas tote. Huge round eyes welling with tears. Holding her
  phone at chin height, chin tipped down, talking into the bottom edge.
- JONAS is on the RIGHT: tall gangly stooped build, tall messy curls, striped tee,
  small backpack, long nose and heavy brows. Hunched and whispering into his phone
  held at chin height.
- OLDER COUPLE in the mid-background: warm, loose linework, visibly happy,
  hand in hand, laughing at each other.

LIGHTING: Maya's and Jonas's faces are underlit coral by their phone screens like
campfire ghost stories. The street, the sky, and the older couple are cool flat gray.

SPEECH BALLOONS (classic comic balloons, black outline, white fill, hand-lettered caps):
- Balloon 1, top-right, tail pointing to Jonas's phone bottom edge: "Oh my god. Don't stare."
- Balloon 2, top-left, tail pointing to Maya's phone bottom edge: "They're just walking. No screens."
- Balloon 3, bottom-left, tail pointing to Maya's phone bottom edge: "She'll never know if
  she has his full attention. That's so sad."

SOUND EFFECTS: "CLASP." in small soft black lettering, sitting on the older couple's
joined hands.

Exaggerated cartoon caricature faces, oversized eyes, long noses. Aspect ratio 4:3.
```

### 6e. Assembly prompt (only when compositing a patched panel back in)

```
Assemble four comic panels into a 2x2 comic strip page. Uniform white gutters,
thick black panel borders, off-white paper texture background. Title "{TITLE}" in
heavy black display caps in the top-left of the first panel. Reading order:
top-left, top-right, bottom-left, bottom-right.
```

Hand assembly in any layout tool is more reliable and takes five minutes.

---

## 7. Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Characters redesign themselves between panels | No character sheet | Generate 6a first, pass it as a reference image to every panel |
| Characters swap sides | Position not restated per panel | Repeat "on the LEFT" / "on the RIGHT" in every single panel prompt |
| Spot color leaks everywhere | Permitted uses not enumerated | List exactly what the color may touch, then add "Everything else grayscale" |
| Garbled text in balloons | Long lines, too many balloons | Shorten lines under ~14 words, cap at 3-4 balloons, regenerate |
| Phone held to the ear | Posture underspecified | Spell out: chin height, screen angled up, chin tipped down, talking into bottom edge, never at the ear |
| Reads as "phones bad, kids these days" | Thesis is generic | Sharpen **The Point**; add the "what this strip is NOT about" line and cut anything serving the lazier reading |
| Contrast figure looks sad | Model defaults lonely elderly people | State explicitly: "visibly happy", "laughing", "warm loose linework" |
| Punchline needs explaining | Panel 4 has no visual reveal | Draw the invisible thing — vectors, labels, counters — and add the caption bar |

---

## 8. Pre-publish checklist

- [ ] Thesis stated in one sentence at the top of the manuscript
- [ ] Exactly 4 panels, 2×2
- [ ] Each panel does its assigned job (state / punish / invert / reveal)
- [ ] Every panel has a balloon table with explicit speaker, position, and tail target
- [ ] Max 4 balloons per panel, ~14 words per balloon
- [ ] Character positions locked left/right across all 4 panels
- [ ] Exactly one spot color, permitted uses enumerated
- [ ] Panel 4 has a visual reveal and a caption bar
- [ ] Kicker line present, bottom-right
- [ ] Panel-1-plus-Panel-4 calibration test passed on a real human
- [ ] Image exported to `comic-strips/{slug}.png`
- [ ] Entry added to the top of `COMICS_DATA` in `js/data.js`
- [ ] Page created at `strips/{slug}.html` — title, meta description, canonical, OG/Twitter
      tags, image path, commentary, footer issue list
- [ ] Previous strip's "Next Strip" button un-disabled and pointed at the new page
- [ ] Card added to `index.html`
- [ ] **`node scripts/validate-strips.mjs` passes** — catches any strip numbered wrong, any
      broken prev/next link, and any card or footer entry out of sync with `js/data.js`

Steps from "Image exported" onward are the existing pipeline documented in `README.md`.

### Numbering rule

`js/data.js` is the **single source of truth** for strip numbers, titles, and order. The
number appears in seven places per strip — page badge, page `<title>`, index card badge,
index card meta, both footers, and the prev/next chain — and hand-editing HTML is exactly
how those drift apart. Never renumber by editing a page directly: change `data.js` first,
propagate outward, then run the validator.
