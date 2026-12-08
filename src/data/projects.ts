export type ProjectSlug = 'prospera' | 'nexustrade' | 'cortex' | 'planora' | 'homeledger';

export interface Decision { title: string; why: string; tradeoff: string }
export interface Challenge { title: string; problem: string; solution: string }
export interface Screen { src: string; caption: string }

export interface Project {
  slug: ProjectSlug;
  index: string;
  name: string;
  kind: string;
  year: string;
  /** ≤ 12 words — used on cards. */
  tagline: string;
  /** One or two sentences — case-study intro. */
  summary: string;
  /** Short line used on the next-project link. */
  hook: string;
  tags: string[];
  role: string;
  platform: string;
  stack: string[];
  links: { source: string; demo?: string };
  facts: { value: string; label: string }[];
  problem: string;
  built: string[];
  architecture:
    | { kind: 'image'; src: string; alt: string; caption: string; width: number; height: number }
    | { kind: 'cortex' }
    | { kind: 'prospera' }
    | { kind: 'homeledger' };
  decisions: Decision[];
  challenges: Challenge[];
  screens?: Screen[];
  next: string[];
  seo: string;
}

export const projects: Project[] = [
  {
    slug: 'prospera',
    index: '01',
    name: 'Prospera',
    kind: 'AI agents · Full-stack',
    year: '2026',
    tagline: 'A multi-agent AI system that finds, audits and qualifies sales leads.',
    summary:
      'Fourteen agent modules find local businesses, audit their websites, score the opportunity and draft outreach — with a blind second opinion, evidence gates and a human approval step before anything is sent.',
    hook: 'Fourteen agents, a blind arbiter, and no message sent without approval.',
    tags: ['Multi-agent LLM', 'Node.js', 'PostgreSQL', 'Playwright'],
    role: 'Solo — agent pipeline, API, operator console',
    platform: 'Web app · Express API',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'PostgreSQL', 'Drizzle ORM', 'Gemini API', 'Playwright', 'Browserless', 'Apify', 'Zod', 'Pino', 'Tailwind CSS'],
    links: { source: 'https://github.com/ahsanrind01/Prospera' },
    facts: [
      { value: '14', label: 'agent modules' },
      { value: '50+', label: 'evaluation scripts' },
      { value: '0', label: 'messages sent without approval' },
    ],
    problem:
      'Finding good sales leads is mostly research: is the business real, is its website losing customers, can it pay, who do you contact? Prospera automates that research — but an LLM that guesses is worse than none, so every score has to be backed by evidence and checked twice.',
    built: [
      'Discovery from Google Maps and web search, with deduplication',
      'Website crawl plus desktop and mobile screenshot audits',
      'Money and pain signals with deterministic qualification gates',
      'A scoring agent and a blind arbiter that never sees its answer',
      'Offer, contact-strategy and drafting agents for outreach',
      'Operator console: lead board, live agent trace, evidence view',
      'Calibration loop that proposes weights from real outcomes',
      'Golden datasets and 50+ evaluation scripts',
    ],
    architecture: { kind: 'prospera' },
    decisions: [
      {
        title: 'A second, blind opinion',
        why: 'The arbiter scores each lead on the same 7-dimension rubric without seeing the scoring agent’s result. Large per-dimension gaps are flagged instead of averaged away.',
        tradeoff: 'Two LLM calls per lead.',
      },
      {
        title: 'Deterministic rules around the LLM',
        why: 'Evidence ceilings cap any score the evidence can’t support, and money/pain gates decide which leads earn the expensive research.',
        tradeoff: 'Rules need tuning per industry.',
      },
      {
        title: 'Humans approve every message',
        why: 'The send route refuses any lead that hasn’t been explicitly approved — autonomous sending is disabled in code.',
        tradeoff: 'Slower than full automation, on purpose.',
      },
      {
        title: 'Calibrate from outcomes',
        why: 'Weight changes come from won/lost results using a Wilson 95% lower bound, need 30+ samples, move at most ±15 and wait for an operator to apply them.',
        tradeoff: 'Needs real outcome data before it helps.',
      },
    ],
    challenges: [
      {
        title: 'Scraped pages can carry prompt injection',
        problem: 'Website text ends up inside LLM prompts.',
        solution: 'Untrusted content is sanitised, length-capped, labelled as data and checked for injection patterns before it reaches a prompt — with its own eval script.',
      },
      {
        title: 'Crawling arbitrary URLs safely',
        problem: 'A lead’s “website” could point at an internal address.',
        solution: 'URLs are resolved first and blocked if they land on private, loopback or cloud-metadata ranges (SSRF protection).',
      },
      {
        title: 'Long, paid runs that survive crashes',
        problem: 'A run takes minutes and many metered API calls.',
        solution: 'Runs hold a lease and resume after a restart; idempotency keys stop duplicate runs; per-provider circuit breakers and budgets stop runaway spend.',
      },
    ],
    next: [
      'Write a README with setup steps and the architecture.',
      'Split the 2,000-line lead processor into smaller stage modules.',
      'Publish precision numbers from the golden set.',
    ],
    seo: 'Case study: Prospera, a multi-agent AI lead-generation system with a blind arbiter, evidence gates, prompt-injection defences, human approval and outcome-based calibration.',
  },
  {
    slug: 'nexustrade',
    index: '03',
    name: 'NexusTrade',
    kind: 'Distributed systems',
    year: '2026',
    tagline: 'A crypto exchange built as nine event-driven services.',
    summary:
      'Order matching, wallets, a double-entry ledger and Stripe funding — nine Node.js services on Kafka, with a React Native trading app.',
    hook: 'Kafka, a Redis order book and a ledger every balance can be rebuilt from.',
    tags: ['Kafka', 'Redis', 'PostgreSQL', 'React Native'],
    role: 'Solo — architecture, services, mobile app',
    platform: 'Node.js services · iOS / Android',
    stack: ['TypeScript', 'Node.js', 'Express', 'Apache Kafka', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'Socket.IO', 'Stripe', 'Docker Compose', 'React Native', 'Expo Router', 'Zustand', 'TanStack Query'],
    links: { source: 'https://github.com/ahsanrind01/NexusTrade' },
    facts: [
      { value: '9', label: 'services' },
      { value: '4', label: 'Kafka topics on the order path' },
      { value: '1', label: 'ledger as source of truth' },
    ],
    problem:
      'In an exchange, several things touch the same money at once. I wanted to see how far it can be split into services that only talk through events — while every balance stays explainable from one ledger.',
    built: [
      'API gateway that verifies JWTs once and forwards identity',
      'Order service that reserves funds before publishing to Kafka',
      'Matching engine on Redis sorted sets — limit, market, partial fills',
      'Wallet with total / available / locked balances per asset',
      'Append-only PostgreSQL ledger for every credit and debit',
      'Stripe funding with webhooks, plus a withdrawal consumer',
      'Liquidity bots so the book is never empty in testing',
      'React Native app: live prices, charts, order entry, P&L',
    ],
    architecture: {
      kind: 'image',
      src: '/media/nx-arch.webp',
      alt: 'NexusTrade architecture: mobile app to API gateway, which routes to Auth, Order, Wallet, Market and Funding services. Services publish to a Kafka event bus consumed by the matching engine, ledger service and liquidity bot. PostgreSQL and Redis form the shared infrastructure; Funding calls Stripe.',
      caption: 'Every write that moves money goes through Kafka. The gateway is the only public entry point.',
      width: 1800,
      height: 1773,
    },
    decisions: [
      {
        title: 'Events, not distributed transactions',
        why: 'Matching, settlement and ledger writes fail and recover independently. A slow consumer falls behind instead of blocking order entry.',
        tradeoff: 'Eventual consistency — every consumer must expect duplicates.',
      },
      {
        title: 'Order book in Redis sorted sets',
        why: 'Price is the score, so best bid and ask are a range read. A zero-padded arrival sequence breaks ties: price-time priority with one structure.',
        tradeoff: 'Durability depends on Redis persistence.',
      },
      {
        title: 'Redis for reads, ledger for truth',
        why: 'Hot balances live in Redis. On startup they are rebuilt by summing the PostgreSQL ledger.',
        tradeoff: 'Two copies of each balance — the ledger always wins.',
      },
      {
        title: 'Reserve, then settle',
        why: 'Placing an order moves funds from available to locked, so one balance can never back two orders.',
        tradeoff: 'Every order needs a release path, or funds stay locked.',
      },
    ],
    challenges: [
      {
        title: 'Kafka delivers at least once',
        problem: 'A replayed trade event would credit the seller twice.',
        solution: 'The wallet claims wallet:settlement:trade:<tradeId> with Redis SET NX (7-day TTL) and skips the event if the key exists. Ledger rows carry a unique reference id, so the database rejects duplicates too.',
      },
      {
        title: 'One order, many fills',
        problem: 'A taker can match several makers at different prices; a market order must never rest.',
        solution: 'The engine fills against the best counter-order until size or limit runs out, publishing one trade per fill. A market remainder is cancelled and its reservation released.',
      },
      {
        title: 'Bots and users share one book',
        problem: 'A user’s buy could match their own resting sell.',
        solution: 'Best-match lookups skip orders owned by the same user.',
      },
    ],
    screens: [
      { src: '/media/nx-dashboard-1.webp', caption: 'Portfolio' },
      { src: '/media/nx-market.webp', caption: 'Live markets' },
      { src: '/media/nx-trade.webp', caption: 'Order entry' },
      { src: '/media/nx-orderbook.webp', caption: 'Order book' },
      { src: '/media/nx-crypto-graph.webp', caption: 'Candles' },
      { src: '/media/nx-wallet-1.webp', caption: 'Wallet & P&L' },
    ],
    next: [
      'Single writer per asset, so best-price lookups stop scanning for self-trades.',
      'Transactional outbox so a DB write and its event can never diverge.',
      'Load-test the order path and publish real latency numbers.',
    ],
    seo: 'Case study: NexusTrade, a Kafka-based cryptocurrency exchange with nine Node.js services, a Redis order book, an idempotent wallet and a PostgreSQL ledger.',
  },
  {
    slug: 'cortex',
    index: '02',
    name: 'Cortex',
    kind: 'AI · Retrieval',
    year: '2026',
    tagline: 'A RAG chatbot whose answers cite the exact source lines.',
    summary:
      'Answers from your documents, websites and GitHub repos — with hybrid search, line-level citations and an evaluation harness instead of guesswork.',
    hook: 'Hybrid search fused with RRF, and answers that cite exact file lines.',
    tags: ['pgvector', 'Hybrid search', 'ONNX', 'Vitest'],
    role: 'Solo — retrieval pipeline, API, web client',
    platform: 'Web app · Express API',
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Transformers.js (ONNX)', 'Vercel AI SDK', 'Groq', 'React', 'Vite', 'Vitest', 'Docker'],
    links: { source: 'https://github.com/ahsanrind01/cortex' },
    facts: [
      { value: '38', label: 'automated tests' },
      { value: '6', label: 'languages chunked by syntax' },
      { value: '$0', label: 'embedding cost — runs locally' },
    ],
    problem:
      'An LLM answer is only useful if you can check it. Cortex ties every answer to retrieved sources — down to the file and line range — and measures retrieval with a benchmark.',
    built: [
      'Ingestion for PDFs, Markdown, web pages and public GitHub repos',
      'Code-aware chunking on declarations for six languages',
      'Local MiniLM embeddings via ONNX — no API cost or rate limits',
      'pgvector HNSW + Postgres full-text, fused with RRF',
      'Follow-up rewriting, SSE streaming, a refineSearch tool',
      'SHA-256 dedup so re-sync only embeds what changed',
      'Multi-tenant API keys scoped to each caller’s projects',
      'Eval harness: Recall@5, keyword grounding, latency',
    ],
    architecture: { kind: 'cortex' },
    decisions: [
      {
        title: 'Hybrid retrieval with RRF',
        why: 'Vectors handle paraphrase but miss exact identifiers; full-text catches them. RRF merges both rankings without calibrating scores.',
        tradeoff: 'Two queries per retrieval.',
      },
      {
        title: 'Embeddings run in-process',
        why: 'No per-token cost, no network hop, and the same input always gives the same vector.',
        tradeoff: 'A small 384-d model — hence hybrid search and evals.',
      },
      {
        title: 'One Postgres for everything',
        why: 'Chunks, chats, tenants and vectors share one database, so filters, dedup and similarity run in one query.',
        tradeoff: 'Fewer tuning options than a dedicated vector store at huge scale.',
      },
    ],
    challenges: [
      {
        title: 'Follow-ups retrieve nothing',
        problem: '“What about its consumer?” means nothing on its own.',
        solution: 'A fast model condenses history + question into a standalone query before embedding; on failure the raw question is used.',
      },
      {
        title: 'Re-syncing without duplicates',
        problem: 'Re-ingesting a changed repo would duplicate and re-embed everything.',
        solution: 'Chunks are hashed and upserted ON CONFLICT (project_id, content_hash); sync embeds only new or changed chunks and prunes deleted ones.',
      },
      {
        title: 'Citations you can click',
        problem: '“From repo X” can’t be checked quickly.',
        solution: 'Chunkers keep start/end lines, so citations deep-link to blob/main/src/handler.ts#L24-L68.',
      },
    ],
    next: [
      'Grow the golden set past six questions and run evals in CI.',
      'Add a cross-encoder reranker — and measure if Recall@5 improves.',
      'Move large-repo ingestion onto a background queue.',
    ],
    seo: 'Case study: Cortex, a RAG chatbot with pgvector hybrid search, Reciprocal Rank Fusion, line-level GitHub citations, local embeddings and an evaluation harness.',
  },
  {
    slug: 'planora',
    index: '04',
    name: 'Planora',
    kind: 'Full-stack · Mobile',
    year: '2026',
    tagline: 'A two-sided booking marketplace in one React Native app.',
    summary:
      'Customers find and pay for local services; business owners run schedules, bookings and chat — one app split by role, one Node.js API.',
    hook: 'Role-based app, real opening hours, Stripe refunds and an event bus.',
    tags: ['React Native', 'Express', 'MongoDB', 'Stripe'],
    role: 'Solo — product, mobile app, API',
    platform: 'iOS / Android · Express API',
    stack: ['React Native', 'Expo', 'React Navigation', 'Zustand', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Socket.IO', 'Stripe', 'SendGrid', 'Expo Push'],
    links: {
      source: 'https://github.com/ahsanrind01/Planora',
      demo: 'https://appetize.io/app/ios/com.ahsanrind.mobileapp?device=iphone15promax&osVersion=17.2&toolbar=true',
    },
    facts: [
      { value: '2', label: 'roles, one codebase' },
      { value: '9', label: 'API domains' },
      { value: '3', label: 'notification channels' },
    ],
    problem:
      'Most booking projects only build the customer half. The hard rules live on the operator side — opening hours, overlaps, refunds — so Planora builds both.',
    built: [
      'One Expo app; the root navigator routes by user role',
      'Bookings checked against weekly hours and existing slots',
      'Stripe PaymentIntents at checkout, refunds on cancel',
      'Socket.IO chat with read receipts, stored in MongoDB',
      'Event bus feeding SendGrid email, Expo push and sockets',
      'Manager workspace: services, hours, approvals, inbox',
    ],
    architecture: {
      kind: 'image',
      src: '/media/pl-arch.webp',
      alt: 'Planora architecture: the React Native app calls a single Express API that routes to Auth, Business, Bookings, Chat and Payments modules. Modules read and write MongoDB and local disk, and emit to a Node event bus. The bus feeds a notification worker (SendGrid email, Expo push) and a Socket.IO broadcaster that delivers chat to the app.',
      caption: 'One Express API. Side effects leave the request path through the event bus.',
      width: 1800,
      height: 1188,
    },
    decisions: [
      {
        title: 'One app, split at the navigator',
        why: 'Auth, API client, stores and components are shared; the navigator picks customer or manager tabs.',
        tradeoff: 'A few screens are duplicated rather than over-abstracted.',
      },
      {
        title: 'Side effects behind an event bus',
        why: 'A booking never waits on SendGrid or Expo, and a failing provider can’t fail the request.',
        tradeoff: 'In-process bus — a restart mid-delivery loses that notification.',
      },
      {
        title: 'Overlap as an interval query',
        why: 'Conflict = existing starts before new ends and ends after new starts. Catches partial overlaps of different lengths.',
        tradeoff: 'No transaction yet, so two simultaneous requests could race.',
      },
    ],
    challenges: [
      {
        title: 'Booking inside real hours',
        problem: 'Customers could book closed days or past closing.',
        solution: 'The API converts time and duration to minutes, checks that weekday’s schedule, then runs the overlap query.',
      },
      {
        title: 'Money on cancellation',
        problem: 'Cancelling a paid booking must not leave the payment captured.',
        solution: 'Refund through Stripe first; only on success is the booking marked refunded and cancelled.',
      },
      {
        title: 'Chat on flaky connections',
        problem: 'Mobile sockets drop constantly.',
        solution: 'Messages are written to MongoDB before broadcast, and history loads from the API — a drop means late, not lost.',
      },
    ],
    screens: [
      { src: '/media/pl-dashboard1.webp', caption: 'Discover' },
      { src: '/media/pl-business.webp', caption: 'Business profile' },
      { src: '/media/pl-booking.webp', caption: 'Slots & checkout' },
      { src: '/media/pl-chat.webp', caption: 'Chat' },
      { src: '/media/pl-dashboard3.webp', caption: 'Manager overview' },
      { src: '/media/pl-schedule.webp', caption: 'Hours editor' },
    ],
    next: [
      'Confirm payments with a Stripe webhook, not the client’s report.',
      'Durable queue instead of the in-process event bus.',
      'Close the double-booking race with a transaction or unique slot.',
      'Move uploads from local disk to object storage.',
    ],
    seo: 'Case study: Planora, a React Native and Node.js booking marketplace with role-based navigation, Stripe payments and refunds, Socket.IO chat and an event bus for notifications.',
  },
  {
    slug: 'homeledger',
    index: '05',
    name: 'Homeledger',
    kind: 'Mobile · Offline-first',
    year: '2026',
    tagline: 'An offline-first Flutter app where children’s records never leave the phone.',
    summary:
      'Homeschooling parents log learning hours, track them against state rules and export portfolio PDFs — no accounts, no cloud, no analytics.',
    hook: 'Records stay on the device; one policy function decides what’s paid.',
    tags: ['Flutter', 'Riverpod', 'Drift / SQLite', '260+ tests'],
    role: 'Solo — product, Flutter app',
    platform: 'Android',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'ML Kit Document Scanner', 'pdf', 'RevenueCat'],
    links: { source: 'https://github.com/ahsanrind01/Homeledger' },
    facts: [
      { value: '260+', label: 'unit, widget & policy tests' },
      { value: '0', label: 'accounts or servers' },
      { value: '7-day', label: 'offline grace period' },
    ],
    problem:
      'US homeschooling families are often asked to show learning records — children’s names, hours, scanned work. Homeledger keeps all of it on the device and still exports a PDF a district can read.',
    built: [
      'Daily logging per child and subject, paced against state rules',
      'Work samples captured with the ML Kit document scanner',
      'On-device PDF portfolio export',
      'Zip backup and restore with a manifest',
      'Subscription gating through one pure policy function',
      '48dp targets, layouts checked at 200% text size',
    ],
    architecture: { kind: 'homeledger' },
    decisions: [
      {
        title: 'Offline-first on SQLite',
        why: 'Children’s data shouldn’t leave the phone, and the app must work anywhere.',
        tradeoff: 'No sync between devices — only explicit backups.',
      },
      {
        title: 'One feature-policy function',
        why: 'Screens never read subscription state; they ask canUse(feature, entitlement, now) — pure and easy to test.',
        tradeoff: 'Every gated screen must route through it, enforced by tests.',
      },
      {
        title: 'Never hold data hostage',
        why: 'When a plan lapses, everything stays visible, editable and exportable. Only new paid actions lock.',
        tradeoff: 'Less pressure to renew. That was the point.',
      },
    ],
    challenges: [
      {
        title: 'Different rules in every state',
        problem: 'Required hours and subjects vary by state.',
        solution: 'Requirements are data — rule profiles plus custom rules — resolved before the progress calculator runs.',
      },
      {
        title: 'Entitlements without a network',
        problem: 'A paying parent offline for a week shouldn’t lose features.',
        solution: 'Entitlement state stores when it was last verified; isPaid allows 7 days of grace.',
      },
      {
        title: 'No bleed between children',
        problem: 'Switching child is one tap, and every query depends on it.',
        solution: 'Repository queries are scoped by child id, with switching covered by tests.',
      },
    ],
    next: ['Encrypt backup archives.', 'Ship iOS from the same codebase.'],
    seo: 'Case study: Homeledger, an offline-first Flutter app with Drift, a single feature-policy function, on-device PDF export and 260+ tests.',
  },
];

const ORDER: ProjectSlug[] = ['prospera', 'cortex', 'nexustrade', 'planora', 'homeledger'];
projects.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
