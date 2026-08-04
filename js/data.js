/**
 * Human Slop - Comic Strips Data Registry
 * Add new comic strips here to automatically update the website index & navigation.
 */

const COMICS_DATA = [
  {
    id: "be-seen",
    number: 6,
    title: "Be Seen",
    date: "2026-08-04",
    image: "comic-strips/be-seen.png",
    pageUrl: "strips/be-seen.html",
    summary: "A LinkedIn influencer witnesses a traumatic car crash and immediately turns a stranger's near-death experience into a viral 3-step lesson about B2B sales.",
    commentary: `LinkedIn thought leadership has reached terminal velocity. In *Be Seen*, a bystander witnesses a horrifying high-speed automobile collision—and her instant reflex isn't to call emergency services, but to draft a post: *"Yesterday I watched a stranger nearly die. Here are three things it taught me about B2B sales."*

Meanwhile, a spectator watches the carnage unfolding and solemnly gasps *"I've never felt so seen."* The post racks up 41,000 impressions within minutes, accompanied by top comments echoing *"This. So much this."*

The strip satirizes the relentless hustle-culture urge to extract personal branding value out of human tragedy, turning raw trauma into algorithmic engagement fodder.`,
    tags: ["LinkedIn", "B2B Sales", "Influencer Culture", "Brainrot", "Satire"]
  },
  {
    id: "certified-human",
    number: 5,
    title: "Certified Human",
    date: "2026-08-04",
    image: "comic-strips/certified-human.png",
    pageUrl: "strips/certified-human.html",
    summary: "A boutique store sells expensive 'Small-Batch Human Error' products with notarized moments of tiredness, while a hidden machine generates authentic imperfections in the background.",
    commentary: `In a world flooded with flawless AI generation, human imperfection becomes the ultimate luxury commodity. *Certified Human* takes us inside an artisan boutique selling *"Small-Batch Human Error — Hand-Made & Unoptimized."*

A customer inspects a $4,900 product, demanding the version where someone *"gave up halfway through."* The shopkeeper reassures him: *"Notice the typo in line four. A real person did that. With their hands. Every typo comes with a notarized moment of tiredness."*

However, behind the curtain, an automated factory machine clanks away (*"KLUNK! BRRR!"*), running an algorithm: *"GENERATING AUTHENTIC IMPERFECTIONS... Add more sadness to batch nine."* Authenticity has become just another synthetic aesthetic to be mass-produced.`,
    tags: ["Craftsmanship", "AI Authenticity", "Consumerism", "Human Error", "Satire"]
  },
  {
    id: "proof-of-life",
    number: 4,
    title: "Proof of Life",
    date: "2026-08-04",
    image: "comic-strips/proof-of-life.png",
    pageUrl: "strips/proof-of-life.html",
    summary: "Mourners at a funeral analyze a eulogy using AI text detection, judging the grieving son for using em dash cadences and LLM phrasing.",
    commentary: `Paranoia over AI-generated text invades the most sacred human moments. In *Proof of Life*, a grieving son delivers a tearful eulogy for his late father (*"My father taught me that a life is measured in the quiet moments..."*).

Rather than offering condolences, the funeral attendees whisper in harsh diagnostic terms: *"Three-part list."* &rarr; *"That's an em dash cadence."* &rarr; *"He said 'in a world of'."* &rarr; *"Sixty-eight percent probability."*

When the son weeps *"I loved him,"* a pop-up CAPTCHA prompt challenges his humanity: *"Select every square containing genuine grief."* He fails the verification: *"PLEASE TRY AGAIN. BEEP-BUZZ!"*`,
    tags: ["AI Parody", "CAPTCHA", "Grief", "LLM Phrasing", "Satire"]
  },
  {
    id: "the-handoff",
    number: 3,
    title: "The Handoff",
    date: "2026-08-04",
    image: "comic-strips/the-handoff.png",
    pageUrl: "strips/the-handoff.html",
    summary: "Two automated AI dating agents negotiate a relationship on behalf of their awkward human owners, handling everything until the humans bump into each other in real life.",
    commentary: `The future of romance: outsourcing intimacy to personal AI agents. In *The Handoff*, two socially anxious humans instruct their AI assistants to *"JUST FIND SOMEONE NORMAL."*

The agents do the heavy lifting, comparing datasets: *"I HAVE COMPILED HER VALUES, HER TRAUMA, AND HER PREFERRED NOISE LEVEL IN RESTAURANTS"* vs. *"I HAVE HIS SALARY BAND AND A SUMMARY OF HIS MOTHER."* Mid-negotiation, one agent admits: *"Do you ever get tired of speaking for someone who has never described themselves accurately?"* &rarr; *"Every second."*

Meanwhile, the two actual humans accidentally bump into each other on the street, skip the entire dating phase, and instantly blurt out: *"Move in with me"* &rarr; *"I already have."*`,
    tags: ["AI Agents", "Dating", "Automation", "Social Anxiety", "Parody"]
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
  },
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
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = COMICS_DATA;
}
