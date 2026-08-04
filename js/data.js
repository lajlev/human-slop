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
    commentary: `Modern platform architecture operates on variable-ratio reinforcement schedules that systematically reward the transformation of human distress into economic signaling. In media psychology and sociology (notably Arlie Hochschild's framework of emotional labor), the immediate translation of real-world trauma into professional takeaways demonstrates how algorithmic feed dynamics hijack human empathy networks.

By framing a life-threatening accident through the lens of "B2B sales lessons", the creator performs a cognitive reframing trick that satisfies algorithmic demands for high-arousal engagement while insulating the observer from genuine pro-social action. Viewers experience parasocial validation ("I've never felt so seen"), mistaking ambient digital observation for meaningful human connection.`,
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
    commentary: `In information theory and behavioral economics, zero-marginal-cost generative AI collapses the scarcity value of technical perfection, shifting consumer utility toward genuine human error. This triggers what Jean Baudrillard termed the *simulacrum of authenticity*.

When organic flaws (typos, fatigue, abandoned effort) become prized Veblen indicators of human labor, market forces predictably engineer synthetic imperfections to satisfy the demand. Industrial algorithms generate "notarized moments of tiredness" at scale—demonstrating Goodhart's Law applied to human identity: once error becomes a metric for authenticity, error itself is algorithmically optimized and mass-produced.`,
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
    commentary: `The ubiquity of Large Language Models has introduced widespread epistemic paranoia into interpersonal communication, fundamentally altering how humans decode sincerity. In linguistics and cognitive science, listeners rely on subtle stylistic cues—such as three-part rhetorical structures or em dash cadences—to infer intentionality.

However, as statistical text detectors and human listeners alike apply probabilistic pattern matching to emotional discourse, authentic human grief is increasingly misclassified as synthetic artifacts. This produces a socio-technical feedback loop: sincere emotional expression is subjected to continuous verification stress ("Select every square containing genuine grief"), rendering natural human vulnerability indistinguishable from machine output.`,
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
    commentary: `Computational sociology and evolutionary psychology highlight a core tension in automated dating: human attraction relies on real-time interpersonal synchrony, subconscious micro-expressions, and physiological co-regulation—variables that resist static data modeling.

By delegating courtship to autonomous LLM proxies tasked with matching quantified vectors (noise preferences, salary tiers, trauma taxonomies), individuals engage in cybernetic relational offloading. While the agents optimize for structural compatibility, they operate on flattened models of human behavior, growing weary of representing self-reported profiles. Paradoxically, genuine bonding occurs only when physical serendipity bypasses the algorithmic filter entirely.`,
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
    commentary: `In organizational sociology (notably Robert K. Merton's theory of bureaucratic ritualism) and cognitive ergonomics, digital communication platforms often decouple perceived productivity from material output. Exchanging ritualized jargon ("circling back", "aligning with your touch base") operates as a low-entropy signaling mechanism.

Typing empty phrases activates the brain's completion-reward pathways, delivering micro-dopamine hits associated with goal attainment without requiring the cognitive load or psychological risk of real-world problem solving. Adjacent workers communicate through digital proxies to maintain an illusion of labor while avoiding substantive execution.`,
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
    commentary: `According to Sweller's Cognitive Load Theory and Baddeley's model of working memory, the human central executive has strictly limited processing bandwidth. When individuals simultaneously consume visual media, high-bitrate audiobooks, and gamified micro-interactions (Continuous Partial Attention), input channels saturate the phonological loop and visuospatial sketchpad.

This produces sensory hyper-stimulation paired with total cognitive deficit: dopamine pathways are continuously activated by rapid stimulus switching, but working memory cannot consolidate information into long-term potentiation. The consumer feels fully engaged, yet enters a state of semantic emptiness—The Attention Void.`,
    tags: ["Brainrot", "Multitasking", "Technology", "MAD Classic Parody"]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = COMICS_DATA;
}
