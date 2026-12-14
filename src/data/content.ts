// All site content lives here. Sources: the resume, plus each project's own README
// for Zap and for the "next" lists. TODO marks content only Kumar can supply.

export interface Link {
  label: string
  href: string
}

export interface DiagramNode {
  name: string
  note: string
}

export interface Decision {
  title: string
  body: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  status?: string
  summary: string
  stack: string[]
  bullets: string[]
  repo: string
  live?: string
  problem: string
  /** Each stage holds one node, or several side by side. */
  architecture: DiagramNode[][]
  decisions: Decision[]
  /** The "What I'd do next" section is hidden while this is empty. */
  next: string[]
}

export interface Job {
  company: string
  companyNote: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Achievement {
  title: string
  date?: string
  detail: string
}

export const site = {
  url: 'https://my-portfolio-black-xi-ae6um3pvp6.vercel.app',
  title: 'Kumar Ojaswi | Backend and applied AI engineer',
  description:
    'Kumar Ojaswi is a founding engineer at HealthLume and a B.Tech CSE student in Bengaluru, working on backend systems and applied AI. Looking for SDE and backend internships.',
}

export const profile = {
  name: 'Kumar Ojaswi',
  headline: 'I build backend systems and applied AI.',
  status: 'Founding engineer at HealthLume. Looking for SDE and backend internships.',
  about:
    'I’m a B.Tech Computer Science student (2024–2028) at RVITM, Bengaluru, and founding engineer at HealthLume, a WhatsApp-native chronic care monitoring product. My projects include a distributed rate limiter, an agentic fact checker and a multi-tenant billing system.',
  email: 'ojaswi3236@gmail.com',
  resume: '/resume.pdf',
}

export const links = {
  github: 'https://github.com/meojaswi',
  linkedin: 'https://linkedin.com/in/kumar-ojaswi',
  leetcode: 'https://leetcode.com/u/kumarojaswi',
}

export const contactLinks: Link[] = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'LeetCode', href: links.leetcode },
]

export const experience: Job[] = [
  {
    company: 'HealthLume',
    companyNote: 'Healthcare startup',
    role: 'Founding Engineer',
    period: 'Dec 2026 – present',
    location: 'Bengaluru, India',
    bullets: [
      'Building HealthLume, a WhatsApp-native chronic care monitoring product that helps doctors follow patients between clinic visits; 2 hospitals onboarded for pilots.',
      'Runs completely on AWS: frontend and backend on AWS Amplify, AWS Lambda and Amazon Bedrock.',
      'Built the complete frontend of the product.',
      'Built the site engine for doctors using Hugo.',
      'Testing the backend end to end.',
    ],
  },
]

