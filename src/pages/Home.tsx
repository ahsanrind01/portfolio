import { useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';
import { projects, type Project } from '../data/projects';
import { capabilities, education, experience, profile } from '../data/profile';
import { useMeta } from '../lib/hooks';
import ProjectMedia from '../components/ProjectMedia';
import SystemsDemo from '../components/SystemsDemo';
import { ArrowRight, ArrowUpRight, Check, Copy, GitHub, LinkedIn, Mail } from '../components/Icons';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="page grid items-center gap-12 pb-8 pt-10 sm:pt-16 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-10 lg:pb-16">
      <div className="lg:col-span-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] text-muted">
          Open to full-stack roles · {profile.location}
        </p>

        <h1 id="hero-title" className="mt-7 text-[clamp(2.6rem,6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Backends that stay correct.
          <span className="block text-muted">Apps people actually use.</span>
        </h1>

        <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-muted">
          I’m <span className="text-fg">Ehsan</span>, a software engineer in Islamabad. I build event-driven services in Node.js — and
          the React Native and Flutter apps on top of them.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          <Link to="/#work" className="btn-primary">
            See my work <ArrowRight size={16} />
          </Link>
          <Link to="/resume" className="btn-secondary">Résumé</Link>
          <a href={profile.github.href} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="GitHub">
            <GitHub size={18} />
          </a>
          <a href={profile.linkedin.href} target="_blank" rel="noopener noreferrer" className="btn-icon" aria-label="LinkedIn">
            <LinkedIn size={17} />
          </a>
          <a href={`mailto:${profile.email}`} className="btn-icon" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        <dl className="mt-12 grid max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-[13.5px]">
          <div className="bg-bg px-4 py-3">
            <dt className="text-dim">Recently</dt>
            <dd className="mt-0.5 text-fg">MERN intern · Codiora House</dd>
          </div>
          <div className="bg-bg px-4 py-3">
            <dt className="text-dim">Studying</dt>
            <dd className="mt-0.5 text-fg">BS Software Eng. · COMSATS</dd>
          </div>
        </dl>
      </div>

      <div className="min-w-0 lg:col-span-6">
        <SystemsDemo />
        <p className="mt-3 text-[13px] leading-snug text-dim">
          One simplified path through each project. Pick a tab, or open the case study.
        </p>
      </div>
    </section>
  );
}

