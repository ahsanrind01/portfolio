import type { ReactNode } from 'react';

/** Minimal device frame — just enough to read as a phone, without fake hardware detail. */
export default function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19.4] overflow-hidden rounded-[2.1rem] bg-black p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-[1.75rem] bg-black">{children}</div>
    </div>
  );
}
