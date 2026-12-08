import type { ProjectSlug } from '../data/projects';
import LazyVideo from './LazyVideo';
import Phone from './Phone';
import EvalCard from './EvalCard';
import PolicyCard from './PolicyCard';

/** Each project gets the visual that best shows what it is — not a uniform thumbnail. */
export default function ProjectMedia({
  slug,
  priority = false,
  compact = false,
}: {
  slug: ProjectSlug;
  priority?: boolean;
  compact?: boolean;
}) {
  const panel = `grid-bg relative flex min-w-0 w-full items-center justify-center overflow-hidden ${
    compact ? 'h-[300px] sm:h-[340px] px-5' : 'min-h-[340px] rounded-2xl border border-line px-4 py-10 sm:min-h-[460px] sm:px-10'
  }`;

  if (slug === 'nexustrade') {
    return (
      <div className={panel}>
        <div className={`flex items-end gap-5 sm:gap-8 ${compact ? 'translate-y-14' : ''}`}>
          <Phone className={compact ? 'w-[150px] sm:w-[170px]' : 'w-[150px] sm:w-[210px]'}>
            <LazyVideo src="/media/nexustrade.mp4" poster="/media/nexustrade-poster.webp" label="NexusTrade app screen recording" className="h-full" priority={priority} />
          </Phone>
          <Phone className={`hidden translate-y-6 sm:block ${compact ? 'w-[150px]' : 'w-[170px]'}`}>
            <img
              src="/media/nx-trade.webp"
              alt="NexusTrade order entry screen with a BTC/USDT limit order form"
              width={560}
              height={1211}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </Phone>
        </div>
      </div>
    );
  }

  if (slug === 'planora') {
    return (
      <div className={panel}>
        <div className={`w-full overflow-hidden rounded-xl ring-1 ring-white/10 ${compact ? 'max-w-[400px] translate-y-6' : 'max-w-[560px]'}`}>
          <LazyVideo
            src="/media/planora.mp4"
            poster="/media/planora-poster.webp"
            label="Planora customer and manager app walkthrough"
            className="aspect-[1300/1080]"
            priority={priority}
          />
        </div>
      </div>
    );
  }

  const fade = compact && (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
  );
  const top = compact ? '!items-start pt-8' : '';

  if (slug === 'prospera') {
    return (
      <div className={panel}>
        <div className={`w-full overflow-hidden rounded-xl ring-1 ring-white/10 ${compact ? 'max-w-[560px]' : 'max-w-[960px]'}`}>
          <LazyVideo
            src="/media/prospera.mp4"
            poster="/media/prospera-poster.webp"
            label="Prospera operator console: a lead-research run with the live agent activity feed"
            className="aspect-[1280/696]"
            priority={priority}
          />
        </div>
      </div>
    );
  }

  if (slug === 'cortex') {
    return (
      <div className={`${panel} ${top}`}>
        <EvalCard compact={compact} />
        {fade}
      </div>
    );
  }

  return (
    <div className={`${panel} ${top}`}>
      <PolicyCard compact={compact} />
      {fade}
    </div>
  );
}