export const projects: Project[] = [
  {
    slug: 'throttle',
    title: 'Throttle',
    tagline: 'Distributed rate limiter',
    summary:
      'A rate limiter for Go services that keeps limits correct across instances and keeps working when Redis goes down.',
    stack: ['Go', 'Redis', 'Lua', 'Docker', 'k6'],
    bullets: [
      'Token bucket and sliding window counter algorithms behind a common Limiter interface, exposed as net/http middleware.',
      'Load-tested with k6: 13K req/s across 3 instances with 0.4 ms median (2.2 ms p99) overhead.',
      'Failed over to in-memory limiting within 110 ms of Redis dying, with zero failed requests.',
    ],
    repo: 'https://github.com/meojaswi/Throttle',
    problem:
      'When a service runs on several instances, a rate limit only holds if they all share the same count. Keeping that count in Redis raises new questions: how to check and update it without races, what happens when server clocks disagree, and what to do when Redis is slow or down.',
    architecture: [
      [
        {
          name: 'net/http middleware',
          note: 'Identifies the client; trusts X-Forwarded-For only from configured proxies',
        },
      ],
      [
        { name: 'Token bucket', note: 'For burst traffic' },
        { name: 'Sliding window counter', note: 'For login/OTP and hourly quotas' },
      ],
      [
        { name: 'Redis + Lua', note: 'Atomic check-and-update, shared by every instance' },
        { name: 'In-memory fallback', note: 'Takes over when Redis is unavailable' },
      ],
      [{ name: 'Response', note: 'Standard RateLimit-* and Retry-After headers' }],
    ],
    decisions: [
      {
        title: 'Lua scripts for atomicity',
        body: 'The check and the update run as one Redis Lua script, so instances can’t race each other. Scripts read the time from Redis TIME, so limits stay correct under clock skew between servers.',
      },
      {
        title: 'A planned path for Redis outages',
        body: 'Redis calls have a 50 ms timeout and a circuit breaker in front of the in-memory fallback. Each route chooses whether to fail open or fail closed.',
      },
      {
        title: 'Sharded locks',
        body: 'Lock contention is cut by using 64 sharded mutexes instead of a single lock.',
      },
      {
        title: 'Proxy headers are not trusted by default',
        body: 'X-Forwarded-For counts only when the request comes from a configured proxy CIDR, which blocks IP spoofing.',
      },
      {
        title: 'Tests aimed at the hard cases',
        body: 'Concurrency, cross-instance atomicity, window-boundary bursts and outage fallback are tested with miniredis and the Go race detector.',
      },
    ],
    next: [
      'Divide the local fallback limit by the instance count, so a Redis outage doesn’t multiply the limit.',
      'Give the fallback a half-open state, so a single probe request tests Redis after the cooldown.',
      'Support different rules per route or plan, each with its own limiter and key prefix.',
    ],
  },
  {
    slug: 'pramaan',
    title: 'Pramaan',
    tagline: 'Agentic AI fact checker',
    status: 'In progress',
    summary:
      'An agentic fact checker that pulls factual claims out of a news article and gives each one a verdict backed by cited web evidence.',
    stack: ['Python', 'Groq', 'Tavily', 'SearXNG', 'PostgreSQL'],
    bullets: [
      'Returns a verdict per claim: supported, refuted or unverifiable.',
      'Tool-using research agent with web search, an HTML and PDF page reader, Wikipedia and optional Google Fact Check lookup.',
      'Majority voting: two passes run in parallel, and a disagreement triggers a third.',
    ],
    repo: 'https://github.com/meojaswi/Pramaan',
    problem:
      'A news article mixes many factual claims, and a single true-or-false label hides which ones hold up. A language model can also sound certain while quoting evidence that doesn’t exist. Each claim needs its own verdict, with evidence a reader can check.',
    architecture: [
      [{ name: 'News article', note: 'Input' }],
      [{ name: 'Claim extraction', note: 'Finds the factual claims' }],
      [
        { name: 'Research pass 1', note: 'Searches, reads pages, collects evidence' },
        { name: 'Research pass 2', note: 'Runs in parallel with a different research direction' },
      ],
      [{ name: 'Majority vote', note: 'A disagreement triggers a third pass' }],
      [{ name: 'Verdict per claim', note: 'Supported, refuted or unverifiable, with citations' }],
    ],
    decisions: [
      {
        title: 'Quotes are checked against the evidence',
        body: 'A citation check downgrades any verdict whose quote is not found in the evidence.',
      },
      {
        title: 'Two passes, and a third only when needed',
        body: 'Two passes run in parallel with different research directions. A third runs only when they disagree.',
      },
      {
        title: 'Sources are not treated equally',
        body: 'Each source is scored on domain reputation, recency and corroboration.',
      },
    ],
    next: [
      'Finish the evaluation harness and run a full evaluation.',
      'Add an API and background workers with resume and failure handling.',
      'Add image input, a web UI and human review.',
    ],
  },
  {
    slug: 'fuelo',
    title: 'Fuelo',
    tagline: 'Multi-workspace billing and ledger SaaS',
    summary:
      'Billing for small businesses such as petrol pumps: staff record sales, track credit and stock, and customers get receipts on WhatsApp.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
    bullets: [
      'Multi-tenant, with isolation enforced by scoping every query to its workspace.',
      'Owner, manager and attendant roles, with 15-minute access tokens.',
      'Cron-drained job queue for WhatsApp and SMS messages via Twilio.',
    ],
    repo: 'https://github.com/meojaswi/Fuelo',
    problem:
      'A small business such as a petrol pump has to keep track of sales, customer credit and stock, with several staff recording them. Serving many of these businesses from one system adds a stricter requirement: no business can ever see another’s records.',
    architecture: [
      [{ name: 'React app', note: 'Used by owners, managers and attendants' }],
      [{ name: 'Express API', note: 'Checks the access token and role' }],
      [
        { name: 'PostgreSQL', note: 'Every query scoped to one workspace' },
        { name: 'Job queue', note: 'Outgoing messages, drained by cron' },
      ],
      [{ name: 'Twilio', note: 'Sends the queued messages by WhatsApp and SMS' }],
    ],
    decisions: [
      {
        title: 'Tenant isolation in every query',
        body: 'All businesses share one system, so every query is scoped to its workspace.',
      },
      {
        title: 'Three roles and short-lived access',
        body: 'Owner, manager and attendant are separate roles, and access tokens last 15 minutes.',
      },
      {
        title: 'Messages go through a queue',
        body: 'WhatsApp and SMS messages are queued as jobs and sent through Twilio when cron drains the queue.',
      },
    ],
    // TODO(Kumar): the resume and repo don't say what comes next for Fuelo.
    next: [],
  },
  {
    slug: 'pypr',
    title: 'Pypr',
    tagline: 'Desktop research paper reader',
    summary:
      'A lightweight Windows reader for research papers and web articles, with highlights and notes that stay attached to the paper.',
    stack: ['Electron', 'TypeScript', 'pdf.js'],
    bullets: [
      'Tabs, chapter navigation and an offline reading view, built with no UI framework.',
      'Custom pdf.js viewer with lazy page render/unrender and anchor-preserving zoom.',
      'Storage keyed by each paper’s SHA-256 hash, so notes survive renaming, moving or re-downloading.',
    ],
    repo: 'https://github.com/meojaswi/Pypr',
    problem:
      'Notes on a paper are easy to lose. If they are tied to a file path, renaming or moving the PDF breaks the link; if they are tied to screen positions, zooming shifts them off the text.',
    architecture: [
      [
        { name: 'Research paper', note: 'PDF' },
        { name: 'Web article', note: 'Offline reading view' },
      ],
      [{ name: 'Reader', note: 'Tabs, chapter navigation and a custom pdf.js viewer' }],
      [{ name: 'Highlights and notes', note: 'Highlights stored in PDF page units' }],
      [{ name: 'Local storage', note: 'Keyed by the paper’s SHA-256 hash, written atomically' }],
    ],
    decisions: [
      {
        title: 'Identify papers by content',
        body: 'Local storage is keyed by each paper’s SHA-256 hash, so highlights and notes survive renaming, moving or re-downloading.',
      },
      {
        title: 'Store highlights in page units',
        body: 'Highlights are saved in PDF page units, so they stay aligned with the text at any scale.',
      },
      {
        title: 'Render only what is needed',
        body: 'The custom viewer renders and unrenders pages lazily, and zooming keeps your place on the page.',
      },
      {
        title: 'Atomic writes',
        body: 'Every write to local storage is atomic.',
      },
    ],
    next: [
      'Search inside the paper.',
      'Dictionary lookup for a selected word, saved into the note.',
      'Backup of the annotations folder to Google Drive.',
    ],
  },
  {
    slug: 'zap',
    title: 'Zap',
    tagline: 'Private text expander for Windows',
    summary:
      'Type a short trigger in any Windows app and Zap turns it into your saved text: emails, addresses, replies or code.',
    stack: ['Rust', 'Tauri', 'JavaScript', 'Windows DPAPI'],
    bullets: [
      'Expands triggers inline through a low-level keyboard hook, or from a search popup in any app.',
      'Snippets are encrypted on disk with Windows DPAPI, and keystrokes are never logged or saved.',
      'Signed automatic updates, with releases built and published by GitHub Actions.',
    ],
    repo: 'https://github.com/meojaswi/Zap',
    live: 'https://zap-rho-five.vercel.app',
    problem:
      'Typing the same addresses, replies and code over and over is slow. A text expander fixes that, but to spot a trigger in any app it has to watch the keyboard, so it has to be careful about what it keeps.',
    architecture: [
      [{ name: 'Keyboard hook', note: 'Keeps only the last few characters, in memory' }],
      [{ name: 'Snippet store', note: 'Holds the triggers; encrypted on disk with DPAPI' }],
      [{ name: 'Expander', note: 'Fills in placeholders such as the date' }],
      [
        { name: 'Paste', note: 'Normal snippets, kept out of clipboard history' },
        { name: 'Type key by key', note: 'Sensitive snippets, which never touch the clipboard' },
      ],
    ],
    decisions: [
      {
        title: 'Keep as little as possible',
        body: 'The hook holds only as many characters as the longest trigger, in memory. Switching windows or clicking clears them, and nothing is logged or written to disk.',
      },
      {
        title: 'Two ways to insert text',
        body: 'Normal snippets are pasted, and your previous clipboard text is put back. Snippets marked Sensitive are typed key by key, which is slower but keeps them off the clipboard.',
      },
      {
        title: 'Encryption tied to the Windows account',
        body: 'Snippets are encrypted with Windows DPAPI, so only your Windows account can read them.',
      },
      {
        title: 'Undo only when it is safe',
        body: 'Pressing Backspace right after an expansion brings the trigger back, but only when Zap knows exactly how much text to delete.',
      },
    ],
    // TODO(Kumar): Zap's repo has no roadmap, so there is nothing to list yet.
    next: [],
  },
]

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['C++', 'Go', 'Python', 'JavaScript', 'TypeScript'] },
  { name: 'Backend & AI', items: ['FastAPI', 'Go net/http', 'REST APIs', 'LangChain', 'RAG'] },
  { name: 'Frontend & Desktop', items: ['React', 'Electron', 'Hugo', 'HTML', 'CSS', 'Tailwind'] },
  { name: 'Databases & Caching', items: ['MySQL', 'MongoDB', 'Redis'] },
  { name: 'Cloud & Tools', items: ['AWS (Amplify, Lambda, Bedrock)', 'Git', 'Docker', 'GitHub Actions'] },
]

export const achievements: Achievement[] = [
  { title: 'Scaler x Wispr Flow Hackathon', date: 'Nov 2026', detail: 'Advanced to Round 2.' },
  {
    title: 'Vice President, Startup Ignition Cell, RVITM',
    detail: 'Organized and hosted an entrepreneurship talk for junior students.',
  },
  { title: 'Problem solving', detail: 'Solved 200+ DSA problems across LeetCode and Codeforces.' },
  { title: 'Bug Squash Competition', date: 'Dec 2024', detail: 'Advanced to the 2nd round.' },
  { title: 'College Cricket Team, RVITM', detail: 'Active member of the college team.' },
]

export const education = {
  school: 'RV Institute of Technology and Management',
  location: 'Bengaluru, India',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2024 – 2028',
  grade: 'CGPA 8.89/10 (till 4th sem)',
}
