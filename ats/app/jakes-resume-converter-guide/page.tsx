import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: "Jake's Resume Converter Guide — Turn Any Resume into an ATS PDF",
  description:
    "How to convert your PDF, DOCX, or TXT resume into the classic single-column Jake's Resume PDF with clickable links and zero fabricated facts.",
  alternates: { canonical: '/jakes-resume-converter-guide' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="PDF Template Converter"
      title="Jake’s Resume Converter Guide: Clean Single-Column ATS PDF"
      updated="December 2026"
      answer="Jake's Resume is the gold-standard single-column LaTeX template for software engineers. ATS Lab's built-in converter restructures your existing resume facts into a vector Jake's Resume PDF with clickable hyperlinks—without ever inventing employers, dates, or fake metrics."
    >
      <h2>Why &quot;Jake&apos;s Resume&quot; Is the Industry Standard for Tech</h2>
      <p>
        Created by Jake Gutierrez, the classic &quot;Jake&apos;s Resume&quot; template has become the de facto standard
        for computer science internships and software engineering roles. Its strength lies in ruthless clarity: a
        centered serif name header, a single pipe-separated contact bar, crisp full-width section dividers, right-aligned
        dates, and dense, scannable bullet points—all without multi-column sidebars or decorative graphics that confuse
        ATS parsers.
      </p>
      <p>
        Normally, using Jake&apos;s Resume requires editing raw LaTeX in Overleaf, managing spacing overflows, and
        re-exporting every time you tweak a bullet. ATS Lab automates that conversion directly in your browser.
      </p>

      <h2>How ATS Lab&apos;s Jake&apos;s Resume Converter Works</h2>
      <p>
        After you analyze your resume on the <Link href="/">ATS Score Checker</Link>, click{' '}
        <strong>Convert to Jake&apos;s template</strong>. The conversion pipeline runs in two clean steps:
      </p>
      <ol>
        <li>
          <strong>Fact-Preserving Structuring:</strong> An LLM maps your extracted resume text and preserved PDF link
          annotations into strict JSON sections (<code>header</code>, <code>summary</code>, <code>education</code>,{' '}
          <code>experience</code>, <code>projects</code>, <code>skills</code>, <code>achievements</code>). It is
          explicitly constrained to use <em>only</em> facts, employers, dates, technologies, numbers, and URLs already
          present in your resume—never inventing metrics or placeholders.
        </li>
        <li>
          <strong>Client-Side Vector PDF Generation:</strong> Using <code>jsPDF</code> in your browser, ATS Lab renders
          a letter-size PDF with Times typography, small-caps section headers, full-width horizontal rules, bullet
          wrapping, and real clickable <code>doc.link()</code> annotations for your email, LinkedIn, GitHub, portfolio,
          and project URLs.
        </li>
      </ol>

      <h2>Best Practices Before You Download Your Converted PDF</h2>
      <ul>
        <li>
          <strong>Check Your Original Links First:</strong> Because the converter only uses verified URLs extracted from
          your uploaded file, make sure your source resume actually contains your GitHub, LinkedIn, and project links
          before converting.
        </li>
        <li>
          <strong>Keep Bullets Concise (Under 26 Words):</strong> Strong engineering bullets start with a past-tense
          action verb (or present tense for your current role) and highlight concrete technical impact.
        </li>
        <li>
          <strong>Re-Upload to Verify:</strong> After downloading <code>resume-jake-template.pdf</code>, upload it back
          into the <Link href="/">ATS Score Checker</Link> to confirm that every section, bullet, and clickable link
          parses cleanly.
        </li>
      </ul>

      <p>
        Want to understand why single-column formatting matters so much? Read our{' '}
        <Link href="/ats-friendly-resume-format">ATS-Friendly Resume Format Guide</Link> or head straight to the{' '}
        <Link href="/">ATS Score Checker</Link>.
      </p>
    </GuideShell>
  );
}
