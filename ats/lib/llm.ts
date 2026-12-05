export async function llmJson(system: string, user: string) {
  const gk = process.env.GEMINI_API_KEY, ok = process.env.OPENAI_API_KEY, ak = process.env.ANTHROPIC_API_KEY;
  const p = process.env.LLM_PROVIDER || (gk ? 'gemini' : ok ? 'openai' : ak ? 'anthropic' : '');
  const cfg: any = ({
    gemini: { u: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', k: gk, m: 'gemini-2.5-flash' },
    openai: { u: 'https://api.openai.com/v1/chat/completions', k: ok, m: 'gpt-4o-mini' },
    anthropic: { u: 'https://api.anthropic.com/v1/chat/completions', k: ak, m: 'claude-haiku-4-5' },
  } as any)[p];
  if (!cfg?.k) return null;
  const body: any = { model: process.env.LLM_MODEL || cfg.m, temperature: 0, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] };
  if (p !== 'anthropic') body.response_format = { type: 'json_object' };
  const r = await fetch(cfg.u, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + cfg.k }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('LLM ' + r.status + ': ' + (await r.text()).slice(0, 160));
  const c: string = (await r.json()).choices[0].message.content;
  return JSON.parse(c.slice(c.indexOf('{'), c.lastIndexOf('}') + 1));
}