function SectionHead({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} tabIndex={-1} className="h2 mt-3 outline-none">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function ProjectCard({ p, className, delay, featured = false }: { p: Project; className: string; delay: number; featured?: boolean }) {
  return (
    <article
      className={`reveal group card relative flex min-w-0 flex-col overflow-hidden transition-colors duration-300 hover:border-dim/70 ${featured ? 'lg:grid lg:grid-cols-12' : ''} ${className}`}
      style={d(delay)}
    >
      <div className={`relative border-b border-line ${featured ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''}`}>
        <ProjectMedia slug={p.slug} compact />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:col-span-5 lg:p-8' : ''}`}>
        <p className="flex items-center gap-2 font-mono text-[12px] text-dim">
          <span className="text-accent">{p.index}</span> {p.kind}
        </p>
        <h3 className={`mt-2 font-semibold tracking-[-0.02em] ${featured ? 'text-[26px]' : 'text-[22px]'}`}>
          <Link to={`/work/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15.5px] leading-snug text-muted">{p.tagline}</p>
        {featured && <p className="mt-4 text-[14.5px] leading-relaxed text-muted/90">{p.summary}</p>}
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Main technologies">
          {p.tags.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-fg transition-colors group-hover:text-accent">
            Case study <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="relative z-10 flex items-center gap-1">
            {p.links.demo && (
              <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="rounded-lg px-2 py-1.5 text-[13px] text-muted hover:bg-raised hover:text-fg">
                Live demo
              </a>
            )}
            <a
              href={p.links.source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.name} source on GitHub`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-fg"
            >
              <GitHub size={17} />
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}

function Work() {
  const spans = ['lg:col-span-12', 'lg:col-span-6', 'lg:col-span-6', 'lg:col-span-6', 'lg:col-span-6'];
  return (
    <section aria-labelledby="work" className="page py-14 sm:py-20">
      <SectionHead id="work" eyebrow="Selected work" title="Five projects, built end to end.">
        <a href={profile.github.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
          More on GitHub <ArrowUpRight size={14} />
        </a>
      </SectionHead>
      <div className="grid gap-5 lg:grid-cols-12">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} className={spans[i]} delay={(i % 2) * 80} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const e = experience[0];
  return (
    <section aria-labelledby="experience" className="page py-14 sm:py-20">
      <SectionHead id="experience" eyebrow="Experience" title="Where I’ve worked and studied." />
      <div className="grid gap-5 lg:grid-cols-12">
        <article className="reveal card p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{e.role}</h3>
            <p className="font-mono text-[12.5px] text-dim">{e.period} · {e.place}</p>
          </div>
          <p className="mt-1 text-accent">{e.org}</p>
          <p className="mt-4 text-muted">{e.summary}</p>
          <ul className="mt-4 space-y-2">
            {e.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-[15px] leading-snug">
                <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-dim" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {e.stack.map((s) => <li key={s} className="tag">{s}</li>)}
          </ul>
        </article>

        <article className="reveal card flex flex-col p-6 sm:p-8 lg:col-span-4" style={d(80)}>
          <p className="eyebrow">Education</p>
          <h3 className="mt-3 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{education.degree}</h3>
          <p className="mt-1 text-muted">{education.school}</p>
          <p className="mt-auto pt-6 font-mono text-[12.5px] text-dim">{education.period}</p>
        </article>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section aria-labelledby="skills" className="page py-14 sm:py-20">
      <SectionHead id="skills" eyebrow="Toolbox" title="What I work with." />
      <div className="grid gap-5 sm:grid-cols-2">
        {capabilities.map((c, i) => (
          <div key={c.title} className="reveal card p-6" style={d((i % 2) * 80)}>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[16px] font-semibold">{c.title}</h3>
              <p className="shrink-0 text-[12.5px] text-dim">
                Used in{' '}
                {c.evidence.map((ev, j) => (
                  <span key={ev.slug}>
                    {j > 0 && ', '}
                    <Link to={`/work/${ev.slug}`} className="text-muted hover:text-accent">{ev.label}</Link>
                  </span>
                ))}
              </p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {c.items.map((s) => <li key={s} className="tag">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Principles() {
  const items = [
    ['Decide the source of truth first', 'Redis is fast; the ledger is right.'],
    ['Assume the event arrives twice', 'Every consumer should be safe to re-run.'],
    ['Measure before claiming', '“Seems to work” isn’t evidence — an eval is.'],
  ];
  return (
    <section aria-labelledby="about" className="page py-14 sm:py-20">
      <SectionHead id="about" eyebrow="How I work" title="Three rules I keep coming back to." />
      <ol className="grid gap-5 md:grid-cols-3">
        {items.map(([t, s], i) => (
          <li key={t} className="reveal card p-6" style={d(i * 70)}>
            <p className="font-mono text-[12px] text-accent">0{i + 1}</p>
            <p className="mt-3 text-[17px] font-semibold leading-snug tracking-[-0.01em]">{t}</p>
            <p className="mt-1.5 text-[15px] text-muted">{s}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section aria-labelledby="contact" className="page pb-24 pt-8 sm:pb-32">
      <div className="reveal card grid-bg relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
        <p className="eyebrow">Contact</p>
        <h2 id="contact" tabIndex={-1} className="mx-auto mt-4 max-w-[18ch] text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.04em] outline-none">
          Hiring, or building something? Let’s talk.
        </h2>
        <p className="mx-auto mt-4 max-w-[44ch] text-muted">Open to full-stack roles, freelance and collaborations. Email is fastest.</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail size={17} /> {profile.email}
          </a>
          <button type="button" onClick={copy} className="btn-secondary">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-muted">
          <a href={profile.linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
            <LinkedIn size={15} /> LinkedIn
          </a>
          <a href={profile.github.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fg">
            <GitHub size={15} /> GitHub
          </a>
          <a href={profile.phone.href} className="hover:text-fg">{profile.phone.display}</a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useMeta(
    'Ehsan Ul Haq — Software Engineer · Backend & Mobile',
    'Software engineer in Islamabad building event-driven Node.js backends and React Native / Flutter apps. Case studies: NexusTrade, Cortex, Planora, Homeledger.',
    '/',
  );
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Skills />
      <Principles />
      <Contact />
    </>
  );
}
