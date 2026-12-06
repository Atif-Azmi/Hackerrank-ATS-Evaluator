import './globals.css';
import type { Metadata } from 'next';

const SITE_URL = 'https://hackerrank-ats-evaluator.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ATS Score Checker — HackerRank Hiring Rubric & Resume Reality Check',
    template: '%s | ATS Lab',
  },
  description:
    "Free ATS Score Checker powered by HackerRank's open-source 130-point hiring rubric. Upload PDF, DOCX, or TXT for GitHub-enriched scoring, section diagnostics, and Jake's Resume PDF conversion.",
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'ATS Lab',
    title: 'ATS Score Checker — HackerRank Hiring Rubric & Resume Reality Check',
    description:
      "Check your resume against HackerRank's 130-point hiring rubric with GitHub merged-PR enrichment, ATS parse diagnostics, and one-click Jake's Resume PDF conversion.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATS Score Checker — HackerRank Hiring Rubric & Resume Reality Check',
    description:
      "Free ATS Score Checker with HackerRank's 130-point rubric, GitHub signal analysis, and Jake's Resume PDF export.",
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: 'ATS Lab — ATS Score Checker',
      url: SITE_URL,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        "Free ATS Score Checker and HackerRank 130-point hiring rubric evaluator for software engineering resumes, with GitHub enrichment and Jake's Resume PDF conversion.",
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
            text: "It uses HackerRank's published open-source hiring-agent rubric and prompts, including the 0-130 point breakdown, caps, and bonus tiers. Because HackerRank's production system uses a different model, scores can vary slightly between runs.",
          },
        },
        {
          '@type': 'Question',
          name: 'Is my resume stored?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Your resume file is parsed in memory for the request and immediately discarded. When an AI key is configured, the extracted text is sent to the selected LLM provider for evaluation.',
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
            text: 'It evaluates five core categories totaling 110 points — Open Source (35), Self Projects (30), Production (25), Technical Skills (10), and AI Fluency (10) — plus up to 20 bonus points minus deductions for tutorial projects or missing links.',
          },
        },
        {
          '@type': 'Question',
          name: "Does the Jake's Resume converter invent facts?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "No. The Jake's Resume PDF converter strictly uses facts, dates, links, and metrics already present in your resume and rewrites bullets into clean ATS-safe formatting.",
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
      </body>
    </html>
  );
}
