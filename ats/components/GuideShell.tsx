import Link from 'next/link';
import React from 'react';

interface GuideShellProps {
  eyebrow: string;
  title: string;
  answer: string;
  updated: string;
  children: React.ReactNode;
}

const GUIDES = [
  { href: '/hackerrank-ats-resume-checker', label: 'HackerRank ATS Resume Checker' },
  { href: '/ats-score-checker', label: 'ATS Score Checker Guide' },
  { href: '/what-is-a-good-ats-score', label: 'What Is a Good ATS Score?' },
  { href: '/ats-friendly-resume-format', label: 'ATS-Friendly Resume Format' },
  { href: '/how-ats-works', label: 'How ATS Works' },
  { href: '/how-the-score-works', label: 'How the Score Works (/130)' },
  { href: '/jakes-resume-converter-guide', label: "Jake's Resume Converter Guide" },
];

export default function GuideShell({ eyebrow, title, answer, updated, children }: GuideShellProps) {
  return (
    <>
      <nav className="nav">
        <Link href="/" className="brand" style={{ textDecoration: 'none', color: 'inherit' }}>
          <span className="brand-mark" />
          <span>ATS Lab</span>
        </Link>
        <i>GUIDE</i>
        <div className="nav-links">
          <Link href="/">Check Resume</Link>
          <Link href="/how-the-score-works">Rubric</Link>
          <Link href="/ats-friendly-resume-format">Format</Link>
          <a href="https://atif-dev.cv" target="_blank" rel="noopener noreferrer">
            atif-dev.cv ↗
          </a>
        </div>
      </nav>

      <main className="wrap" style={{ maxWidth: 'min(960px, 94vw)' }}>
        <div className="status" style={{ marginBottom: 18 }}>
          <span className="dot" />
          {eyebrow} · Updated {updated}
        </div>

        <h1
          style={{
            fontSize: 'clamp(34px, 4.8vw, 58px)',
            lineHeight: 1.04,
            letterSpacing: '-0.04em',
            fontWeight: 700,
            marginBottom: 22,
          }}
        >
          {title}
        </h1>

        <section
          className="card"
          aria-label="Quick answer"
          style={{
            background: '#efece4',
            borderColor: 'rgba(21, 20, 18, 0.2)',
            marginBottom: 26,
          }}
        >
          <h3 style={{ marginBottom: 10 }}>Quick Answer (TL;DR)</h3>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, color: '#151412', fontWeight: 500 }}>{answer}</p>
          <div className="ctas" style={{ marginTop: 18 }}>
            <Link href="/" className="pill dark" style={{ textDecoration: 'none' }}>
              Check Your ATS Score Free ↗
            </Link>
          </div>
        </section>

        <article
          className="card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            fontSize: 15.5,
            lineHeight: 1.72,
            color: '#25231f',
          }}
        >
          {children}

          <div
            style={{
              marginTop: 14,
              paddingTop: 20,
              borderTop: '1px solid rgba(21, 20, 18, 0.12)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: 16 }}>Ready to test your own resume?</strong>
              <span style={{ fontSize: 13.5, color: 'var(--mu)' }}>
                Upload PDF, DOCX, or TXT — zero sign-up, never stored.
              </span>
            </div>
            <Link href="/" className="pill dark" style={{ textDecoration: 'none' }}>
              Open ATS Score Checker ↗
            </Link>
          </div>
        </article>

        <section style={{ marginTop: 30 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 14 }}>
            More ATS &amp; HackerRank Rubric Guides
          </h2>
          <div className="cols">
            {GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="card"
                style={{ textDecoration: 'none', color: 'inherit', padding: '18px 20px' }}
              >
                <h3 style={{ marginBottom: 6 }}>Guide</h3>
                <strong style={{ fontSize: 15 }}>{g.label} →</strong>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div>ATS Lab · based on HackerRank&apos;s open-source hiring-agent</div>
        <div className="footer-links">
          <Link href="/">ATS Score Checker</Link>
          <a href="https://atif-dev.cv" target="_blank" rel="noopener noreferrer">
            Portfolio · atif-dev.cv ↗
          </a>
          <a href="https://github.com/Atif-Azmi" target="_blank" rel="noopener noreferrer">
            GitHub · @Atif-Azmi ↗
          </a>
        </div>
      </footer>
    </>
  );
}
