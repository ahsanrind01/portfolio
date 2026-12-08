import { Link } from 'react-router';
import { projects } from '../data/projects';
import { capabilities, education, experience, profile } from '../data/profile';
import { useMeta } from '../lib/hooks';
import { ArrowLeft, Download } from '../components/Icons';

export default function Resume() {
  useMeta(
    'Résumé — Ehsan Ul Haq',
    'Résumé of Ehsan Ul Haq, software engineer: MERN internship at Codiora House, BS Software Engineering at COMSATS, projects in distributed systems, RAG and mobile.',
    '/resume',
  );

  return (
    <div className="page print-tight max-w-[860px] py-10 sm:py-16">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2 text-[14.5px] text-muted hover:text-fg">
          <ArrowLeft size={15} /> Back to site
        </Link>
        <button type="button" onClick={() => window.print()} className="btn-primary">
          <Download size={16} /> Save as PDF
        </button>
      </div>

      <article className="rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-900 text-[15px] leading-relaxed sm:p-12 print:border-0 print:p-0">
        <header className="border-b border-neutral-200 pb-6">
          <h1 className="text-[2.3rem] font-semibold leading-none tracking-[-0.03em]">{profile.name}</h1>
          <p className="mt-2 text-[16px] text-neutral-600">{profile.role} — {profile.focus}</p>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-neutral-600">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phone.href}>{profile.phone.display}</a>
            <a href={profile.linkedin.href}>{profile.linkedin.display}</a>
            <a href={profile.github.href}>{profile.github.display}</a>
            <span>{profile.location}</span>
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-neutral-900">Summary</h2>
          <p className="mt-2">
            Software engineering student who builds systems end to end: event-driven Node.js services on Kafka,
            PostgreSQL and Redis; retrieval-augmented AI with hybrid search and evaluation; and React Native and Flutter
            clients. Completed a remote MERN stack internship shipping a full web platform to production.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-neutral-900">Experience</h2>
          {experience.map((e) => (
            <div key={e.org} className="mt-3">
              <div className="flex flex-wrap justify-between gap-x-4">
                <h3 className="font-semibold">{e.role} · {e.org}</h3>
                <p className="font-mono text-[12.5px] text-neutral-600">{e.period} · {e.place}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-neutral-500">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-neutral-900">Projects</h2>
          {projects.map((p) => (
            <div key={p.slug} className="mt-3 break-inside-avoid">
              <div className="flex flex-wrap justify-between gap-x-4">
                <h3 className="font-semibold">{p.name} <span className="font-normal text-neutral-600">— {p.kind}</span></h3>
                <a href={p.links.source} className="font-mono text-[12.5px] text-neutral-600">{p.links.source.replace('https://', '')}</a>
              </div>
              <p className="mt-1">{p.summary}</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-neutral-500">
                {p.built.slice(0, 2).map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-neutral-900">Education</h2>
          <div className="mt-3 flex flex-wrap justify-between gap-x-4">
            <h3 className="font-semibold">{education.degree} · {education.school}</h3>
            <p className="font-mono text-[12.5px] text-neutral-600">{education.period}</p>
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-neutral-900">Skills</h2>
          <dl className="mt-3 space-y-1.5">
            {capabilities.map((c) => (
              <div key={c.title} className="grid gap-x-4 sm:grid-cols-[200px_1fr]">
                <dt className="font-semibold">{c.title}</dt>
                <dd className="text-neutral-600">{c.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
}
