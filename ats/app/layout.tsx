import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

const SITE_URL = 'https://hackerrank-ats-evaluator.vercel.app';
const TITLE = 'HackerRank ATS Resume Checker – Free ATS Score for Engineers';
const DESC =
  "Free ATS score checker. Upload your resume and get a section-wise score using HackerRank's open-source hiring rubric. No sign-up.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | ATS Lab',
  },
  description: DESC,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
  },
  // TODO: Paste your Google Search Console & Bing Webmaster verification tokens below
  // verification: {
  //   google: 'PASTE_GOOGLE_SITE_VERIFICATION_CODE',
  //   other: { 'msvalidate.01': 'PASTE_BING_VERIFICATION_CODE' },
  // },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'ATS Lab',
    title: TITLE,
    description: DESC,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
    images: ['/opengraph-image'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'ATS Lab — HackerRank ATS Resume Checker',
      url: SITE_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description: DESC,
      author: { '@id': `${SITE_URL}/#author` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#author`,
      name: 'Atif Azmi',
      url: 'https://atif-dev.cv',
      sameAs: [
        'https://atif-dev.cv',
        'https://github.com/Atif-Azmi',
        'https://github.com/Atif-Azmi/Hackerrank-ATS-Evaluator',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is this the real HackerRank score?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "It uses HackerRank's published open-source hiring-agent rubric and prompts, including the 0-130 point breakdown, caps, and bonus tiers. Not affiliated with HackerRank; production models may differ slightly.",
          },
        },
        {
          '@type': 'Question',
          name: 'Is my resume stored?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Your resume file is parsed in memory for the request and immediately discarded.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is my open-source score low?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Only merged pull requests to other people's repositories count as true open-source contributions. Personal repositories alone are capped at 10 out of 35 points.",
          },
        },
        {
          '@type': 'Question',
          name: 'What is a good ATS score?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On the 0-100 ATS parse check, 80+ indicates clean single-column parsing, strong action verbs, and quantified metrics. On the 0-130 HackerRank rubric, 75+ is competitive and 95+ is strong.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the HackerRank 130-point rubric work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It evaluates five core categories totaling 110 points — Open Source (35), Self Projects (30), Production (25), Technical Skills (10), and AI Fluency (10) — plus up to 20 bonus points minus deductions.',
          },
        },
        {
          '@type': 'Question',
          name: "Does the Jake's Resume converter invent facts?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "No. The Jake's Resume PDF converter strictly uses facts, dates, links, and metrics already present in your resume.",
          },
        },
        {
          '@type': 'Question',
          name: 'Which file formats are supported?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Text-based PDF, DOCX, and TXT files up to 4 MB are supported. Scanned image-only PDFs cannot be parsed by ATS software.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do two-column resumes fail ATS parsing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Multi-column layouts and sidebars frequently cause parsers to merge unrelated lines across columns. A single-column layout such as Jake’s Resume parses most reliably.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does GitHub enrichment affect my score?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'If a GitHub URL is found in your resume, ATS Lab queries public repositories and counts merged pull requests to external repositories to verify open-source claims.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can hidden white text boost my ATS score?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. ATS Lab detects microscopic (<3.5pt) or off-page text and prompt-injection strings, strips them, and applies formatting penalties.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is this ATS resume checker completely free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. It is free with no sign-up required.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <aside
          aria-label="ATS guides and disclaimer"
          style={{
            width: 'min(1320px, 94vw)',
            margin: '0 auto',
            padding: '0 0 40px',
            textAlign: 'center',
            fontSize: 12.5,
            color: 'var(--mu)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 10 }}>
            <Link href="/hackerrank-ats-resume-checker" style={{ color: 'var(--tx)' }}>
              HackerRank ATS Resume Checker
            </Link>
            <Link href="/ats-score-checker" style={{ color: 'var(--tx)' }}>
              ATS Score Checker
            </Link>
            <Link href="/what-is-a-good-ats-score" style={{ color: 'var(--tx)' }}>
              What Is a Good ATS Score?
            </Link>
            <Link href="/how-the-score-works" style={{ color: 'var(--tx)' }}>
              How the Score Works
            </Link>
            <Link href="/ats-friendly-resume-format" style={{ color: 'var(--tx)' }}>
              ATS-Friendly Resume Format
            </Link>
            <Link href="/jakes-resume-converter-guide" style={{ color: 'var(--tx)' }}>
              Jake&apos;s Resume Converter Guide
            </Link>
          </div>
          <p>Not affiliated with HackerRank. Uses HackerRank&apos;s open-source hiring rubric.</p>
          <noscript>
            <p style={{ marginTop: 8 }}>
              ATS Lab — Free ATS Score Checker using HackerRank&apos;s open-source 130-point hiring rubric. Enable
              JavaScript to upload a PDF, DOCX, or TXT resume, or browse the guides above.
            </p>
          </noscript>
        </aside>
      </body>
    </html>
  );
}
