'use client';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { buildJakePdf } from '@/lib/jake';
import LiveUsers from '@/components/LiveUsers';

const tone = (s: number) => (s >= 80 ? 'good' : s >= 55 ? 'mid' : 'bad');

const INFO: Record<string, string> = {
  contact: 'Parsers use your email and phone as your candidate ID. Missing links cost you recruiter trust.',
  summary: 'The first thing a recruiter reads, and prime space for role keywords.',
  skills: 'ATS keyword matching leans on a clearly labelled Skills section with real technologies.',
  experience: 'Scored on dates, action verbs and measurable results - the biggest factor in most ATS ranks.',
  projects: 'Proof of skill for early-career candidates. Links, depth and metrics matter; tutorial apps score low.',
  education: 'Degree, institution and year are required fields in nearly every ATS profile.',
  achievements: 'Hackathons, GSoC, ranks and certifications differentiate you and earn rubric bonuses.',
  formatting: 'Length, single-column layout, clean glyphs and no hidden text decide whether a parser can read you at all.',
};

const verdict = (s: number) =>
  s >= 85
    ? ['Strong', 'Your resume parses cleanly and is well-evidenced. Polish the remaining items.']
    : s >= 70
      ? ['Good', 'Solid foundation. A few targeted fixes will push you into the top tier.']
      : s >= 55
        ? ['Needs work', 'Likely to pass parsing but lose ranking to stronger resumes. Start with the fixes below.']
        : ['At risk', 'Parsing or content gaps could get this filtered out early. Fix the top items first.'];

const impact = (g: number): [string, string] => (g >= 2 ? ['High', 'bad'] : g >= 1 ? ['Medium', 'mid'] : ['Low', 'good']);

function Ring({ v, label }: { v: number; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += 2;
      setN(Math.min(i, v));
      if (i >= v) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [v]);
  const r = 84;
  const c = 2 * Math.PI * r;
  return (
    <div className="ring">
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r={r} className="trk" />
        <circle
          cx="100"
          cy="100"
          r={r}
          className={'arc ' + tone(v)}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - n / 100)}
          transform="rotate(-90 100 100)"
        />
      </svg>
      <div className="num">
        <b>{n}</b>
        <span>{label}</span>
      </div>
    </div>
  );
}

