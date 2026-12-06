import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'HackerRank ATS Resume Checker – Free ATS Score for Engineers';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#e8e4dc',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#151412',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 700 }}>
          <div style={{ width: 16, height: 16, borderRadius: 4, background: '#151412' }} />
          <span>ATS Lab</span>
          <span style={{ color: '#6c675f', fontWeight: 500 }}>· RESUME CHECKER</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.03em' }}>
            HackerRank ATS Resume Checker
          </div>
          <div style={{ fontSize: 30, color: '#49453e', lineHeight: 1.35, maxWidth: 960 }}>
            Free ATS Score Checker · 130-Point Open-Source Hiring Rubric · GitHub PR Enrichment · Jake&apos;s Resume
            PDF
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, color: '#6c675f' }}>
          <span>hackerrank-ats-evaluator.vercel.app</span>
          <span style={{ background: '#151412', color: '#f8f6f2', padding: '10px 24px', borderRadius: 99 }}>
            Free · No Sign-Up
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
