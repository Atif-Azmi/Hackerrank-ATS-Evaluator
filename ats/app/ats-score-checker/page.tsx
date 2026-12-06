import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: 'Free ATS Score Checker — HackerRank Hiring Rubric Evaluator',
  description:
    "Use ATS Lab's free ATS Score Checker to evaluate your software engineering resume on HackerRank's 130-point hiring rubric, GitHub PR signals, and ATS parse diagnostics.",
  alternates: { canonical: '/ats-score-checker' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="ATS Score Checker"
      title="Free ATS Score Checker Powered by HackerRank’s Hiring Rubric"
      updated="December 2026"
      answer="ATS Lab is a free, zero-signup ATS Score Checker that evaluates software engineering resumes in two layers: a deterministic 0–100 ATS parse check and HackerRank's open-source 0–130 hiring rubric enriched with live GitHub merged pull-request data."
    >
      <h2>Why Most Free ATS Score Checkers Mislead Engineers</h2>
      <p>
        Traditional online ATS checkers grade resumes almost exclusively on keyword density. If you paste a list of 30
        frameworks into a Skills section, legacy tools often award 90+ out of 100—even if your projects are classroom
        todo apps, your links are broken, or your experience bullets lack measurable engineering outcomes. That creates a
        false sense of security when applying to competitive software engineering internships and new-grad roles.
      </p>
      <p>
        ATS Lab was built to solve that gap. Instead of relying on opaque keyword counters, it combines a strict
        document-parsing check with the exact evaluation criteria published in HackerRank&apos;s open-source{' '}
        <code>interviewstreet/hiring-agent</code> repository. Every score comes with category-level evidence, explicit
        caps, and actionable rewrite examples so you know precisely why a point was earned or deducted.
      </p>

      <h2>What ATS Lab Checks in Under 5 Seconds</h2>
      <p>
        When you upload a PDF, DOCX, or TXT file (up to 4 MB), the parser processes your file strictly in memory and
        never stores your resume on disk. Within milliseconds, the deterministic layer reconstructs your document lines
        using PDF text coordinates and extracts embedded hyperlink annotations—meaning clickable LinkedIn, GitHub,
        portfolio, and project demo links are preserved accurately.
      </p>
      <p>
        In parallel, if a GitHub profile is detected, ATS Lab queries the public GitHub API for your repositories and
        specifically counts <strong>merged pull requests to other people&apos;s repositories</strong>. Why? Because in
        HackerRank&apos;s intern evaluation rubric, personal repositories alone are capped at 10 out of 35 points under
        Open Source. Real community contributions—merged PRs in external codebases or Google Summer of Code
        participation—are what unlock higher tiers.
      </p>

      <h2>Two Complementary Scores: Parse Health vs. Hiring Rubric</h2>
      <p>
        ATS Lab separates formatting hygiene from engineering merit so you can debug both independently:
      </p>
      <ul>
        <li>
          <strong>HackerRank Rubric Score (0–130):</strong> The primary evaluation across Open Source (35), Self
          Projects (30), Production Experience (25), Technical Skills (10), and AI Fluency (10), plus up to +20 bonus
          points and strict deductions for tutorial-only projects or missing project URLs.
        </li>
        <li>
          <strong>ATS Parse Diagnostics (0–100):</strong> A deterministic hygiene audit across 8 weighted sections that
          catches missing contact fields, unverified skills, passive bullet phrasing, duplicate lines, truncated
          sentences, multi-column fragmentation, and hidden/microscopic text manipulation.
        </li>
      </ul>

      <h2>How to Use the ATS Score Checker Effectively</h2>
      <p>
        Start by uploading the exact PDF you send to recruiters—not a plain-text copy. Inspect the{' '}
        <em>ATS parse diagnostics &amp; raw text</em> panel to verify that your headings, dates, and bullets appear in the
        correct reading order. If a two-column layout scrambles your sections in the raw preview, switch to a clean
        single-column format before optimizing keywords.
      </p>
      <p>
        Next, review the HackerRank Rubric breakdown. Look closely at the evidence string under each of the five
        categories. If your <strong>Self Projects</strong> score is low despite building complex systems, check whether
        you included clickable GitHub repository URLs and live deployment links—projects without verifiable URLs lose
        30–50% of their potential points. If your <strong>AI Fluency</strong> score is 0 or 1–3, ensure your bullets
        explain concrete technical decisions (model choice, RAG retrieval strategy, evaluation metrics, or latency
        reductions) rather than simply listing &quot;OpenAI&quot; or &quot;LangChain&quot; in Skills.
      </p>

      <h2>Instant Conversion to Jake&apos;s Resume PDF</h2>
      <p>
        Once you see which bullets lack action verbs or clean structure, you can click{' '}
        <strong>Convert to Jake&apos;s template</strong> directly inside the results view. The converter restructures
        your existing resume facts—never inventing employers, dates, or fake metrics—into the classic single-column
        Jake&apos;s Resume layout and exports a crisp, vector-text PDF with clickable hyperlinks. Read the full{' '}
        <Link href="/jakes-resume-converter-guide">Jake&apos;s Resume Converter Guide</Link> or return to the{' '}
        <Link href="/">ATS Score Checker</Link> to test your PDF now.
      </p>
    </GuideShell>
  );
}