function RollingNumber({ value }: { value: number }) {
  const chars = value.toLocaleString().split('');
  return (
    <span className="odometer">
      {chars.map((ch, idx) => (
        <span className="digit-slot" key={idx}>
          <span className="digit-val" key={`${idx}-${ch}`}>
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Page() {
  const [d, setD] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [drag, setDrag] = useState(false);
  const [open, setOpen] = useState('');
  const [step, setStep] = useState(0);
  const [jurl, setJurl] = useState('');
  const [jb, setJb] = useState(false);
  const [jerr, setJerr] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [visits, setVisits] = useState<number | null>(null);

  useLayoutEffect(() => {
    const saved = Number(localStorage.getItem('ats_visits'));
    if (saved >= 500) setVisits(saved);
  }, []);

  useEffect(() => {
    const w = window as any;
    if (!w.__atsVisitPromise) {
      w.__atsVisitPromise = fetch('/api/visits', { method: 'POST', cache: 'no-store' }).then((r) => r.json());
    }
    let active = true;
    w.__atsVisitPromise
      .then((d: any) => {
        if (!active || typeof d?.count !== 'number') return;
        setVisits(d.count);
        localStorage.setItem('ats_visits', String(d.count));
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  const STEPS = [
    'Parsing your resume',
    'Analyzing your experience',
    'Extracting your skills',
    'Checking GitHub & HackerRank rubric',
    'Generating recommendations',
  ];

  const ref = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  const SAMPLE =
    'Riya Verma\nBhopal, India | riya.verma@example.com | +91 98765 43210\nlinkedin.com/in/riya-verma | github.com/octocat\n\nSUMMARY\nHard-working student seeking a challenging position where I can utilize my skills.\n\nEDUCATION\nB.Tech in Computer Science\nExample Institute of Technology\n2022 - 2026\n\nSKILLS\nLanguages: Python, JavaScript, Java, SQL\nFrameworks: React, Node.js, Flask\nTools: Git, Docker, Postman\n\nEXPERIENCE\nSoftware Intern | BrightByte Solutions | Jun 2025 - Aug 2025\n- Responsible for developing REST APIs for the inventory dashboard\n- Worked on fixing bugs and writing unit tests for the backend\n- Helped with deployment on AWS\n\nPROJECTS\nTodo App | React, Node.js\n- Created a todo app where users add and delete tasks\nDocuChat | Python, FastAPI, LangChain, OpenAI API\n- Built a RAG chatbot answering questions from PDFs and evaluated accuracy on 40 questions, reaching 85%\n- Added Redis caching, cutting repeated-query latency from 2.1s to 0.4s\n\nAWARDS\n- Winner, College Hackathon 2024\n';

  async function mk() {
    if (!d) return;
    setJb(true);
    setJerr('');
    try {
      const r = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: d.source, links: d.links }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Failed');
      setJurl(URL.createObjectURL(await buildJakePdf(j)));
      setTimeout(() => pdfRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (e: any) {
      setJerr(e.message);
    }
    setJb(false);
  }

  const sample = () => go(new File([SAMPLE], 'sample-resume.txt', { type: 'text/plain' }));

  async function go(f?: File) {
    if (!f) return;
    setBusy(true);
    setAiBusy(false);
    setErr('');
    setD(null);
    setStep(0);
    setJurl('');
    setJerr('');
    const tm = setInterval(() => setStep((x) => Math.min(x + 1, 4)), 250);
    const fd = new FormData();
    fd.append('file', f);
    fd.append('fast', '1');
    try {
      const r = await fetch('/api/analyze', { method: 'POST', body: fd });
      const raw = await r.text();
      let j: any = null;
      try {
        j = JSON.parse(raw);
      } catch { }
      if (!r.ok) throw new Error(j?.error || (r.status === 413 ? 'File too large (max 4 MB)' : 'Analysis failed (' + r.status + ')'));
      if (!j) throw new Error('Invalid server response');
      setD(j);
      clearInterval(tm);
      setBusy(false);
      setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);

      if (j.source) {
        setAiBusy(true);
        fetch('/api/rubric', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: j.source }),
        })
          .then((rr) => rr.json())
          .then((aj) => {
            setD((prev: any) => (prev ? { ...prev, ai: aj.ai || null, aiError: aj.aiError || '' } : prev));
          })
          .catch(() => { })
          .finally(() => setAiBusy(false));
        return;
      }
    } catch (e: any) {
      setErr(e.message || 'Upload failed — check file size and try again.');
    }
    clearInterval(tm);
    setBusy(false);
  }

  const hrPct = d?.ai ? Math.round((Math.max(0, d.ai.total) / 130) * 100) : 0;
  const hrVerdict = (t: number) =>
    t >= 95
      ? ['Strong', 'Top-tier profile on HackerRank’s hiring rubric — high open-source, project, and production signal.']
      : t >= 75
        ? ['Competitive', 'Solid HackerRank rubric score. Strengthening open-source PRs or project metrics will push you higher.']
        : t >= 50
          ? ['Needs work', 'Passes basic cutoff, but ranks behind candidates with external PRs, live demos, and metrics.']
          : ['Below cutoff', 'Low evidence on open-source, projects, or production experience. Fix the top recommendations below.'];
  const refreshVisits = () => {
    setVisits((prev) => {
      if (prev === null) return prev;
      const next = prev + 1;
      localStorage.setItem('ats_visits', String(next));
      return next;
    });
    setTimeout(() => {
      fetch('/api/visits', { cache: 'no-store' })
        .then((r) => r.json())
        .then((d) => {
          if (typeof d?.count === 'number') {
            setVisits((prev) => (prev === null || d.count > prev ? d.count : prev));
            localStorage.setItem('ats_visits', String(d.count));
          }
        })
        .catch(() => { });
    }, 1500);
  };

  const fixes = d
    ? d.sections
      .flatMap((s: any) => s.issues.map((i: any) => ({ ...i, sec: s.label })))
      .sort((a: any, b: any) => b.gain - a.gain)
      .slice(0, 8)
    : [];
  const potential = d ? Math.min(100, Math.round(d.score + fixes.reduce((a: number, x: any) => a + x.gain, 0))) : 0;
  const ex = d?.extracted || {};
  const ax = d?.ai?.extracted || {};

  return (
    <>
      <nav className="nav">
        <div className="brand">
          <span className="brand-mark" />
          <span>ATS Lab</span>
        </div>
        <i>RESUME CHECKER</i>
        <div className="nav-links">
          <a href="#score">Check</a>
          <a href="#how">How it scores</a>
          <a href="#faq">FAQ</a>
          <a href="https://atif-dev.cv" target="_blank" rel="noopener noreferrer">
            atif-dev.cv ↗
          </a>
          <a href="https://github.com/Atif-Azmi" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <LiveUsers onJoin={refreshVisits} />
          {visits !== null && (
            <span className="visitor-pill" title="Total visits">
              <RollingNumber value={visits} /> visits
            </span>
          )}
        </div>
      </nav>

      <main className="wrap" id="score">
        <section className="hero">
          <div>
            <div className="status">
              <span className="dot" />
              Free · no sign-up · your file is never stored
            </div>
            <h1 className="big">
              Resume
              <br />
              reality check.
            </h1>
            <p className="lede">
              Upload your resume and see exactly how an ATS reads it — scored section by section on HackerRank&apos;s
              open-source hiring rubric, with one-click conversion to a Jake&apos;s template PDF.
            </p>
            <div className="ctas">
              <button className="pill dark" onClick={() => ref.current?.click()}>
                Upload resume ↗
              </button>
              <button className="pill" onClick={sample}>
                Try a sample ↗
              </button>
              {d && (
                <button className="pill dark" onClick={mk} disabled={jb}>
                  {jb ? 'Building PDF…' : 'Convert to Jake’s template ↗'}
                </button>
              )}
              {d && (
                <button className="pill" onClick={() => window.print()}>
                  Save report ↗
                </button>
              )}
            </div>
          </div>

          <div
            className={'drop' + (drag ? ' on' : '')}
            onClick={() => ref.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              go(e.dataTransfer.files[0]);
            }}
          >
            <div className="drop-inner">
              {busy ? (
                <>
                  <div className="spin" />
                  <b>Analyzing resume…</b>
                  <span>Parsing, scoring each section, checking GitHub, running the rubric</span>
                </>
              ) : (
                <>
                  <div className="drop-icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <b>Drop your resume here</b>
                  <span>Drag &amp; drop or browse from your device · max 4 MB</span>
                  <div className="formats">
                    <em>PDF</em>
                    <em>DOCX</em>
                    <em>TXT</em>
                  </div>
                  <div>
                    <span className="btn">Choose file</span>
                  </div>
                </>
              )}
              <input
                ref={ref}
                type="file"
                hidden
                accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                onChange={(e) => {
                  go(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>
          </div>
        </section>

        {busy && (
          <div className="grid load" style={{ marginTop: 36 }}>
            <div className="card">
              <h3>Your score</h3>
              <div className="gauge sk" />
              <div className="sk w60" />
              <div className="sk w40" />
              {['Content', 'Sections', 'ATS essentials', 'Tailoring'].map((x) => (
                <div className="skrow" key={x}>
                  <span>{x}</span>
                  <i className="sk" />
                </div>
              ))}
              <div className="lock">Unlock full report</div>
            </div>
            <div className="card steps">
              {STEPS.map((t, i) => (
                <div className={'step ' + (i < step ? 'done' : i === step ? 'now' : '')} key={t}>
                  <span className="hex">{i < step ? '✓' : ''}</span>
                  {t}
                </div>
              ))}
              <div className="progress">
                <i style={{ width: ((step + 1) / STEPS.length) * 100 + '%' }} />
              </div>
            </div>
          </div>
        )}

        {err && <div className="err">⚠ {err}</div>}

        {d && (
          <div className="results-shell" id="results">
            <div className="grid-top">
              <div className="card sticky-col">
                {d.ai ? (
                  <>
                    <h3>HackerRank rubric score</h3>
                    <Ring v={hrPct} label={d.ai.total + ' / 130'} />
                    <div className="verdict">
                      <b className={'t-' + tone(hrPct)}>{hrVerdict(d.ai.total)[0]}</b>
                      <p>{hrVerdict(d.ai.total)[1]}</p>
                      <div className="potential-pill">
                        ATS Parse Health: {d.score}/100 · Bonus +{d.ai.bonusTotal}/20
                      </div>
                    </div>
                  </>
                ) : aiBusy ? (
                  <>
                    <h3>HackerRank rubric score</h3>
                    <div className="gauge sk" />
                    <div className="verdict">
                      <b>Scoring on HackerRank Rubric…</b>
                      <p>Checking GitHub PRs, projects, production &amp; AI fluency (/130).</p>
                      <div className="potential-pill">ATS Parse Health: {d.score}/100</div>
                    </div>
                  </>
                ) : (
                  <>
                    <h3>ATS parse score (no AI key)</h3>
                    <Ring v={d.score} label="/ 100 ATS" />
                    <div className="verdict">
                      <b className={'t-' + tone(d.score)}>{verdict(d.score)[0]}</b>
                      <p>{verdict(d.score)[1]}</p>
                      <div className="potential-pill">Potential lift: ≈ {potential}/100</div>
                    </div>
                  </>
                )}
                {d.flags.map((f: string, i: number) => (
                  <p key={i} className="err">
                    ⚠ {f}
                  </p>
                ))}
                <h3 style={{ marginTop: 24 }}>Extracted info</h3>
                <div className="kv-list">
                  <div className="kv">
                    <span>Name</span>
                    <b>{ax.name || ex.name || '—'}</b>
                  </div>
                  <div className="kv">
                    <span>Email</span>
                    <b>{ex.email || 'not found'}</b>
                  </div>
                  <div className="kv">
                    <span>Phone</span>
                    <b>{ex.phone || 'not found'}</b>
                  </div>
                  <div className="kv">
                    <span>Words / pages</span>
                    <b>
                      {ex.words} / {ex.pages || '—'}
                    </b>
                  </div>
                  {ex.links?.length > 0 && (
                    <div className="kv">
                      <span>Links</span>
                      <b>{ex.links.slice(0, 4).join(', ')}</b>
                    </div>
                  )}
                </div>
                <h3 style={{ marginTop: 22 }}>Sections detected</h3>
                <div className="chips">
                  {ex.sectionsFound.map((s: string) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <h3 style={{ marginTop: 22 }}>Skills detected</h3>
                <div className="chips">
                  {ex.skills.map((s: string) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card">
                {d.ai ? (
                  <>
                    <h3>HackerRank rubric breakdown (/130)</h3>
                    {Object.entries(d.ai.rubric).map(([k, v]: any) => {
                      const pct = Math.round((v.score / v.max) * 100);
                      return (
                        <div className="sec" key={k}>
                          <div className="row">
                            <span style={{ textTransform: 'capitalize' }}>{k.replace(/_/g, ' ')}</span>
                            <span className={'score-pill ' + tone(pct)}>
                              {v.score}/{v.max}
                            </span>
                          </div>
                          <div className="bar">
                            <i className={tone(pct)} style={{ width: pct + '%' }} />
                          </div>
                          <p className="note">{v.evidence}</p>
                        </div>
                      );
                    })}
                    <p className="note">
                      <b>Bonus:</b> +{d.ai.bonusTotal} / 20 · <b>Deductions:</b> {d.ai.deductions.total}.{' '}
                      {d.ai.deductions.reasons}
                    </p>
                    {d.ai.notes?.length > 0 && (
                      <p className="note" style={{ color: 'var(--mid)' }}>
                        {d.ai.notes.join(' ')}
                      </p>
                    )}
                  </>
                ) : aiBusy ? (
                  <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                    <div className="spin" />
                    <h3 style={{ marginBottom: 8 }}>Evaluating HackerRank 130-point rubric…</h3>
                    <p className="note" style={{ marginTop: 0 }}>
                      Grading Open Source (/35), Self Projects (/30), Production (/25), Technical Skills (/10) &amp; AI
                      Fluency (/10).
                    </p>
                  </div>
                ) : (
                  <>
                    <h3>ATS parse check (add AI key for HackerRank /130 rubric)</h3>
                    {d.sections.map((s: any) => {
                      const isOpen = open === s.key || (s.issues.length > 0 && open === '' && s.score < 55);
                      return (
                        <div className="sec" key={s.key} onClick={() => setOpen(open === s.key ? '' : s.key)}>
                          <div className="row">
                            <span>
                              {s.label}{' '}
                              <small style={{ color: 'var(--mu)', fontWeight: 400 }}>· weight {s.weight}%</small>
                            </span>
                            <span className={'score-pill ' + tone(s.score)}>{s.score}/100</span>
                          </div>
                          <p className="note" style={{ marginTop: 0, marginBottom: 10 }}>
                            {INFO[s.key]}
                          </p>
                          <div className="bar">
                            <i className={tone(s.score)} style={{ width: s.score + '%' }} />
                          </div>
                          {isOpen && (
                            <div className="iss">
                              {s.issues.length ? (
                                s.issues.map((i: any, k: number) => (
                                  <div key={k}>
                                    <span className="gain">+{i.gain} pts</span>
                                    <b>{i.issue}</b>
                                    <small>{i.tip}</small>
                                  </div>
                                ))
                              ) : (
                                <div style={{ borderColor: 'var(--good)' }}>Looks great — nothing to fix here.</div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <p className="note">Click any section to expand or collapse its issues.</p>
                  </>
                )}
              </div>
            </div>

            <div className="card" ref={pdfRef}>
              <h3>Download your improved resume (Jake&apos;s Template PDF)</h3>
              <p className="note" style={{ marginTop: 0, marginBottom: 16 }}>
                Rewrites your resume into the classic Jake&apos;s template — stronger action-verb bullets, clean
                ATS-safe layout and your clickable links preserved as a real vector PDF.
              </p>
              <div className="ctas" style={{ marginTop: 0 }}>
                <button className="pill dark" onClick={mk} disabled={jb}>
                  {jb ? 'Building your PDF…' : 'Convert to Jake’s template ↗'}
                </button>
                {jurl && (
                  <a className="pill dark" href={jurl} download="resume-jake-template.pdf">
                    Download PDF ↓
                  </a>
                )}
              </div>
              {jerr && <p className="err">⚠ {jerr}</p>}
              {jurl && <iframe className="pdf" src={jurl} title="Jake's Resume PDF Preview" />}
            </div>

            {d.ai && (
              <div className="card">
                <h3>AI recommendations &amp; rewrites</h3>
                {d.ai.improvements.map((m: any, i: number) => (
                  <div className="fix" key={i}>
                    <span className="pts">#{i + 1}</span>
                    <div>
                      <b>
                        {m.section}: {m.issue}
                      </b>
                      <small>{m.fix}</small>
                      {m.rewrite_example && <div className="ex">{m.rewrite_example}</div>}
                    </div>
                  </div>
                ))}
                {d.ai.strengths.length > 0 && (
                  <>
                    <h3 style={{ marginTop: 22 }}>Strengths</h3>
                    <div className="chips">
                      {d.ai.strengths.map((s: string, i: number) => (
                        <span className="chip" key={i}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <details className="card">
              <summary>ATS parse diagnostics ({d.score}/100) &amp; raw text</summary>
              <div style={{ marginTop: 14 }}>
                {fixes.length > 0 && (
                  <>
                    <h3 style={{ marginBottom: 10 }}>Formatting &amp; parsing fixes</h3>
                    {fixes.map((f: any, i: number) => (
                      <div className="fix" key={i}>
                        <span className="pts">+{f.gain}</span>
                        <div>
                          <b>
                            {f.sec}: {f.issue}
                          </b>
                          <span className={'tag ' + impact(f.gain)[1]}>{impact(f.gain)[0]} impact</span>
                          <small>{f.tip}</small>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
              <pre className="pre">{d.preview}</pre>
              <p className="note">
                If sections look scrambled or missing here, a real ATS will see the same — switch to a single-column,
                text-based PDF.
              </p>
            </details>
          </div>
        )}
      </main>

      <section className="band" id="how">
        <h2>How the score works</h2>
        <div className="cols">
          {[
            ['35', 'Open Source', 'Merged PRs to other people’s projects. Personal repos alone cap at 10.'],
            ['30', 'Self Projects', 'Depth, links and live demos. Tutorial apps score low.'],
            ['25', 'Production', 'Internships, work, founder or early-engineer roles.'],
            ['10', 'Technical Skills', 'Breadth backed by projects, not keyword lists.'],
            ['10', 'AI Fluency', 'Demonstrated AI building and verification.'],
            ['+20', 'Bonus', 'GSoC, Girl Script, Orchestrate rank, founder, portfolio, LinkedIn.'],
          ].map((c) => (
            <div className="card" key={c[1]}>
              <h3>{c[1]}</h3>
              <h4>{c[0]}</h4>
              <p>{c[2]}</p>
            </div>
          ))}
        </div>
        <p className="note">
          The 0–130 rubric score is graded by an AI model using HackerRank&apos;s own criteria text; caps and bonus
          tiers are enforced in code. The 0–100 ATS score is rule-based and works without any AI key.
        </p>
      </section>

      <section className="band faq" id="faq">
        <h2>FAQ</h2>
        <details>
          <summary>Is this the real HackerRank score?</summary>
          <p>
            It uses HackerRank&apos;s published rubric and prompts, but HackerRank&apos;s production system uses a
            different model, so numbers can differ and vary a few points between runs.
          </p>
        </details>
        <details>
          <summary>Is my resume stored?</summary>
          <p>
            No. The file is parsed in memory for the request and discarded. With an AI key set, the text is sent to that
            provider.
          </p>
        </details>
        <details>
          <summary>Why is my open-source score low?</summary>
          <p>
            Only merged pull requests to other people&apos;s repositories count. Add your GitHub link so it can be
            checked.
          </p>
        </details>
      </section>

      <footer>
        <div>
          ATS Lab · based on HackerRank&apos;s open-source hiring-agent
          {visits !== null && (
            <>
              {' '}
              · <RollingNumber value={visits} /> total visits
            </>
          )}
        </div>
        <div className="footer-links">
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
