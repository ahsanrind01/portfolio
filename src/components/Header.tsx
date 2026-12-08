import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Close, Menu } from './Icons';

const NAV = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Skills', to: '/#skills' },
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
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent bg-bg/0'
      }`}
    >
      <div className="page flex h-[var(--header-h)] items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Ehsan Ul Haq — home">
          <span aria-hidden className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-[15px] font-bold">
            E<span className="absolute bottom-[7px] right-[6px] h-[5px] w-[5px] rounded-[1px] bg-accent" />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.01em]">Ehsan Ul Haq</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="rounded-lg px-3 py-1.5 text-[14px] text-muted transition-colors hover:bg-surface hover:text-fg">
              {item.label}
            </Link>
          ))}
          <Link
            to="/resume"
            className="ml-2 inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3.5 text-[14px] font-medium transition-colors hover:border-dim"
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
        className="border-t border-line bg-bg sm:hidden"
      >
        <ul className="page flex flex-col py-3">
          {[...NAV, { label: 'Résumé', to: '/resume' }].map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="flex items-center justify-between border-b border-line/70 py-4 text-[22px] font-semibold tracking-[-0.02em]">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
