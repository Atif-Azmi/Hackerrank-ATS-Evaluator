# ATS Resume Checker (Vercel-ready)
Next.js port of HackerRank's hiring-agent rubric. Upload PDF/DOCX/TXT -> section-wise ATS score, extracted info, ranked fixes.
## Deploy
1. `npm i && npm run dev` to test locally (copy `.env.example` to `.env.local`).
2. Push to GitHub -> Vercel -> Import. Framework: Next.js (auto). 
3. Add env var `GEMINI_API_KEY` (or OPENAI_API_KEY / ANTHROPIC_API_KEY) in Project Settings. Optional but enables the AI rubric (/130).
Note: Vercel Hobby request bodies max ~4.5 MB; resumes are well under that.
