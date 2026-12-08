/**
 * Builds public/Ehsan-Ul-Haq-Resume.docx from src/data/resume.ts — the same data
 * the /resume page renders — so the Word file and the PDF never drift apart.
 *
 *   npm run resume:docx        (Node 22.18+ — it imports the .ts data files directly)
 *
 * ATS rules: one column; no tables, text boxes, images, headers or footers; real
 * Word heading styles for section names; bullets through Word numbering; dates
 * right-aligned with a tab stop, not a table.
 *
 * The PDF is printed from the /resume page (Chrome, "Save as PDF", US Letter,
 * margins "Default", headers and footers off) to public/Ehsan-Ul-Haq-Resume.pdf.
 * After any edit, check both files are still one page.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, Tab, TabStopType,
  AlignmentType, LevelFormat, BorderStyle, HeadingLevel,
} from 'docx';
import { resume as r } from '../src/data/resume.ts';
import { profile as p } from '../src/data/profile.ts';

const outPath = fileURLToPath(new URL('../public/Ehsan-Ul-Haq-Resume.docx', import.meta.url));

const FONT = 'Arial';
const BODY = 21;               // half-points: 10.5 pt
const SMALL = 19;              // 9.5 pt
const PAGE_W = 12240, MARGIN_X = 864, MARGIN_Y = 720;  // US Letter, 0.6in / 0.5in
const TEXT_W = PAGE_W - 2 * MARGIN_X;
const LINE = 262;              // line spacing in 240ths (~1.09 of Word "single")

const run = (text, o = {}) => new TextRun({ text, font: FONT, size: BODY, ...o });
// Links keep plain black text so the Word file matches the PDF; the URL text itself is what an ATS reads.
const link = (text, href, o = {}) => new ExternalHyperlink({ link: href, children: [run(text, { color: '000000', ...o })] });
const rightTab = [{ type: TabStopType.RIGHT, position: TEXT_W }];
const para = (children, o = {}) => new Paragraph({ children, spacing: { before: 0, after: 0, line: LINE }, ...o });

const heading = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [run(text.toUpperCase(), { bold: true, characterSpacing: 12 })],
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '262626', space: 1 } },
  spacing: { before: 150, after: 50, line: LINE },
  keepNext: true,
});
const bullet = (text) => para([run(text)], { numbering: { reference: 'bullets', level: 0 } });
const row = (left, right, before = 70) =>
  para([...left, new TextRun({ children: [new Tab()], font: FONT, size: BODY }), ...right], { tabStops: rightTab, spacing: { before, after: 15, line: LINE }, keepNext: true });

const sep = () => run(' | ', { size: SMALL });
const contact1 = [run(p.location, { size: SMALL }), sep(), link(p.phone.display, p.phone.href, { size: SMALL }), sep(),
  link(p.email, `mailto:${p.email}`, { size: SMALL })];
const site = p.siteUrl.replace('https://', '');
const contact2 = [link(p.linkedin.display, p.linkedin.href, { size: SMALL }), sep(),
  link(p.github.display, p.github.href, { size: SMALL }), sep(), link(site, p.siteUrl, { size: SMALL })];

const entry = (e) => [
  row([run(e.title, { bold: true }), run(`, ${e.org}`)], [run(e.dates)]),
  ...e.bullets.map(bullet),
];

const children = [
  para([run(p.name, { bold: true, size: 40 })], { spacing: { after: 20 } }),
  para([run(r.headline, { size: 22 })], { spacing: { after: 40 } }),
  para(contact1),
  para(contact2),
  heading('Education'), ...r.education.flatMap(entry),
  heading('Experience'), ...r.experience.flatMap(entry),
  heading('Projects'),
  ...r.projects.flatMap((pr, i) => [
    row([run(pr.name, { bold: true }), run(' | '), run(pr.tech.join(', '), { italics: true })],
        [link(pr.link.display, pr.link.href, { size: SMALL })], i === 0 ? 70 : 55),
    ...pr.bullets.map(bullet),
  ]),
  heading('Technical Skills'),
  ...r.skills.map((s, i) => para([run(`${s.label}: `, { bold: true }), run(s.items.join(', '))], { spacing: { before: i === 0 ? 30 : 0, after: 0, line: LINE } })),
];

const doc = new Document({
  creator: p.name,
  lastModifiedBy: p.name,
  title: `${p.name} Resume`,
  description: `Résumé of ${p.name}, ${r.headline}`,
  styles: {
    default: { document: { run: { font: FONT, size: BODY } } },
    paragraphStyles: [{
      id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
      run: { font: FONT, size: BODY, bold: true, color: '000000' },
      paragraph: { spacing: { before: 150, after: 50 }, keepNext: true, outlineLevel: 0 },
    }],
  },
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 300, hanging: 220 } }, run: { font: FONT } } }],
    }],
  },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 15840 }, margin: { top: MARGIN_Y, bottom: MARGIN_Y, left: MARGIN_X, right: MARGIN_X, header: 0, footer: 0 } } },
    children,
  }],
});

const buf = await Packer.toBuffer(doc);
writeFileSync(outPath, buf);
console.log(`wrote ${outPath} (${buf.length} bytes)`);
