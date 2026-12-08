import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { projects } from '../data/projects';
import { capabilities, education, experience, profile, tooling } from '../data/profile';
import { useMeta } from '../lib/hooks';
import ProjectMedia from '../components/ProjectMedia';
import { ArrowRight, ArrowUpRight, Check, Copy, GitHub } from '../components/Icons';

function SectionHead({ id, label, title, aside }: { id: string; label: string; title: string; aside?: string }) {
  return (
    <div className="mb-12 grid gap-6 sm:mb-16 md:grid-cols-12">
      <p className="label md:col-span-3 md:pt-3">{label}</p>
      <div className="md:col-span-9">
        <h2 id={id} tabIndex={-1} className="h-section reveal outline-none">{title}</h2>
        {aside && <p className="reveal mt-5 max-w-[56ch] text-[17px] text-soft" style={{ '--d': '80ms' } as CSSProperties}>{aside}</p>}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="page pb-20 pt-8 sm:pb-24 sm:pt-20">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="label text-soft">{profile.name} — {profile.role}</p>
        <p className="flex items-center gap-2 font-mono text-[12px] text-soft">
          <span className="status-dot" aria-hidden /> {profile.location}
        </p>
      </div>

      <h1 id="hero-title" className="display mt-6 max-w-[21ch] sm:mt-8 text-[clamp(2.15rem,5.6vw,5.4rem)]">
        I build backends that stay correct when everything happens at once<span className="text-accent">—</span>and the apps that sit on top of them.
      </h1>

      <div className="mt-7 grid gap-8 sm:mt-10 sm:gap-10 md:grid-cols-12">
        <p className="max-w-[54ch] text-[16.5px] leading-relaxed text-soft sm:text-[18px] md:col-span-7">
          I’m a software engineering student at COMSATS University Islamabad and a former MERN stack intern. My projects are
          systems where consistency matters: a Kafka-based exchange, a hybrid-search RAG engine, a two-sided booking
          marketplace and an offline-first Flutter app — each built end to end, from data model to mobile client.
        </p>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 text-[14.5px] md:col-span-5">
          <div>
            <dt className="label">Focus</dt>
            <dd className="mt-1">Node.js, TypeScript, React Native</dd>
          </div>
          <div>
            <dt className="label">Also</dt>
            <dd className="mt-1">PostgreSQL, Kafka, Redis, RAG</dd>
          </div>
          <div>
            <dt className="label">Studying</dt>
            <dd className="mt-1">BS Software Eng., ’28</dd>
          </div>
          <div>
            <dt className="label">Available for</dt>
            <dd className="mt-1">Full-stack roles, freelance</dd>
          </div>
        </dl>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <Link to="/#work" className="btn-solid">
          See selected work <ArrowRight size={16} />
        </Link>
        <a href={`mailto:${profile.email}`} className="btn-ghost">Email me</a>
        <span className="mx-2 hidden h-5 w-px bg-line sm:block" aria-hidden />
        <a href={profile.github.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 text-[15px] text-soft hover:text-ink">
          <GitHub /> GitHub
        </a>
        <a href={profile.linkedin.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 text-[15px] text-soft hover:text-ink">
          LinkedIn <ArrowUpRight size={14} />
        </a>
        <Link to="/resume" className="px-2 text-[15px] text-soft hover:text-ink">Résumé</Link>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section aria-labelledby="work" className="page scroll-mt-20 border-t border-line py-20 sm:py-28">
      <SectionHead
        id="work"
        label="Selected work · 01–04"
        title="Four systems, built from the data model up."
        aside="Each one started from a constraint — money that can’t be double-spent, answers that must be checkable, bookings that can’t overlap, records that can’t leave the phone. The case studies explain the decisions and what I’d change."
      />

      <ol className="space-y-24 sm:space-y-32">
        {projects.map((p, i) => (
          <li key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className={`reveal min-w-0 lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <ProjectMedia slug={p.slug} />
            </div>

            <article className={`reveal min-w-0 lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`} style={{ '--d': '80ms' } as CSSProperties}>
              <p className="label flex gap-3">
                <span className="text-accent">{p.index}</span>
                <span>{p.kind}</span>
              </p>
              <h3 className="mt-4 font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-none tracking-[-0.01em]">
                <Link to={`/work/${p.slug}`} className="hover:text-accent">{p.name}</Link>
              </h3>
              <p className="mt-4 text-[17px] leading-relaxed text-soft">{p.summary}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15.5px] leading-snug">
                    <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-mono text-[12px] leading-relaxed text-faint">{p.stack.slice(0, 7).join(' · ')}</p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to={`/work/${p.slug}`} className="btn-solid">
                  Read case study <ArrowRight size={16} />
                </Link>
                <a href={p.links.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] text-soft hover:text-ink">
                  <GitHub /> Source
                </a>
                {p.links.demo && (
                  <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[15px] text-soft hover:text-ink">
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
        <p className="text-soft">Coursework, labs and smaller experiments live on GitHub.</p>
        <a href={profile.github.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
          {profile.github.display} <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section aria-labelledby="experience" className="bg-sunk">
      <div className="page py-20 sm:py-28">
        <SectionHead id="experience" label="Experience & education" title="Where I’ve worked and studied." />

        <div className="space-y-0">
          {experience.map((e) => (
            <article key={e.org} className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="font-mono text-[13px] text-soft">{e.period}</p>
                <p className="label mt-1">{e.place}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-[22px] font-medium tracking-[-0.01em]">
                  {e.role} <span className="text-faint">· {e.org}</span>
                </h3>
                <p className="mt-3 max-w-[62ch] text-soft">{e.summary}</p>
                <ul className="mt-5 max-w-[66ch] space-y-2.5">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed">
                      <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                  {e.stack.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
              </div>
            </article>
          ))}

          <article className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="font-mono text-[13px] text-soft">{education.period}</p>
              <p className="label mt-1">Islamabad</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-[22px] font-medium tracking-[-0.01em]">
                {education.degree} <span className="text-faint">· {education.school}</span>
              </h3>
              <p className="mt-3 text-soft">Relevant coursework: {education.coursework.join(', ')}.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section aria-labelledby="skills" className="page py-20 sm:py-28">
      <SectionHead
        id="skills"
        label="Capabilities"
        title="What I can be trusted with — and where to check."
        aside="Grouped by the problems they solve. Every group links to the project where it’s used, so you can read the code rather than take a list on faith."
      />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {capabilities.map((c, i) => (
          <div key={c.title} className="reveal flex flex-col bg-paper p-6 sm:p-8" style={{ '--d': `${i * 60}ms` } as CSSProperties}>
            <h3 className="text-[19px] font-medium tracking-[-0.01em]">{c.title}</h3>
            <p className="mt-2 text-[15px] text-soft">{c.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
            <p className="mt-auto pt-6 text-[14px] text-faint">
              In:{' '}
              {c.evidence.map((ev, j) => (
                <span key={ev.slug}>
                  {j > 0 && ', '}
                  <Link to={`/work/${ev.slug}`} className="link">{ev.label}</Link>
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[14.5px] text-faint">
        <span className="label mr-3">Tooling</span>
        {tooling.join(' · ')}
      </p>
    </section>
  );
}

function About() {
  const principles = [
    ['Decide the source of truth first.', 'In NexusTrade, Redis is fast but the ledger is right. Knowing which is which made every other decision easier.'],
    ['Assume the event arrives twice.', 'Retries, redeliveries and dropped sockets are normal. Consumers should be safe to run again.'],
    ['Measure before claiming.', 'Cortex has an eval harness because “it seems to answer well” isn’t evidence.'],
  ];
  return (
    <section aria-labelledby="about" className="border-t border-line">
      <div className="page grid gap-12 py-20 sm:py-28 md:grid-cols-12">
        <p className="label md:col-span-3 md:pt-3">About</p>
        <div className="md:col-span-9">
          <h2 id="about" tabIndex={-1} className="outline-none reveal font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.01em]">
            I start with how data moves and where it can fail — the framework comes after.
          </h2>
          <div className="reveal mt-8 max-w-[64ch] space-y-5 text-[17px] leading-relaxed text-soft">
            <p>
              Most of my time goes into backend work: services, queues, databases and the rules that keep them consistent.
              I build the client too — usually React Native — because a system isn’t finished until someone can use it.
            </p>
            <p>
              I’m studying software engineering at COMSATS University Islamabad, graduating in 2028. Outside coursework I build projects that
              force me into the hard parts — a matching engine, a retrieval pipeline, a booking calendar — because reading
              about them only explains so much.
            </p>
          </div>

          <ol className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
            {principles.map(([t, d], i) => (
              <li key={t} className="reveal" style={{ '--d': `${i * 70}ms` } as CSSProperties}>
                <p className="font-mono text-[12px] text-accent">0{i + 1}</p>
                <p className="mt-3 text-[17px] font-medium leading-snug">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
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
    <section aria-labelledby="contact" className="bg-night text-paper">
      <div className="page py-24 sm:py-32">
        <p className="label text-white/50">Contact</p>
        <h2 id="contact" tabIndex={-1} className="outline-none reveal display mt-6 max-w-[14ch] text-[clamp(2.8rem,7vw,6rem)] text-paper">
          Hiring, or building something? Let’s talk.
        </h2>
        <p className="reveal mt-6 max-w-[52ch] text-[17px] text-white/65">{profile.availability}. Email is the fastest way to reach me.</p>

        <div className="reveal mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="break-all text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-none tracking-[-0.02em] text-paper underline decoration-white/25 decoration-1 underline-offset-[10px] transition-colors hover:text-[#f0a37c] hover:decoration-[#f0a37c]"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-white/20 px-4 text-[14px] text-white/80 transition-colors hover:border-white/60 hover:text-white"
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
          </button>
        </div>

        <dl className="mt-16 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: 'LinkedIn', v: profile.linkedin.display.replace('linkedin.com', ''), href: profile.linkedin.href, ext: true },
            { k: 'GitHub', v: '@ahsanrind01', href: profile.github.href, ext: true },
            { k: 'Phone', v: profile.phone.display, href: profile.phone.href, ext: false },
            { k: 'Based in', v: `${profile.location} · ${profile.timezone}` },
          ].map((row) => (
            <div key={row.k}>
              <dt className="label text-white/45">{row.k}</dt>
              <dd className="mt-2 text-[15.5px]">
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1 text-white/85 hover:text-white"
                  >
                    {row.v} {row.ext && <ArrowUpRight size={13} />}
                  </a>
                ) : (
                  <span className="text-white/85">{row.v}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function Home() {
  useMeta(
    'Ehsan Ul Haq — Software Engineer · Backend, Mobile & AI',
    'Software engineer in Islamabad building event-driven backends, React Native apps and RAG systems. Case studies: NexusTrade, Cortex, Planora, Homeledger.',
    '/',
  );
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Capabilities />
      <About />
      <Contact />
    </>
  );
}
