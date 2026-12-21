// The reading group curriculum, shown on the home page. It mirrors the curriculum doc and the
// reading packets in Google Drive (DAISI > Reading Packets).
//
// Each reading links to the original; the packet has our condensed version. The packets must be
// shared as "Anyone with the link can view".

export type Reading = {
  title: string;
  // Short author line, as on the packet's contents page.
  author: string;
  // Where it was published. Leave out when it's the author's own blog or a LessWrong post.
  source?: string;
  url: string;
  video?: boolean;
};

export type Week = {
  week: number;
  title: string;
  packet?: string;
  readings: Reading[];
  // Shown in place of the readings for a week that has none.
  about?: string;
  optional?: boolean;
};

const doc = (id: string) => `https://docs.google.com/document/d/${id}/edit?usp=sharing`;

export const curriculum: Week[] = [
  {
    week: 1,
    title: 'Where AI is headed',
    packet: doc('1YIgwk7poXmgy_gF6nJ-u1p20CtONHYQHMrptew-SbUo'),
    readings: [
      {
        title: 'Will we have AGI by 2030?',
        author: 'Benjamin Todd',
        source: '80,000 Hours',
        url: 'https://80000hours.org/ai/guide/when-will-agi-arrive/',
      },
      {
        title: 'When AI builds itself',
        author: 'Marina Favaro and Jack Clark',
        source: 'Anthropic',
        url: 'https://www.anthropic.com/institute/recursive-self-improvement',
      },
      {
        title: 'From AGI to Superintelligence: the Intelligence Explosion',
        author: 'Leopold Aschenbrenner',
        source: 'Situational Awareness',
        url: 'https://situational-awareness.ai/from-agi-to-superintelligence/',
      },
    ],
  },
  {
    week: 2,
    title: 'Why would an AI want to do bad things?',
    packet: doc('1pBqJPtbPtNWz3LLLO5UNxbsJEUCI8IkZnmyva-IaTao'),
    readings: [
      {
        title: 'Intelligence and Stupidity: The Orthogonality Thesis',
        author: 'Robert Miles',
        url: 'https://www.youtube.com/watch?v=hEUO6pjwFOo',
        video: true,
      },
      {
        title: 'Why Would AI Want to do Bad Things? Instrumental Convergence',
        author: 'Robert Miles',
        url: 'https://www.youtube.com/watch?v=ZeecOKBus3Q',
        video: true,
      },
      {
        title: 'Agentic misalignment: How LLMs could be insider threats',
        author: 'Anthropic',
        url: 'https://www.anthropic.com/research/agentic-misalignment',
      },
      {
        title: 'The OpenAI/Hugging Face attack, clearly explained',
        author: 'Dwarkesh Patel',
        url: 'https://www.dwarkesh.com/p/openai-huggingface',
      },
    ],
  },
  {
    week: 3,
    title: 'Fundamentals of misalignment',
    packet: doc('1QpxgFsXri83KOoJjc8CYuqe3EKMiEUGeoiYlVP1Y6Ag'),
    readings: [
      {
        title: 'Specification gaming: the flip side of AI ingenuity',
        author: 'Google DeepMind',
        url: 'https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/',
      },
      {
        title: 'Natural emergent misalignment from reward hacking',
        author: 'Anthropic',
        url: 'https://www.anthropic.com/research/emergent-misalignment-reward-hacking',
      },
      {
        title: 'Training a misaligned reward seeker',
        author: 'Qi, Wright, MacDiarmid and Hubinger',
        source: 'Anthropic',
        url: 'https://alignment.anthropic.com/2026/reward-seeker/',
      },
      {
        title: 'The OTHER AI Alignment Problem: Mesa-Optimizers and Inner Alignment',
        author: 'Robert Miles',
        url: 'https://www.youtube.com/watch?v=bJLcIBixGj8',
        video: true,
      },
      {
        title: 'Alignment faking in large language models',
        author: 'Greenblatt et al.',
        source: 'Anthropic and Redwood Research',
        url: 'https://www.anthropic.com/research/alignment-faking',
      },
    ],
  },
  {
    week: 4,
    title: 'How could it go wrong?',
    packet: doc('1C9pogcCRO0bOV5pogdXBd3XHF7r6uzUrLmGi_jCcu7o'),
    readings: [
      {
        title: 'Loss of control',
        author: 'Cody Fenwick and Zershaaneh Qureshi',
        source: '80,000 Hours',
        url: 'https://80000hours.org/problem-profiles/loss-of-control/',
      },
      {
        title: 'AI Could Defeat All Of Us Combined',
        author: 'Holden Karnofsky',
        url: 'https://www.cold-takes.com/ai-could-defeat-all-of-us-combined/',
      },
      {
        title: 'Another (outer) alignment failure story',
        author: 'Paul Christiano',
        url: 'https://www.lesswrong.com/posts/AyNHoTWWAJ5eb99ji/another-outer-alignment-failure-story',
      },
      {
        title: 'Gradual Disempowerment',
        author: 'Kulveit et al.',
        source: 'ICML 2025',
        url: 'https://proceedings.mlr.press/v267/kulveit25a.html',
      },
      {
        title: 'AI-enabled coups: a small group could use AI to seize power',
        author: 'Davidson, Finnveden and Hadshar',
        source: 'Forethought',
        url: 'https://www.lesswrong.com/posts/6kBMqrK9bREuGsrnd/ai-enabled-coups-a-small-group-could-use-ai-to-seize-power-1',
      },
    ],
  },
  {
    week: 5,
    title: 'Overseeing smarter AI',
    packet: doc('1v_UrEZ7ToQtK_XS9MgR8ZEJiTk9HkQ-ekeJ2qXnjwRo'),
    readings: [
      {
        title: 'Superalignment',
        author: 'Leopold Aschenbrenner',
        source: 'Situational Awareness',
        url: 'https://situational-awareness.ai/superalignment/',
      },
      {
        title: 'The case for ensuring that powerful AIs are controlled',
        author: 'Ryan Greenblatt and Buck Shlegeris',
        url: 'https://www.lesswrong.com/posts/kcKrE9mzEHrdqtDpE/the-case-for-ensuring-that-powerful-ais-are-controlled',
      },
      {
        title: 'The Case Against AI Control Research',
        author: 'John Wentworth',
        url: 'https://www.lesswrong.com/posts/8wBN8cdNAv3c7vt6p/the-case-against-ai-control-research',
      },
      {
        title: 'Automated Alignment is Harder Than You Think',
        author: 'Bowkis, Buhl, Pfau and Irving',
        source: 'UK AI Security Institute',
        url: 'https://arxiv.org/abs/2605.06390',
      },
      {
        title: 'Current AIs seem pretty misaligned to me',
        author: 'Ryan Greenblatt',
        url: 'https://www.lesswrong.com/posts/WewsByywWNhX9rtwi/current-ais-seem-pretty-misaligned-to-me',
      },
    ],
  },
  {
    week: 6,
    title: 'How could it go well?',
    packet: doc('1U5CzQ5suwn4MblN9IpXzVTp4Bt27tlnnlALcYqVVsaM'),
    readings: [
      {
        title: 'Plans A, B, C, and D for misalignment risk',
        author: 'Ryan Greenblatt',
        url: 'https://www.lesswrong.com/posts/E8n93nnEaFeXTbHn5/plans-a-b-c-and-d-for-misalignment-risk',
      },
      {
        title: 'The Stop AI Now (SAIN) Plan',
        author: 'David Scott Krueger',
        url: 'https://www.lesswrong.com/posts/rJqezTYK52JHw8ZtY/the-stop-ai-now-sain-plan-1',
      },
      {
        title: 'Against SURA',
        author: 'Scott Alexander',
        url: 'https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura',
      },
      {
        title: 'The current bottleneck is political will, not research',
        author: 'Charbel-Raphaël Segerie',
        url: 'https://www.lesswrong.com/posts/EexsebbYhbe2gXkPP/the-current-bottleneck-is-political-will-not-research',
      },
    ],
  },
  {
    week: 7,
    title: 'Careers in AI safety',
    optional: true,
    readings: [],
    about: 'Routes into AI safety work, technical and non-technical.',
  },
];
