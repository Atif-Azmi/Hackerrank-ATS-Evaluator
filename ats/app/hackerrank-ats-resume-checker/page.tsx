import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: 'HackerRank ATS Resume Checker — Open-Source Hiring Rubric Guide',
  description:
    "Test your software engineering resume against HackerRank's open-source hiring-agent rubric. Not affiliated with HackerRank; uses their published 130-point criteria.",
  alternates: { canonical: '/hackerrank-ats-resume-checker' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="HackerRank Rubric"
      title="HackerRank ATS Resume Checker: How the Open-Source Rubric Scores Engineers"
      updated="December 2026"
      answer="ATS Lab's HackerRank ATS Resume Checker evaluates software engineering resumes using HackerRank's open-source hiring-agent rubric (0–130 points) combined with live GitHub merged-PR enrichment. Not affiliated with HackerRank; built on their published MIT-licensed evaluation criteria."
    >
      <h2>What Is HackerRank&apos;s Open-Source Hiring Rubric?</h2>
      <p>
        Every year, HackerRank receives 50,000 to 60,000 software engineering intern applications. To triage that
        volume transparently, HackerRank open-sourced its internal resume-ranking pipeline (
        <code>interviewstreet/hiring-agent</code>). Rather than acting as a proprietary black-box keyword filter, the
        rubric grades candidates on verifiable engineering proof across five categories totaling 110 points, plus up to
        20 bonus points and strict deductions.
      </p>
      <p>
        ATS Lab brings that exact rubric to the browser for free—with zero sign-up and zero file storage—so you can
        inspect your score, category evidence, and concrete fixes before submitting an application.
      </p>

      <h2>The Five Core Categories (110 Points)</h2>
      <ul>
        <li>
          <strong>Open Source (0–35 points):</strong> Rewards merged pull requests to other people&apos;s repositories
          and Google Summer of Code participation. Personal GitHub repositories alone are strictly capped at 10/35 when
          external merged PRs equal zero.
        </li>
        <li>
          <strong>Self Projects (0–30 points):</strong> Grades architectural depth, real-world impact, and verifiable
          links. Complex full-stack or AI systems with live demos score high; tutorial clones (todo, calculator, weather
          apps) score 1–9 points and trigger deductions.
        </li>
        <li>
          <strong>Production Experience (0–25 points):</strong> Evaluates internships, full-time or freelance work, and
          early-stage startup or founder roles.
        </li>
        <li>
          <strong>Technical Skills (0–10 points):</strong> Assesses language and framework breadth backed by actual
          projects and experience—not unverified keyword lists.
        </li>
        <li>
          <strong>AI Fluency (0–10 points):</strong> Evaluates substantive AI/ML engineering (RAG, agents, embeddings,
          reliability guardrails, evaluation metrics) and verified AI-assisted workflows.
        </li>
      </ul>

      <h2>Fairness Constraints &amp; Anti-Manipulation Checks</h2>
      <p>
        By design, the rubric ignores candidate names, gender, university/college prestige, CGPA/GPA, and geographic
        location. Every score must be justified solely by technical evidence. At the same time, ATS Lab scans PDFs for
        microscopic (&lt; 3.5pt) or off-canvas hidden text and prompt-injection strings, stripping them and applying
        trust penalties so candidates cannot game the evaluator with invisible keywords.
      </p>

      <h2>How to Improve Your HackerRank Rubric Score</h2>
      <p>
        If your score is below 75/130, focus on three high-leverage upgrades: (1) include real clickable GitHub and
        live deployment URLs for every project, (2) quantify engineering outcomes in your bullets (latency reductions,
        test suites, request throughput, evaluation accuracy), and (3) contribute merged PRs to external open-source
        repositories rather than relying solely on personal repos.
      </p>
      <p>
        Ready to see your exact breakdown? Upload your PDF on the <Link href="/">ATS Score Checker</Link>, or read{' '}
        <Link href="/how-the-score-works">How the 130-Point Score Works</Link> and{' '}
        <Link href="/what-is-a-good-ats-score">What Is a Good ATS Score?</Link>.
      </p>
    </GuideShell>
  );
}
