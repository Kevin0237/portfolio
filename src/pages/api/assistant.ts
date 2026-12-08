import type { APIRoute } from 'astro';
import { buildKnowledge, SYSTEM_RULES } from '../../lib/knowledge';

export const prerender = false;

const KNOWLEDGE = buildKnowledge();
const MAX_Q = 500;
const MAX_TURNS = 6;

// Limite simple par adresse IP (par instance serveur) : 12 questions toutes les 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 12;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const key = import.meta.env.GEMINI_API_KEY ?? process.env.GEMINI_API_KEY;
  const model = import.meta.env.GEMINI_MODEL ?? process.env.GEMINI_MODEL ?? 'gemini-flash-latest';
  if (!key) return json({ error: 'not_configured' }, 503);

  let payload: { question?: unknown; history?: unknown };
  try { payload = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const question = typeof payload.question === 'string' ? payload.question.trim().slice(0, MAX_Q) : '';
  if (!question) return json({ error: 'bad_request' }, 400);
  if (limited(clientAddress ?? 'unknown')) return json({ error: 'rate_limited' }, 429);

  const history = Array.isArray(payload.history) ? payload.history.slice(-MAX_TURNS) : [];
  const contents = history
    .filter((h): h is { role: string; text: string } => !!h && typeof h.text === 'string' && (h.role === 'user' || h.role === 'model'))
    .map((h) => ({ role: h.role, parts: [{ text: h.text.slice(0, 1200) }] }));
  contents.push({ role: 'user', parts: [{ text: question }] });

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: `${SYSTEM_RULES}\n\nFICHE :\n${KNOWLEDGE}` }] },
        contents,
        generationConfig: { maxOutputTokens: 400, temperature: 0.3 },
      }),
    });
    if (!res.ok) return json({ error: 'upstream' }, 502);
    const data = await res.json();
    const answer = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('').trim();
    if (!answer) return json({ error: 'empty' }, 502);
    return json({ answer });
  } catch {
    return json({ error: 'upstream' }, 502);
  }
};
