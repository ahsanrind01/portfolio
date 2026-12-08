import { useEffect, useReducer, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';

/*
  A small in-browser model of the NexusTrade matching rules:
  price-time priority, partial fills across price levels, market-order
  remainders cancelled, and no trading against your own resting orders.
  Bots keep the book moving; the visitor can send market orders into it.
*/

type Side = 'buy' | 'sell';
type Owner = number; // 0 = visitor, 1..4 = bot accounts

interface Order { id: number; side: Side; price: number; qty: number; owner: Owner }
interface Trade { id: number; price: number; qty: number; taker: Side; you: boolean }
interface Fill { qty: number; levels: number; avg: number; side: Side; unfilled: number }

interface State {
  bids: Order[]; // best (highest) first, then arrival
  asks: Order[]; // best (lowest) first, then arrival
  trades: Trade[];
  last: number;
  prev: number;
  nextId: number;
  touched: Record<string, number>; // `${side}:${price}` -> flash version
  fill: Fill | null;
}

const QTY = 1000; // quantities are stored in thousandths of a BTC
const START = 64250;
const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

function insert(book: Order[], o: Order, side: Side) {
  const better = side === 'buy' ? (a: number, b: number) => a > b : (a: number, b: number) => a < b;
  const i = book.findIndex((x) => better(o.price, x.price));
  const next = book.slice();
  if (i === -1) next.push(o);
  else next.splice(i, 0, o);
  return next;
}

function initial(): State {
  let bids: Order[] = [];
  let asks: Order[] = [];
  let id = 1;
  for (let lvl = 0; lvl < 12; lvl++) {
    for (let n = 0; n < rand(1, 3); n++) {
      bids = insert(bids, { id: id++, side: 'buy', price: START - 1 - lvl * rand(1, 2), qty: rand(40, 420), owner: rand(1, 4) }, 'buy');
      asks = insert(asks, { id: id++, side: 'sell', price: START + 1 + lvl * rand(1, 2), qty: rand(40, 420), owner: rand(1, 4) }, 'sell');
    }
  }
  return { bids, asks, trades: [], last: START, prev: START, nextId: id, touched: {}, fill: null };
}

/** Market or limit order against the book. Returns the new state. */
function submit(s: State, side: Side, qty: number, owner: Owner, limit?: number): State {
  let bids = s.bids.slice();
  let asks = s.asks.slice();
  const book = side === 'buy' ? asks : bids;
  const trades: Trade[] = [];
  const touched = { ...s.touched };
  let id = s.nextId;
  let remaining = qty;
  let notional = 0;
  const levels = new Set<number>();

  let i = 0;
  while (remaining > 0 && i < book.length) {
    const maker = book[i];
    const crosses = limit === undefined || (side === 'buy' ? maker.price <= limit : maker.price >= limit);
    if (!crosses) break;
    if (maker.owner === owner) { i++; continue; } // self-trade prevention
    const q = Math.min(remaining, maker.qty);
    remaining -= q;
    notional += q * maker.price;
    levels.add(maker.price);
    trades.push({ id: id++, price: maker.price, qty: q, taker: side, you: owner === 0 });
    touched[`${maker.side}:${maker.price}`] = (touched[`${maker.side}:${maker.price}`] ?? 0) + 1;
    if (q === maker.qty) book.splice(i, 1);
    else { book[i] = { ...maker, qty: maker.qty - q }; i++; }
  }

  if (remaining > 0 && limit !== undefined) {
    const o: Order = { id: id++, side, price: limit, qty: remaining, owner };
    if (side === 'buy') bids = insert(bids, o, 'buy');
    else asks = insert(asks, o, 'sell');
    touched[`${side}:${limit}`] = (touched[`${side}:${limit}`] ?? 0) + 1;
  }

  const filled = qty - remaining;
  const last = trades.length ? trades[trades.length - 1].price : s.last;
  return {
    bids,
    asks,
    trades: [...trades.reverse(), ...s.trades].slice(0, 8),
    last,
    prev: trades.length ? s.last : s.prev,
    nextId: id,
    touched,
    fill:
      owner === 0
        ? { qty: filled, levels: levels.size, avg: filled ? notional / filled : 0, side, unfilled: limit === undefined ? remaining : 0 }
        : s.fill,
  };
}

function botStep(s: State): State {
  const bestBid = s.bids[0]?.price ?? s.last - 1;
  const bestAsk = s.asks[0]?.price ?? s.last + 1;
  const side: Side = Math.random() < 0.5 ? 'buy' : 'sell';
  const owner = rand(1, 4);
  let next: State;
  if (Math.random() < 0.64) {
    // Rest a limit order without crossing the spread.
    const price = side === 'buy' ? Math.min(bestAsk - 1, bestBid + rand(-6, 1)) : Math.max(bestBid + 1, bestAsk + rand(-1, 6));
    next = submit(s, side, rand(20, 380), owner, price);
  } else {
    next = submit(s, side, rand(15, 260), owner);
  }
  // Keep the book a readable size: drop the worst-priced orders.
  if (next.bids.length > 40) next = { ...next, bids: next.bids.slice(0, 34) };
  if (next.asks.length > 40) next = { ...next, asks: next.asks.slice(0, 34) };
  return next;
}

type Action = { type: 'tick' } | { type: 'market'; side: Side; qty: number };
function reducer(s: State, a: Action): State {
  if (a.type === 'tick') return botStep(s);
  return submit(s, a.side, a.qty, 0);
}

function levels(book: Order[], n: number) {
  const out: { price: number; qty: number }[] = [];
  for (const o of book) {
    const top = out[out.length - 1];
    if (top && top.price === o.price) top.qty += o.qty;
    else if (out.length < n) out.push({ price: o.price, qty: o.qty });
    else break;
  }
  return out;
}

const fmtPrice = (p: number) => p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtQty = (q: number) => (q / QTY).toFixed(3);

function Row({ price, qty, max, side, flash, extra }: { price: number; qty: number; max: number; side: Side; flash: number; extra: boolean }) {
  return (
    <li
      className={`relative grid grid-cols-2 px-3 py-[3px] tabular-nums ${extra ? 'max-sm:hidden' : ''} ${flash ? (side === 'buy' ? 'flash-bid' : 'flash-ask') : ''}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0 right-0 ${side === 'buy' ? 'bg-bid/10' : 'bg-ask/10'} transition-[width] duration-300`}
        style={{ width: `${Math.min(100, (qty / max) * 100)}%` }}
      />
      <span className={`relative ${side === 'buy' ? 'text-bid' : 'text-ask'}`}>{fmtPrice(price)}</span>
      <span className="relative text-right text-fg/80">{fmtQty(qty)}</span>
    </li>
  );
}

export default function OrderBookDemo() {
  const [s, dispatch] = useReducer(reducer, undefined, initial);
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [size, setSize] = useState(500);

  // Run the bots only while the widget is on screen and the tab is visible.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced) return;
    let visible = false;
    const update = () => setActive(visible && document.visibilityState === 'visible');
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { threshold: 0.2 });
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [reduced]);

  useEffect(() => {
    if (!active || reduced) return;
    const t = window.setInterval(() => dispatch({ type: 'tick' }), 650);
    return () => window.clearInterval(t);
  }, [active, reduced]);

  const n = 7;
  const asks = levels(s.asks, n);
  const bids = levels(s.bids, n);
  const max = Math.max(...asks.map((l) => l.qty), ...bids.map((l) => l.qty), 1);
  const spread = (s.asks[0]?.price ?? 0) - (s.bids[0]?.price ?? 0);
  const up = s.last >= s.prev;

  return (
    <div ref={rootRef} className="card overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className={reduced ? 'h-[7px] w-[7px] rounded-full bg-dim' : 'live-dot'} aria-hidden />
          <span className="font-mono text-[12px] text-muted">BTC / USDT</span>
        </div>
        <span className="font-mono text-[11px] text-dim">matching engine · simulated</span>
      </div>

      <div className="grid font-mono text-[12.5px] sm:grid-cols-[1.25fr_1fr]">
        {/* Book */}
        <div className="border-line py-2 sm:border-r" aria-label="Order book">
          <div className="grid grid-cols-2 px-3 pb-1.5 text-[11px] text-dim">
            <span>Price</span>
            <span className="text-right">Size (BTC)</span>
          </div>
          <ul aria-label="Asks" className="flex flex-col-reverse">
            {asks.map((l, k) => (
              <Row key={`${l.price}-${s.touched[`sell:${l.price}`] ?? 0}`} {...l} extra={k >= 5} max={max} side="sell" flash={s.touched[`sell:${l.price}`] ?? 0} />
            ))}
          </ul>
          <div className="my-1 flex items-baseline justify-between border-y border-line bg-raised/50 px-3 py-2">
            <span className={`text-[16px] font-medium tabular-nums ${up ? 'text-bid' : 'text-ask'}`}>
              {fmtPrice(s.last)} <span aria-hidden>{up ? '↑' : '↓'}</span>
            </span>
            <span className="text-[11px] text-dim">spread {spread.toFixed(2)}</span>
          </div>
          <ul aria-label="Bids">
            {bids.map((l, k) => (
              <Row key={`${l.price}-${s.touched[`buy:${l.price}`] ?? 0}`} {...l} extra={k >= 5} max={max} side="buy" flash={s.touched[`buy:${l.price}`] ?? 0} />
            ))}
          </ul>
        </div>

        {/* Trades + order entry */}
        <div className="flex flex-col border-t border-line sm:border-t-0">
          <div className="flex-1 py-2">
            <div className="grid grid-cols-[1fr_auto] px-3 pb-1.5 text-[11px] text-dim">
              <span>Trades</span>
              <span>Size</span>
            </div>
            <ul aria-label="Recent trades" className="min-h-[96px] sm:min-h-[168px]">
              {s.trades.length === 0 && <li className="px-3 py-1 text-dim">{reduced ? 'Send an order to trade' : 'Waiting for a match…'}</li>}
              {s.trades.slice(0, 7).map((t, k) => (
                <li key={t.id} className={`grid grid-cols-[1fr_auto] px-3 py-[3px] tabular-nums ${k >= 4 ? 'max-sm:hidden' : ''} ${t.you ? 'flash-me' : ''}`}>
                  <span className={t.taker === 'buy' ? 'text-bid' : 'text-ask'}>
                    {fmtPrice(t.price)}
                    {t.you && <span className="ml-2 rounded bg-accent/20 px-1 text-[10px] text-accent">YOU</span>}
                  </span>
                  <span className="text-fg/80">{fmtQty(t.qty)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-dim">
              <label htmlFor="ob-size">Market order</label>
              <select
                id="ob-size"
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="rounded-md border border-line bg-raised px-1.5 py-0.5 text-[11.5px] text-fg"
              >
                {[100, 500, 1500].map((q) => <option key={q} value={q}>{fmtQty(q)} BTC</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => dispatch({ type: 'market', side: 'buy', qty: size })}
                className="h-9 rounded-lg bg-bid/15 text-[13px] font-medium text-bid ring-1 ring-bid/30 transition-colors hover:bg-bid/25"
              >
                Buy
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: 'market', side: 'sell', qty: size })}
                className="h-9 rounded-lg bg-ask/15 text-[13px] font-medium text-ask ring-1 ring-ask/30 transition-colors hover:bg-ask/25"
              >
                Sell
              </button>
            </div>
            <p aria-live="polite" className="mt-2 min-h-[34px] text-[11px] leading-snug text-muted">
              {s.fill
                ? s.fill.qty === 0
                  ? 'No liquidity on that side — order cancelled.'
                  : `Filled ${fmtQty(s.fill.qty)} BTC across ${s.fill.levels} level${s.fill.levels > 1 ? 's' : ''} · avg ${fmtPrice(s.fill.avg)}${s.fill.unfilled ? ` · ${fmtQty(s.fill.unfilled)} cancelled` : ''}`
                : 'Try a large order — it walks the book.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
