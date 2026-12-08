import type { ProjectSlug } from '../data/projects';
import LazyVideo from './LazyVideo';
import Phone from './Phone';
import EvalCard from './EvalCard';
import PolicyCard from './PolicyCard';

/** Each project gets the visual that best shows what it is — not a uniform thumbnail. */
export default function ProjectMedia({ slug, priority = false }: { slug: ProjectSlug; priority?: boolean }) {
  const panel = 'relative flex min-w-0 h-full min-h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl bg-night px-4 py-10 sm:min-h-[440px] sm:px-10';

  if (slug === 'nexustrade') {
    return (
      <div className={panel}>
        <div className="flex items-end gap-5 sm:gap-8">
          <Phone className="w-[150px] sm:w-[210px]">
            <LazyVideo src="/media/nexustrade.mp4" poster="/media/nexustrade-poster.webp" label="NexusTrade app screen recording" className="h-full" priority={priority} />
          </Phone>
          <Phone className="hidden w-[170px] translate-y-6 sm:block">
            <img
              src="/media/nx-trade.webp"
              alt="NexusTrade order entry screen with BTC/USDT limit order form"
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
        <div className="w-full max-w-[560px] overflow-hidden rounded-xl ring-1 ring-white/10">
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

  if (slug === 'cortex') {
    return (
      <div className={panel}>
        <EvalCard />
      </div>
    );
  }

  return (
    <div className={panel}>
      <PolicyCard />
    </div>
  );
}
