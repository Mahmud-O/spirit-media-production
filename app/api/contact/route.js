// Contact form endpoint (replaces the old contact.php).
// Validates and logs the inquiry. Wire this to an email service
// (e.g. Resend, SendGrid, SMTP via nodemailer) before going live.

const MAX_BODY = 64 * 1024;            // 64 KB is far more than the form needs
const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const ISSUES = new Set(['general', 'feedback']);
const LANGS = new Set(['en', 'ar']);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort in-memory rate limit. On a single Node instance this blocks
// bursts; behind a CDN/serverless fleet, move the counter to shared storage.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map();

function clientIp(req) {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req) {
  try {
    const type = req.headers.get('content-type') || '';
    if (!/^multipart\/form-data|^application\/x-www-form-urlencoded/i.test(type)) {
      return json({ ok: false, error: 'Unsupported content type.' }, 415);
    }

    const length = Number(req.headers.get('content-length') || 0);
    if (length > MAX_BODY) {
      return json({ ok: false, error: 'Message is too large.' }, 413);
    }

    const ip = clientIp(req);
    if (rateLimited(ip)) {
      return json({ ok: false, error: 'Too many messages. Please try again later.' }, 429);
    }

    let fd;
    try {
      fd = await req.formData();
    } catch {
      return json({ ok: false, error: 'Could not read the form.' }, 400);
    }

    // Honeypot: bots fill the hidden "company" field, humans never see it.
    if (fd.get('company')) {
      return json({ ok: true });
    }

    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    const issueRaw = String(fd.get('issue') || 'general').trim();
    const langRaw = String(fd.get('lang') || 'en').trim();
    const issue = ISSUES.has(issueRaw) ? issueRaw : 'general';
    const lang = LANGS.has(langRaw) ? langRaw : 'en';

    if (!name || !email || !message) {
      return json({ ok: false, error: lang === 'ar' ? 'حقول ناقصة.' : 'Missing fields.' }, 400);
    }
    if (name.length > MAX_NAME || email.length > MAX_EMAIL || message.length > MAX_MESSAGE) {
      return json({ ok: false, error: 'One or more fields are too long.' }, 400);
    }
    if (!EMAIL.test(email)) {
      return json({ ok: false, error: lang === 'ar' ? 'بريد إلكتروني غير صالح.' : 'Invalid email address.' }, 400);
    }

    // Optional timing check: the script stamps the form on load, so a value
    // that is minutes old or missing means the submit did not come from the
    // page. Kept lenient so a JS-less client is not silently rejected.
    const ts = Number(fd.get('ts'));
    if (Number.isFinite(ts) && ts > 0) {
      const age = Date.now() - ts;
      if (age < 1500 || age > 24 * 60 * 60 * 1000) {
        return json({ ok: true });
      }
    }

    // Do not log the message body or the sender's address: keep only what
    // operations needs to know that a valid inquiry arrived.
    console.log('[contact]', JSON.stringify({ issue, lang, nameLength: name.length, at: new Date().toISOString() }));

    return json({ ok: true });
  } catch {
    return json({ ok: false, error: 'Server error' }, 500);
  }
}
