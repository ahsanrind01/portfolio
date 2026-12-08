import { Link } from 'react-router';
import { profile } from '../data/profile';
import { resume, type ResumeEntry } from '../data/resume';
import { useMeta } from '../lib/hooks';
import { ArrowLeft, Download } from '../components/Icons';

/*
 * The résumé is deliberately plain: one column, real text, standard headings,
 * contact details in the body, no tables, icons or images. The PDF download is
 * printed from this exact page, so what a recruiter reads here is what an
 * applicant tracking system parses.
 */

// Two fixed lines, so the break never falls in the middle of a link.
const contactLines = [
  [
    { text: profile.location },
    { text: profile.phone.display, href: profile.phone.href },
    { text: profile.email, href: `mailto:${profile.email}` },
  ],
  [
    { text: profile.linkedin.display, href: profile.linkedin.href },
    { text: profile.github.display, href: profile.github.href },
    { text: profile.siteUrl.replace('https://', ''), href: profile.siteUrl },
  ],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[8pt]">
      <h2 className="border-b border-neutral-800 pb-[1.5pt] text-[10.5pt] font-bold uppercase tracking-[0.06em]">{title}</h2>
      {children}
    </section>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <p>{left}</p>
      <p className="whitespace-nowrap">{right}</p>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-[1pt] list-disc pl-[13pt] marker:text-neutral-900">
      {items.map((b) => <li key={b} className="pl-[1pt]">{b}</li>)}
    </ul>
  );
}

function Entry({ e }: { e: ResumeEntry }) {
  return (
    <div className="mt-[4pt]">
      <Row left={<><b>{e.title}</b>, {e.org}</>} right={e.dates} />
      <Bullets items={e.bullets} />
    </div>
  );
}

export default function Resume() {
  useMeta(
    'Résumé — Ehsan Ul Haq',
    'Résumé of Ehsan Ul Haq, software engineer: MERN internship at Codiora House, BS Software Engineering at COMSATS, projects in distributed systems, RAG and mobile. PDF and Word downloads.',
    '/resume',
  );

  return (
    <div className="page print-tight max-w-[900px] py-10 sm:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2 text-[14.5px] text-muted hover:text-fg">
          <ArrowLeft size={15} /> Back to site
        </Link>
        <div className="flex flex-wrap gap-3">
          <a href={resume.files.pdf} download className="btn-primary">
            <Download size={16} /> PDF
          </a>
          <a href={resume.files.docx} download className="btn-secondary">
            <Download size={16} /> Word
          </a>
        </div>
      </div>

      <article className="resume-doc rounded-xl bg-white px-5 py-7 text-[10.5pt] leading-[1.3] text-neutral-900 sm:px-[0.65in] sm:py-[0.6in] print:rounded-none print:p-0">
        <header>
          <h1 className="text-[20pt] font-bold leading-tight">{profile.name}</h1>
          <p className="mt-[2pt] text-[11pt]">{resume.headline}</p>
          {contactLines.map((line, li) => (
            <p key={li} className={`${li === 0 ? 'mt-[3pt]' : ''} text-[9.5pt]`}>
              {line.map((c, i) => (
                <span key={c.text}>
                  {i > 0 && <span aria-hidden="true"> | </span>}
                  {c.href ? <a href={c.href} className="underline-offset-2 hover:underline">{c.text}</a> : c.text}
                </span>
              ))}
            </p>
          ))}
        </header>

        <Section title="Education">
          {resume.education.map((e) => <Entry key={e.org} e={e} />)}
        </Section>

        <Section title="Experience">
          {resume.experience.map((e) => <Entry key={e.org} e={e} />)}
        </Section>

        <Section title="Projects">
          {resume.projects.map((p) => (
            <div key={p.name} className="mt-[3pt] break-inside-avoid">
              <Row
                left={<><b>{p.name}</b> | <i>{p.tech.join(', ')}</i></>}
                right={<a href={p.link.href} className="text-[9.5pt] underline-offset-2 hover:underline">{p.link.display}</a>}
              />
              <Bullets items={p.bullets} />
            </div>
          ))}
        </Section>

        <Section title="Technical Skills">
          <ul className="mt-[2pt]">
            {resume.skills.map((s) => (
              <li key={s.label}><b>{s.label}:</b> {s.items.join(', ')}</li>
            ))}
          </ul>
        </Section>
      </article>
    </div>
  );
}
