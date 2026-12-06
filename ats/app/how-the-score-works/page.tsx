import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: 'How the HackerRank 130-Point Hiring Rubric Score Works',
  description:
    'Complete breakdown of HackerRank’s open-source 130-point hiring-agent rubric: Open Source (35), Self Projects (30), Production (25), Technical Skills (10), AI Fluency (10), and Bonus (+20).',
  alternates: { canonical: '/how-the-score-works' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="Rubric Methodology"
      title="How the HackerRank 130-Point Score Works"
      updated="December 2026"
      answer="HackerRank's open-source hiring-agent rubric scores software engineering candidates out of 130 total points: 110 core points across Open Source (35), Self Projects (30), Production (25), Technical Skills (10), and AI Fluency (10), plus up to 20 bonus points minus deductions."
    >
      <h2>Core Categories (110 Points Total)</h2>
      <p>
        Every resume is evaluated strictly on technical evidence. Demographic details, college/university names, CGPA/GPA
        grades, and city/location are explicitly excluded by the fairness constraints in the system prompt.
      </p>
      <ul>
        <li>
          <strong>Open Source (0–35 points):</strong> Measures real contributions to other people&apos;s repositories
          and open-source programs like Google Summer of Code (GSoC). <em>Critical rule:</em> personal GitHub
          repositories alone do not count as open source and are strictly capped in code at <strong>10/35</strong> when
          merged external PRs equal 0. Hacktoberfest alone caps at 5–8 points.
        </li>
        <li>
          <strong>Self Projects (0–30 points):</strong> Evaluates architectural complexity, real-world utility, and
          verification links. Complex full-stack, real-time, or AI systems with live demos score 20–30. Simple tutorial
          projects (todo lists, calculators, weather apps, basic CRUD clones) score 1–9 points or 0. Projects without
          clickable GitHub or live demo URLs lose 30–50%.
        </li>
        <li>
          <strong>Production Experience (0–25 points):</strong> Evaluates internships, full-time or freelance engineering
          work, and volunteer production systems. Startup founder, co-founder, and early-stage engineer roles (first
          10–20 employees) receive elevated credit for end-to-end ownership.
        </li>
        <li>
          <strong>Technical Skills (0–10 points):</strong> Scores breadth and depth of languages, frameworks, and tools{' '}
          <em>backed by projects and work experience</em>—not unverified keyword lists.
        </li>
        <li>
          <strong>AI Fluency (0–10 points):</strong> Evaluates both building AI-enabled software (LLMs, RAG, agents,
          embeddings, evals, reliability guardrails) and thoughtful AI-assisted engineering verified through testing.
          Listing AI buzzwords without implementation or evaluation details scores 1–3; substantive evaluated systems
          score 8–10.
        </li>
      </ul>

      <h2>Bonus Points (Up to +20 Points, Enforced in Code)</h2>
      <p>
        The evaluator checks eight specific bonus criteria and validates point values deterministically in code so the
        total bonus never exceeds 20 points:
      </p>
      <ul>
        <li>
          <strong>Google Summer of Code (GSoC):</strong> +5 points.
        </li>
        <li>
          <strong>GirlScript Summer of Code:</strong> +3 points (distinct from GSoC).
        </li>
        <li>
          <strong>HackerRank Orchestrate:</strong> +4 points (rank 1–100), +3 points (rank 101–200), +1 point (rank
          201–500). Other contests like Codeforces or LeetCode do not trigger this tier.
        </li>
        <li>
          <strong>Startup Founder / Co-Founder:</strong> +3 to +5 points.
        </li>
        <li>
          <strong>Early-Stage Startup Engineer:</strong> +2 to +3 points (first 10–20 engineers).
        </li>
        <li>
          <strong>Personal Portfolio Website:</strong> +2 points (GitHub/LinkedIn URLs do not qualify).
        </li>
        <li>
          <strong>LinkedIn Profile:</strong> +1 point.
        </li>
      </ul>

      <h2>Deductions &amp; Score Consistency</h2>
      <p>
        Deductions are applied for tutorial-only portfolios (-2 to -5), generic project names like &quot;Todo App&quot;
        (-1), projects missing GitHub links (-3 to -5), and GitHub-only projects missing live demos (-2 to -3).
        Because LLM judgments on qualitative project depth can vary slightly across runs, ATS Lab caches identical
        evaluations and enforces all category caps and bonus rules in deterministic TypeScript.
      </p>
      <p>
        Test your resume against this exact rubric on the <Link href="/">ATS Score Checker</Link> or learn{' '}
        <Link href="/what-is-a-good-ats-score">what counts as a good ATS score</Link>.
      </p>
    </GuideShell>
  );
}
