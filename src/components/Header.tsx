import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Close, Menu } from './Icons';

const NAV = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

export default function Header() {
  const location = useLocation();
  // The menu belongs to the location it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === location.key;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => {
    const value = typeof next === 'function' ? next(open) : next;
    setOpenAt(value ? location.key : null);
  };
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenAt(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent bg-paper/0'
      }`}
    >
      <div className="page flex h-[var(--header-h)] items-center justify-between">
        <Link to="/" className="group flex items-baseline gap-3" aria-label="Ehsan Ul Haq — home">
          <span className="text-[15px] font-semibold tracking-[-0.01em]">Ehsan Ul Haq</span>
          <span className="hidden font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint md:inline">
            Software Engineer
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 sm:flex">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="text-[14.5px] text-soft transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link
            to="/resume"
            className="inline-flex h-9 items-center rounded-full border border-ink/20 px-4 text-[14px] font-medium transition-colors hover:border-ink"
          >
            Résumé
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-paper sm:hidden"
      >
        <ul className="page flex flex-col py-3">
          {[...NAV, { label: 'Résumé', to: '/resume' }].map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="flex items-center justify-between border-b border-line/70 py-4 font-serif text-[28px] leading-none">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
