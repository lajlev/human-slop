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
| **3** | bottom-left | **Widen the lens.** A contrast figure (older generation, bystander, outsider) shows the reader what normal used to be — and gets pitied for it. |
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

The spot color is a *semantic* device — it marks the thing the strip is about (screens,
the machine, the platform). It is never decoration.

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

Image models cannot hold a 4-panel strip with correct dialogue in one shot reliably. Use
this order:

```
1. Manuscript          → this repo, reviewed and locked
2. Character sheet     → one image, both leads, front + 3/4, locked design
3. Panels 1–4          → generated individually, referencing the character sheet
4. Assembly            → 2×2 grid, gutters, borders, title
5. Lettering           → balloons and text placed manually
6. Publish             → data.js + strips/ page + index card
```

### On baking text into the image

Two viable paths:

- **Path A — generate empty, letter afterwards.** Generate art with *no text at all*, then
  place balloons and type in Figma/Affinity/Procreate. Slower, always correct, fully
  editable, and lets you fix a line without regenerating art. **Recommended.**
- **Path B — generate with text baked in.** Faster and matches how the existing strips
  read, but expect several retries per panel, and typos are unfixable without a regen.
  If you take this path, feed the model one balloon table row at a time and keep lines
  short — long lines are where models garble.

Never mix paths within one strip; the lettering won't match.

---

## 6. Prompt templates

### 6a. Character sheet prompt (generate once, reuse for all panels)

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

### 6b. Panel prompt (run once per panel)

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

Drop the SPEECH BALLOONS and SOUND EFFECTS blocks entirely if you're on Path A.

### 6c. Worked example — *Undivided*, Panel 3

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

### 6d. Assembly prompt (if compositing with a model rather than by hand)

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
| Garbled text in balloons | Long lines, too many balloons | Switch to Path A, or shorten lines under ~10 words and cap at 3 balloons |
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

Steps from "Image exported" onward are the existing pipeline documented in `README.md`.
