import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: 'ATS-Friendly Resume Format (2026 Engineering Checklist)',
  description:
    'The exact ATS-friendly resume format for software engineers: single-column layout, standard headings, clickable URLs, 400–800 word length, and zero parsing traps.',
  alternates: { canonical: '/ats-friendly-resume-format' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="Resume Formatting"
      title="The Complete ATS-Friendly Resume Format Guide"
      updated="December 2026"
      answer="An ATS-friendly resume uses a single-column layout, standard uppercase section headings (Summary, Education, Experience, Projects, Technical Skills), plain bullet characters (- or •), real clickable URLs, and a concise 1-page length (400–800 words) exported as a text-based PDF."
    >
      <h2>Why Visual Resume Templates Break ATS Parsers</h2>
      <p>
        Design-heavy templates from Canva, Figma, or multi-column Word layouts often look impressive to the human eye
        while completely scrambling the text stream an Applicant Tracking System reads. PDF parsers extract text items
        by coordinate order. When a resume puts Skills in a narrow left sidebar and Experience in a wide right column,
        naive parsers frequently merge lines horizontally across columns—turning your job title and a random skill into
        one unreadable sentence.
      </p>
      <p>
        Even worse, exporting a resume from an image editor or flattening fonts into outlines turns the entire document
        into a picture. When an ATS encounters a scanned or image-only PDF, it extracts zero characters and rejects the
        application before a human ever sees it.
      </p>

      <h2>The 7 Rules of an ATS-Safe Engineering Resume</h2>
      <ul>
        <li>
          <strong>Single-Column Hierarchy Only:</strong> Keep everything in one vertical flow from top to bottom. Classic
          LaTeX templates like Jake&apos;s Resume achieve high information density without sidebars or text boxes.
        </li>
        <li>
          <strong>Standard Section Headings:</strong> Use unambiguous titles—<code>SUMMARY</code>,{' '}
          <code>EDUCATION</code>, <code>EXPERIENCE</code>, <code>PROJECTS</code>, <code>TECHNICAL SKILLS</code>, and{' '}
          <code>ACHIEVEMENTS</code>. Creative headings like &quot;My Journey&quot; or &quot;Toolkit&quot; cause
          rule-based parsers to misclassify your bullets.
        </li>
        <li>
          <strong>Plain Text Contact Header:</strong> Place your name, phone number with country code, plain-text email,
          LinkedIn URL, GitHub URL, and personal portfolio URL in the main document body—not inside a PDF header/footer
          element or SVG icon bar.
        </li>
        <li>
          <strong>Real Clickable URLs on Projects:</strong> Do not just write &quot;Live Demo | GitHub&quot; as plain
          unlinked text. Attach actual <code>https://</code> hyperlinks or spell out clean URLs so both human reviewers
          and automated link extractors can verify your work.
        </li>
        <li>
          <strong>Standard Bullets &amp; Clean Glyphs:</strong> Use standard hyphens (<code>-</code>) or round bullets (
          <code>•</code>). Avoid decorative Unicode icons (<code>☎</code>, <code>✉</code>, <code>★</code>,{' '}
          <code>▪</code>) that map to garbled characters in legacy parsers.
        </li>
        <li>
          <strong>Optimal Length (400–800 Words / 1 Page):</strong> Under 250 words signals insufficient depth; over
          1,000 words or 3+ pages dilutes your strongest achievements for early-career roles.
        </li>
        <li>
          <strong>Zero Hidden or Microscopic Text:</strong> Never embed invisible keywords at 1pt font size or off-canvas
          coordinates. Modern evaluators explicitly scan for font sizes below 3.5pt and out-of-bounds coordinates and
          flag them as manipulation.
        </li>
      </ul>

      <h2>How to Verify Your PDF Before Applying</h2>
      <p>
        A quick sanity check is to open your PDF, press <code>Ctrl+A</code> then <code>Ctrl+C</code>, and paste into a
        plain text editor—or upload it directly to our <Link href="/">ATS Score Checker</Link> and expand{' '}
        <em>ATS parse diagnostics &amp; raw text</em>. Every heading, company name, date, and bullet should appear in
        clean chronological order with zero duplicate or truncated lines.
      </p>
      <p>
        If your current resume fails formatting checks, you can automatically reformat it into a clean, single-column
        PDF using our <Link href="/jakes-resume-converter-guide">Jake&apos;s Resume Converter Guide</Link>.
      </p>
    </GuideShell>
  );
}
