// Standalone IndexNow ping script (run manually after deploys: `node scripts/ping-indexnow.mjs`)
const HOST = 'hackerrank-ats-evaluator.vercel.app';
const KEY = '4e8b7a2c9d1f4a3b8c6e5d2a1f9b0c7e';
const URLS = [
  `https://${HOST}/`,
  `https://${HOST}/hackerrank-ats-resume-checker`,
  `https://${HOST}/ats-score-checker`,
  `https://${HOST}/what-is-a-good-ats-score`,
  `https://${HOST}/how-the-score-works`,
  `https://${HOST}/ats-friendly-resume-format`,
  `https://${HOST}/jakes-resume-converter-guide`,
  `https://${HOST}/how-ats-works`,
];

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: URLS,
  }),
});

console.log('IndexNow status:', res.status, await res.text());
