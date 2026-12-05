/* Builds a real PDF in the "Jake's Resume" layout with clickable links. Runs in the browser. */
const W = 612, H = 792, M = 40, CW = W - 2 * M;

export async function buildJakePdf(d: any): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  let y = M + 6;
  const font = (st: string, sz: number) => { doc.setFont('times', st); doc.setFontSize(sz); };
  const ensure = (n: number) => { if (y + n > H - M + 8) { doc.addPage(); y = M; } };
  const tw = (t: string) => doc.getTextWidth(t);
  const link = (x: number, w: number, url: string) => { doc.setLineWidth(0.4); doc.line(x, y + 1.6, x + w, y + 1.6); doc.link(x, y - 9, w, 12, { url }); };
  // small caps: first letter of each word large, rest smaller capitals
  const sc = (t: string, big: number, x: number, draw: boolean) => {
    let cx = x;
    for (const w of t.split(/(\s+)/)) for (let i = 0; i < w.length; i++) { doc.setFontSize(i === 0 ? big : big * 0.8); const ch = w[i].toUpperCase(); if (draw) doc.text(ch, cx, y); cx += tw(ch); }
    return cx - x;
  };
  const row = (l: string, r: string, ls: string, rs: string, sz: number) => {
    ensure(sz + 4); font(ls, sz); doc.text(l || '', M, y); font(rs, sz); if (r) doc.text(r, W - M, y, { align: 'right' }); y += sz + 2.6;
  };
  const bullets = (arr: string[]) => {
    for (const b of arr || []) {
      font('normal', 9.8); const lines: string[] = doc.splitTextToSize(String(b), CW - 22);
      ensure(lines.length * 11.6 + 2); doc.text('•', M + 10, y);
      lines.forEach((ln, i) => doc.text(ln, M + 21, y + i * 11.6)); y += lines.length * 11.6 + 1.4;
    }
  };
  const section = (title: string) => {
    ensure(40); y += 7; font('normal', 12.5); sc(title, 12.5, M, true); y += 3.5; doc.setLineWidth(0.7); doc.line(M, y, W - M, y); y += 12;
  };

  // Header
  font('bold', 24); const nw = sc(d.name || 'Your Name', 24, 0, false); sc(d.name || 'Your Name', 24, (W - nw) / 2, true); y += 17;
  const segs: { t: string; url?: string }[] = [];
  if (d.phone) segs.push({ t: d.phone });
  if (d.email) segs.push({ t: d.email, url: 'mailto:' + d.email });
  for (const l of d.links || []) segs.push({ t: l.label, url: l.url });
  font('normal', 9.6);
  const sep = ' | ', total = segs.reduce((a, s, i) => a + tw(s.t) + (i ? tw(sep) : 0), 0);
  let cx = Math.max(M, (W - total) / 2);
  segs.forEach((s, i) => { if (i) { doc.text(sep, cx, y); cx += tw(sep); } doc.text(s.t, cx, y); if (s.url) link(cx, tw(s.t), s.url); cx += tw(s.t); });
  y += 6;

  if (d.summary) { section('Summary'); font('normal', 9.8); const ls: string[] = doc.splitTextToSize(d.summary, CW); ls.forEach(ln => { ensure(12); doc.text(ln, M, y); y += 11.8; }); }
  if (d.education?.length) { section('Education'); for (const e of d.education) { ensure(30); row(e.school, e.location, 'bold', 'normal', 10.5); row(e.degree, e.dates, 'italic', 'italic', 9.5); y += 1; } }
  if (d.experience?.length) {
    section('Experience');
    for (const e of d.experience) { ensure(40); row(e.title, e.dates, 'bold', 'normal', 10.5); row(e.org, e.location, 'italic', 'italic', 9.5); bullets(e.bullets); y += 2.5; }
  }
  if (d.projects?.length) {
    section('Projects');
    for (const p of d.projects) {
      ensure(36); let x = M; font('bold', 10.5); doc.text(p.name || '', x, y); x += tw(p.name || '');
      if (p.tech) { font('normal', 9.5); doc.text(' | ', x, y); x += tw(' | '); font('italic', 9.5); doc.text(p.tech, x, y); x += tw(p.tech); }
      font('normal', 9.5);
      for (const l of p.links || []) { doc.text('  ', x, y); x += tw('  '); doc.text(l.label, x, y); link(x, tw(l.label), l.url); x += tw(l.label); }
      if (p.dates) { font('normal', 10); doc.text(p.dates, W - M, y, { align: 'right' }); }
      y += 13; bullets(p.bullets); y += 2.5;
    }
  }
  if (d.skills?.length) {
    section('Technical Skills');
    for (const s of d.skills) {
      font('bold', 9.8); const lab = s.label + ': '; const lw = tw(lab); font('normal', 9.8);
      const ls: string[] = doc.splitTextToSize(String(s.items || ''), CW - lw); ensure(ls.length * 11.6 + 2);
      font('bold', 9.8); doc.text(lab, M, y); font('normal', 9.8); ls.forEach((ln, i) => doc.text(ln, M + lw, y + i * 11.6)); y += ls.length * 11.6 + 1.5;
    }
  }
  if (d.achievements?.length) { section('Achievements'); bullets(d.achievements); }
  return doc.output('blob');
}
