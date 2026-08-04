/**
 * Human Slop - Comic Strips Data Registry
 * Add new comic strips here to automatically update the website index & navigation.
 */

const COMICS_DATA = [
  {
    id: "attention-void",
    number: 1,
    title: "The Attention Void",
    date: "2026-08-01",
    image: "comic-strips/attention_void.png",
    pageUrl: "strips/attention-void.html",
    summary: "Multi-screen sensory overload where a baking show, a true-crime podcast, and a match-3 game collapse into pure background noise.",
    commentary: `We live in an era of total sensory overload where watching a television show feels incomplete without playing a mobile puzzle game on 2x speed while listening to a true-crime podcast on headphones at 1.5x speed.

In *The Attention Void*, our protagonist's senses are completely saturated with hyper-stimulating content, yet nothing is actually registered by his conscious mind. The crying TV chef ("MY SOUFFLE!"), the gruesome spork clue audio ("murder murder bodily harm!"), and the colorful matching jewels ("SUPER DUPER COMBO!") collapse into a singular background noise floor: **The Void**.

He feels thoroughly entertained, yet if you asked him what happened in any of those three media streams, he wouldn't be able to recall a single detail.`,
    tags: ["Brainrot", "Multitasking", "Technology", "MAD Classic Parody"]
  },
  {
    id: "the-synergy-loop",
    number: 2,
    title: "The Synergy Loop",
    date: "2026-08-04",
    image: "comic-strips/the-synergy-loop.png",
    pageUrl: "strips/the-synergy-loop.html",
    summary: "Corporate buzzword ping-pong between two workers in adjacent cubicles who spend three hours feeling productive by typing empty words.",
    commentary: `Corporate jargon ping-pong at its absolute finest. *The Synergy Loop* explores the modern corporate phenomenon where exchanging empty buzzwords via chat or email creates an irresistible illusion of high productivity.

Dave and Karen sit just inches apart, separated by a thin cubicle wall. Rather than having a 10-second human conversation, they trade ritualistic emails: *"I am circling back on this."* &rarr; *"I am aligning with your circle back. We must touch base."* &rarr; *"Going forward, we will synergize the touch base."*

By 4:59 PM, three full hours have elapsed. No product was built, no problem was solved, and no value was created. Yet both humans stare into their monitors feeling deeply satisfied because they typed these words into a box.`,
    tags: ["Corporate", "Office Life", "Buzzwords", "Synergy Void"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = COMICS_DATA;
}
