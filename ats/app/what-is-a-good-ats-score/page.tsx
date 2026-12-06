import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/GuideShell';

export const metadata: Metadata = {
  title: 'What Is a Good ATS Score? (0–100 & HackerRank 130-Point Benchmarks)',
  description:
    'Learn what a good ATS score is for software engineering resumes on both standard 0–100 ATS parse checks and HackerRank’s 0–130 open-source hiring rubric.',
  alternates: { canonical: '/what-is-a-good-ats-score' },
};

export default function Page() {
  return (
    <GuideShell
      eyebrow="Score Benchmarks"
      title="What Is a Good ATS Score for Software Engineers?"
      updated="December 2026"
      answer="On a standard 0–100 ATS parse check, 80+ is a good score indicating clean single-column parsing, strong action verbs, and quantified results. On HackerRank's stricter 0–130 hiring rubric, 50–74 passes basic screening, 75–94 is competitive, and 95+ puts you in the top tier."
    >
      <h2>Understanding Why Two Resumes Can Have Different &quot;Good&quot; Thresholds</h2>
      <p>
        Asking &quot;what is a good ATS score?&quot; without specifying the scoring model is one of the biggest sources of
        confusion for job seekers. Most commercial resume scanners use a 0–100 scale based on formatting hygiene and
        keyword overlap. By contrast, engineering-focused rubrics like HackerRank&apos;s <code>hiring-agent</code> use
        a 0–130 scale that weights external open-source pull requests, project complexity, production internships, and
        AI engineering fluency far more heavily than keyword lists.
      </p>
      <p>
        Because ATS Lab runs both checks, you can benchmark your resume against industry parsing standards and real
        technical hiring criteria at the same time.
      </p>

      <h2>0–100 ATS Parse Health Benchmarks</h2>
      <p>
        The 0–100 score measures whether automated Applicant Tracking Systems can reliably extract your candidate profile
        and whether your bullets follow recruiter-ready standards:
      </p>
      <ul>
        <li>
          <strong>85–100 (Strong):</strong> Clean single-column layout, complete contact links (email, phone, LinkedIn,
          GitHub, portfolio), 12+ evidenced technical skills, strong past-tense action verbs, and quantified metrics in
          at least 40% of bullets.
        </li>
        <li>
          <strong>70–84 (Good):</strong> Parses cleanly with minor gaps—typically missing a personal portfolio link,
          lacking live demo URLs on projects, or having a few bullets without numbers.
        </li>
        <li>
          <strong>55–69 (Needs Work):</strong> Likely to pass basic text extraction but loses ranking to stronger
          resumes due to passive phrasing (&quot;Responsible for...&quot;), unverified skills, or thin project
          descriptions.
        </li>
        <li>
          <strong>Below 55 (At Risk):</strong> Severe parsing or structural issues such as missing core sections,
          multi-column fragmentation, duplicate lines, truncated bullets, or hidden/injected text flags.
        </li>
      </ul>

      <h2>0–130 HackerRank Rubric Benchmarks</h2>
      <p>
        HackerRank&apos;s intern rubric is intentionally demanding because top programs receive 50,000+ applications. A
        student with zero external open-source PRs and no startup/internship experience cannot artificially game a 110+
        score simply by rewording bullets:
      </p>
      <ul>
        <li>
          <strong>95–130 (Strong / Top Tier):</strong> Active merged PRs to external open-source repos (15–35/35) or
          GSoC, complex deployed projects with live demos, production internship or early-stage startup work,
          demonstrated AI implementation with evaluation metrics, and rubric bonuses (portfolio, LinkedIn, Orchestrate).
        </li>
        <li>
          <strong>75–94 (Competitive):</strong> Solid engineering profile—strong production internship and well-linked
          full-stack or AI projects—even if external open-source PRs are moderate or capped at 10/35.
        </li>
        <li>
          <strong>50–74 (Passes Cutoff / Needs Differentiation):</strong> Typical early-career resume with personal
          repositories, coursework, and one internship or hackathon, but missing live demos, metrics, or external PRs.
        </li>
        <li>
          <strong>Below 50 (Below Cutoff):</strong> Tutorial-only projects (todo/weather/calculator apps), missing links,
          no production experience, and minimal technical depth.
        </li>
      </ul>

      <h2>How to Raise Your Score Without Keyword Stuffing</h2>
      <p>
        Never hide white-on-white keywords or paste invisible text into a PDF—modern parsers (including ATS Lab) flag
        microscopic or off-page text and apply heavy trust penalties. Instead, focus on high-leverage, verifiable fixes:
        add live deployment URLs alongside GitHub links for every project, replace passive bullet openers with action
        verbs, quantify latency/scale/test-coverage outcomes, and contribute at least a few merged PRs to active
        community repositories.
      </p>
      <p>
        Want to see where your resume stands right now? Run it through the{' '}
        <Link href="/">free ATS Score Checker</Link> or read{' '}
        <Link href="/how-the-score-works">How the 130-Point Score Works</Link>.
      </p>
    </GuideShell>
  );
}
