export type ProjectSlug = 'nexustrade' | 'cortex' | 'planora' | 'homeledger';

export interface Decision {
  title: string;
  why: string;
  tradeoff: string;
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
}

export interface Screen {
  src: string;
  caption: string;
}

export interface Project {
  slug: ProjectSlug;
  index: string;
  name: string;
  kind: string;
  year: string;
  /** One sentence: what it is. */
  summary: string;
  /** Short line used on the homepage list. */
  hook: string;
  role: string;
  platform: string;
  stack: string[];
  links: { source: string; demo?: string };
  facts: { value: string; label: string }[];
  highlights: string[];
  problem: string[];
  built: string[];
  architecture:
    | { kind: 'image'; src: string; alt: string; caption: string; width: number; height: number }
    | { kind: 'cortex' }
    | { kind: 'homeledger' };
  decisions: Decision[];
  challenges: Challenge[];
  screens?: Screen[];
  next: string[];
  seo: string;
}

export const projects: Project[] = [
  {
    slug: 'nexustrade',
    index: '01',
    name: 'NexusTrade',
    kind: 'Distributed systems · Mobile',
    year: '2026',
    summary:
      'A cryptocurrency exchange built as nine event-driven services — order matching, wallets, a double-entry ledger and Stripe funding — with a React Native trading app.',
    hook: 'Nine services on Kafka, a Redis order book with price-time priority, and a ledger that every balance can be rebuilt from.',
    role: 'Solo — architecture, backend services, mobile app',
    platform: 'Node.js services · iOS / Android app',
    stack: ['TypeScript', 'Node.js', 'Express', 'Apache Kafka', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'Socket.IO', 'Stripe', 'Docker Compose', 'React Native', 'Expo Router', 'Zustand', 'TanStack Query'],
    links: { source: 'https://github.com/ahsanrind01/NexusTrade' },
    facts: [
      { value: '9', label: 'independently deployable services' },
      { value: '4', label: 'Kafka topics on the order path' },
      { value: '1', label: 'ledger as the source of truth' },
    ],
    highlights: [
      'Matching engine supports limit and market orders, partial fills and self-trade prevention.',
      'Idempotent consumers: a redelivered trade event can never settle twice.',
      'Funds are reserved when an order is placed and released on cancel, so balances cannot be double-spent.',
    ],
    problem: [
      'In an exchange, several things touch the same money at once. Placing an order reserves funds, a match moves them between two users, and a cancellation returns whatever is left. If all of that runs through one database and one code path, any slow step stalls the whole exchange. If it is split carelessly, balances drift.',
      'I built NexusTrade to find out how far an exchange can be split into services that only talk through events — while keeping every balance explainable from a single ledger.',
    ],
    built: [
      'An API gateway that verifies JWTs once and forwards the caller’s identity to internal services, which never handle tokens themselves.',
      'An order service that reserves funds in the wallet before publishing the order to Kafka.',
      'A matching engine that consumes pending orders and keeps a per-asset order book in Redis sorted sets, with limit orders, market orders and partial fills.',
      'A wallet service that tracks total, available and locked balances per asset and settles both sides of every trade.',
      'An append-only ledger in PostgreSQL recording credits and debits for deposits, withdrawals and trades.',
      'A Stripe funding service with webhook handling and a withdrawal consumer.',
      'A liquidity bot service that runs bot accounts placing orders, so the book is never empty during testing.',
      'A React Native app with live prices over Socket.IO, candlestick charts, order entry, an order book, wallet and portfolio P&L.',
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
        title: 'Events between services, no distributed transactions',
        why: 'Matching, settlement and ledger writes can fail and recover independently. A slow consumer falls behind instead of blocking order entry.',
        tradeoff: 'Consistency becomes eventual, and every consumer has to expect the same event more than once.',
      },
      {
        title: 'Order book in Redis sorted sets',
        why: 'The price is the score, so the best bid and ask are a range read. A zero-padded arrival sequence is written as the first field of each entry, so orders at the same price sort by arrival — price-time priority without a second data structure.',
        tradeoff: 'The book’s durability depends on Redis persistence, and skipping a user’s own orders currently means walking that side of the book.',
      },
      {
        title: 'Redis for reads, the ledger for truth',
        why: 'Wallet reads are hot, so balances live in Redis. On startup the wallet cache is rebuilt by summing credits and debits in the PostgreSQL ledger.',
        tradeoff: 'There are two representations of each balance. The ledger always wins.',
      },
      {
        title: 'Reserve, then settle',
        why: 'Placing an order moves funds from available to locked, so the same balance cannot back two open orders. Fills consume the reservation; a cancel or a closed market order releases what is left.',
        tradeoff: 'Every order needs a matching release path, or funds stay locked.',
      },
    ],
    challenges: [
      {
        title: 'Kafka delivers at least once',
        problem: 'A replayed trade event would credit the seller twice.',
        solution: 'Before applying an event, the wallet claims a key such as wallet:settlement:trade:<tradeId> with Redis SET NX and a seven-day expiry; if the key exists, the event is skipped. Ledger transactions carry a unique reference id, so a duplicate write is rejected by the database.',
      },
      {
        title: 'One order, many fills',
        problem: 'A taker can match several makers at different prices, and a market order must never rest on the book.',
        solution: 'The engine fills against the best counter-order until the amount or the limit price runs out, publishing one trade per fill with both sides’ remaining amounts. An unfilled market remainder is cancelled and an order-finalized event releases the unused reservation.',
      },
      {
        title: 'Bots and users share one book',
        problem: 'Without a guard, a user’s buy could match their own resting sell.',
        solution: 'Best-match lookups skip orders that belong to the same user.',
      },
    ],
    screens: [
      { src: '/media/nx-dashboard-1.webp', caption: 'Portfolio dashboard' },
      { src: '/media/nx-market.webp', caption: 'Markets, live over Socket.IO' },
      { src: '/media/nx-trade.webp', caption: 'Limit and market order entry' },
      { src: '/media/nx-orderbook.webp', caption: 'Order book depth' },
      { src: '/media/nx-crypto-graph.webp', caption: 'Candlestick chart' },
      { src: '/media/nx-wallet-1.webp', caption: 'Wallet and unrealised P&L' },
    ],
    next: [
      'Run matching as a single writer per asset with Kafka as the log, so best-price lookups no longer scan for self-trade exclusion.',
      'Add a transactional outbox so a database write and its Kafka event can never diverge.',
      'Load-test the order path and publish measured latency, rather than assuming it.',
    ],
    seo: 'Case study: NexusTrade, a Kafka-based cryptocurrency exchange with nine Node.js services, a Redis order book, an idempotent wallet and a PostgreSQL ledger.',
  },
  {
    slug: 'cortex',
    index: '02',
    name: 'Cortex',
    kind: 'AI · Retrieval',
    year: '2026',
    summary:
      'A retrieval-augmented chatbot that answers from your documents, websites and GitHub repositories — with hybrid search, line-level citations and an evaluation harness.',
    hook: 'Hybrid vector and full-text search fused with RRF, answers that cite exact file lines, and a benchmark instead of guesswork.',
    role: 'Solo — retrieval pipeline, API, web client',
    platform: 'Web app · Express API',
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Transformers.js (ONNX)', 'Vercel AI SDK', 'Groq', 'React', 'Vite', 'Vitest', 'Docker'],
    links: { source: 'https://github.com/ahsanrind01/cortex' },
    facts: [
      { value: '38', label: 'automated tests' },
      { value: '6', label: 'languages with code-aware chunking' },
      { value: '$0', label: 'embedding cost — models run locally' },
    ],
    highlights: [
      'Dense HNSW search and PostgreSQL full-text search, combined with Reciprocal Rank Fusion.',
      'Citations link to the exact line range in a GitHub repository.',
      'Re-syncing a source only re-embeds chunks whose SHA-256 hash changed.',
    ],
    problem: [
      'An LLM answer is only useful if you can check it. Generic chatbots answer confidently from stale training data and give you nothing to verify.',
      'Cortex keeps every answer tied to retrieved sources — down to the file and line range in a repository — and measures retrieval quality with a benchmark rather than by eye.',
    ],
    built: [
      'Ingestion adapters for files (PDF, Markdown, text), web pages (parsed with Cheerio, keeping the nearest heading) and public GitHub repositories (keeping line ranges per chunk).',
      'A code-aware chunker that splits TypeScript, JavaScript, Python, Go, Rust, Java and C++ on declarations instead of token counts.',
      'Local embeddings with all-MiniLM-L6-v2 through ONNX, so there is no per-token API cost or rate limit.',
      'PostgreSQL with pgvector: an HNSW cosine index for dense search, a generated tsvector with a GIN index for lexical search, fused with Reciprocal Rank Fusion.',
      'A chat pipeline that rewrites follow-up questions into standalone queries, streams answers over Server-Sent Events, and lets the model call a refineSearch tool for up to two extra retrieval rounds.',
      'Content hashing with a unique (project, hash) index, so re-ingestion and live re-sync only embed what changed.',
      'Multi-tenant API keys, with every query scoped to the caller’s projects.',
      'An evaluation harness reporting Recall@5, keyword grounding and latency on golden datasets, plus 38 Vitest tests.',
    ],
    architecture: { kind: 'cortex' },
    decisions: [
      {
        title: 'Hybrid retrieval with Reciprocal Rank Fusion',
        why: 'Vector search handles paraphrase but misses exact identifiers such as function or topic names; full-text search catches those. RRF merges the two rankings without calibrating two different score scales.',
        tradeoff: 'Two queries per retrieval, and a fusion constant to tune.',
      },
      {
        title: 'Embeddings run in-process',
        why: 'No per-token cost, no network round trip, and the same input always gives the same vector.',
        tradeoff: 'A small 384-dimension model is less accurate than large hosted models — which is exactly why hybrid search and the eval harness exist.',
      },
      {
        title: 'One database for vectors, chats and tenants',
        why: 'Chunks, conversations, users and vectors live in PostgreSQL, so tenant filters, deduplication and similarity search happen in the same SQL with the same transactions.',
        tradeoff: 'Fewer index-tuning options than a dedicated vector store at very large scale.',
      },
    ],
    challenges: [
      {
        title: 'Follow-up questions retrieve nothing',
        problem: '“What about its consumer?” has no searchable meaning on its own.',
        solution: 'A fast model condenses the conversation and the new question into a standalone query before embedding. If that step fails, the raw question is used instead.',
      },
      {
        title: 'Re-syncing without duplicates',
        problem: 'Re-ingesting a changed repository would duplicate every chunk and re-embed everything.',
        solution: 'Each chunk is hashed and upserted with ON CONFLICT (project_id, content_hash). Sync compares hashes, embeds only new or changed chunks and prunes deleted ones.',
      },
      {
        title: 'Citations that point somewhere real',
        problem: 'A citation that says “from repo X” cannot be checked quickly.',
        solution: 'Chunkers carry start and end lines, so citations become deep links like blob/main/src/handler.ts#L24-L68. Web chunks carry their nearest h1–h3 heading.',
      },
    ],
    next: [
      'Grow the golden set beyond six questions — keyword grounding is still 50% on some — and run the eval in CI.',
      'Add a cross-encoder reranker after RRF and measure whether Recall@5 actually improves.',
      'Move large-repository ingestion onto a background queue.',
    ],
    seo: 'Case study: Cortex, a RAG chatbot with pgvector hybrid search, Reciprocal Rank Fusion, line-level GitHub citations, local embeddings and an evaluation harness.',
  },
  {
    slug: 'planora',
    index: '03',
    name: 'Planora',
    kind: 'Full-stack · Mobile marketplace',
    year: '2026',
    summary:
      'A two-sided booking marketplace: customers discover and pay for local services, business owners run schedules, bookings and customer chat — one React Native app, one Node.js API.',
    hook: 'One app routed by role, bookings validated against real opening hours, refunds on cancel, and side effects behind an event bus.',
    role: 'Solo — product, mobile app, API',
    platform: 'iOS / Android app · Express API',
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
    highlights: [
      'Bookings are checked against the business’s weekly hours and rejected if they overlap an existing slot.',
      'Cancelling a paid booking refunds through Stripe first; if the refund fails, the cancel fails.',
      'Email, push and chat delivery run as subscribers to an event bus, off the request path.',
    ],
    problem: [
      'Most booking side-projects only build the customer half. The operator side is where the hard rules live: opening hours, overlapping appointments, cancelling after payment, and keeping the customer informed.',
      'Planora covers both sides in one codebase, split by role.',
    ],
    built: [
      'Role-based navigation in one Expo app: the root navigator sends customers and business managers to different tab sets, based on the signed-in user’s role.',
      'A booking API that checks the requested time against that weekday’s opening hours and rejects overlapping appointments.',
      'Stripe PaymentIntents at checkout, and Stripe refunds when a paid booking is cancelled.',
      'Real-time chat over Socket.IO rooms per conversation, with read receipts and messages stored in MongoDB.',
      'An event bus: controllers emit bookingCreated and newMessage; subscribers send SendGrid email, Expo push notifications and socket broadcasts.',
      'A manager workspace: services, weekly hours editor, booking approvals, inbox and a booking summary.',
      'Image uploads through Multer with a 5 MB limit and type validation, plus admin verification for new businesses.',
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
        why: 'Authentication, the API client, stores and UI components are shared. The root navigator picks customer or manager tabs from the user’s role.',
        tradeoff: 'The two flows diverge enough that a few screens are deliberately duplicated rather than abstracted.',
      },
      {
        title: 'Side effects behind an event bus',
        why: 'Creating a booking should not wait on SendGrid or Expo. A failing email provider cannot fail the booking request.',
        tradeoff: 'The bus is an in-process EventEmitter: if the server restarts mid-delivery, that notification is lost.',
      },
      {
        title: 'Overlap as an interval query',
        why: 'A booking conflicts when an existing one starts before the new one ends and ends after it starts. That catches partial overlaps between services of different lengths, not just identical start times.',
        tradeoff: 'Without a transaction or unique constraint, two simultaneous requests could still race.',
      },
    ],
    challenges: [
      {
        title: 'Booking inside real opening hours',
        problem: 'Customers could request slots on closed days or past closing time.',
        solution: 'The API converts the requested time and the service duration to minutes, checks them against that weekday’s schedule (closed days rejected), then runs the overlap query.',
      },
      {
        title: 'Money on cancellation',
        problem: 'Cancelling a paid booking must not leave the payment captured.',
        solution: 'The refund is issued through Stripe first. Only when it succeeds is the booking marked refunded and cancelled; otherwise the cancel returns an error.',
      },
      {
        title: 'Chat on unreliable mobile connections',
        problem: 'Sockets on phones drop all the time.',
        solution: 'Messages are written to MongoDB before they are broadcast to the room, and opening a conversation loads history from the API. A dropped socket means a late message, not a lost one.',
      },
    ],
    screens: [
      { src: '/media/pl-dashboard1.webp', caption: 'Discover providers' },
      { src: '/media/pl-business.webp', caption: 'Business profile' },
      { src: '/media/pl-booking.webp', caption: 'Slot picker and checkout' },
      { src: '/media/pl-chat.webp', caption: 'Customer chat' },
      { src: '/media/pl-dashboard3.webp', caption: 'Manager overview' },
      { src: '/media/pl-schedule.webp', caption: 'Operating hours editor' },
    ],
    next: [
      'Confirm payment server-side with a Stripe webhook instead of trusting the payment status the client reports.',
      'Replace the in-process event bus with a durable queue so notifications survive restarts.',
      'Close the double-booking race with a transaction or a unique slot constraint.',
      'Move uploads from local disk to object storage.',
    ],
    seo: 'Case study: Planora, a React Native and Node.js booking marketplace with role-based navigation, Stripe payments and refunds, Socket.IO chat and an event bus for notifications.',
  },
  {
    slug: 'homeledger',
    index: '04',
    name: 'Homeledger',
    kind: 'Mobile · Offline-first',
    year: '2026',
    summary:
      'An offline-first Flutter app for homeschooling parents to log learning hours, track them against state requirements and export portfolio PDFs — no accounts, no cloud sync, no analytics.',
    hook: 'Children’s records stay on the device. One policy function decides what is paid, and 260+ tests hold it to that.',
    role: 'Solo — product, Flutter app',
    platform: 'Android',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'ML Kit Document Scanner', 'pdf', 'RevenueCat'],
    links: { source: 'https://github.com/ahsanrind01/Homeledger' },
    facts: [
      { value: '260+', label: 'unit, widget and policy tests' },
      { value: '0', label: 'accounts or cloud servers' },
      { value: '7-day', label: 'offline grace period' },
    ],
    highlights: [
      'All data lives in SQLite on the phone; backup is an explicit zip export.',
      'A single pure function, canUse(feature, entitlement, now), gates every paid feature.',
      'If a subscription lapses, nothing is deleted or hidden.',
    ],
    problem: [
      'Homeschooling parents in the US are often asked by their school district to show learning records. Those records are sensitive — children’s names, hours and scanned work.',
      'Homeledger keeps all of it on the device and still produces a portfolio PDF a district can read.',
    ],
    built: [
      'Daily time logging per child and subject, with progress and pace calculated against configurable state rule profiles.',
      'Work-sample capture with the ML Kit document scanner, stored locally.',
      'On-device PDF portfolio export.',
      'Manual zip backup and restore with a manifest.',
      'Subscription gating through one policy layer, with a seven-day offline grace period and a debug-only screen to simulate every plan state.',
      'Release hardening: no automatic cloud backup, 48dp touch targets and layouts checked at 200% text scale.',
    ],
    architecture: { kind: 'homeledger' },
    decisions: [
      {
        title: 'Offline-first on SQLite',
        why: 'The data is about children and should not leave the phone. The app also has to work wherever the parent is.',
        tradeoff: 'No sync between devices — moving data means an explicit backup file.',
      },
      {
        title: 'One feature-policy function',
        why: 'Screens never look at subscription state. They ask canUse(feature, entitlement, now), which is pure and trivially testable. Pricing changes in one place.',
        tradeoff: 'Every gated screen must route through it — enforced by tests rather than convention.',
      },
      {
        title: 'Never hold data hostage',
        why: 'When a plan lapses, logs, children and samples stay visible, editable and exportable. Only creating new paid things is locked.',
        tradeoff: 'Less pressure to renew. That was the point.',
      },
    ],
    challenges: [
      {
        title: 'Different rules in every state',
        problem: 'Required hours and subjects vary by state, and families add their own.',
        solution: 'Requirements are data — rule profiles plus custom rules — resolved by a rule resolver that feeds the progress calculator.',
      },
      {
        title: 'Entitlements without a network',
        problem: 'A paying parent offline for a week should not lose features.',
        solution: 'Entitlement state stores when it was last verified; isPaid allows a seven-day grace period past expiry.',
      },
      {
        title: 'Records must never bleed between children',
        problem: 'Switching child is a single tap, and every query depends on it.',
        solution: 'Repository queries are scoped by child id, and switching is covered by tests.',
      },
    ],
    next: ['Encrypt backup archives.', 'Ship an iOS build from the same codebase.'],
    seo: 'Case study: Homeledger, an offline-first Flutter app with Drift, a single feature-policy function, on-device PDF export and 260+ tests.',
  },
];

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
