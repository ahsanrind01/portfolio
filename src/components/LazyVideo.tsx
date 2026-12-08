import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';
import { Pause, Play } from './Icons';

interface Props {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Render the poster as a high-priority image (use for above-the-fold media). */
  priority?: boolean;
}

/**
 * Muted, looping product capture that only loads and plays while on screen.
 * With reduced motion it shows the poster and waits for an explicit play.
 */
export default function LazyVideo({ src, poster, label, className = '', priority = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Start observing only once the page has loaded and gone idle, so video
  // decoding never competes with first paint and interactivity.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | undefined;
    let idleId: number | undefined;
    const start = () => {
      io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= 0.5), { threshold: [0, 0.5, 1] });
      io.observe(el);
    };
    const schedule = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
      idleId = ric(start, { timeout: 2500 } as IdleRequestOptions);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idleId !== undefined) (window.cancelIdleCallback ?? window.clearTimeout)(idleId);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const shouldPlay = inView && !userPaused && !reduced;
    if (shouldPlay) {
      if (!el.src) el.src = src;
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }, [inView, userPaused, reduced, src]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      if (!el.src) el.src = src;
      setUserPaused(false);
      el.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      el.pause();
    }
  };

  return (
    <div className={`relative ${className}`}>
      {priority && (
        <img src={poster} alt="" aria-hidden fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="relative h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-opacity hover:bg-black/75"
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </div>
  );
}
