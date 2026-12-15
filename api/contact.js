// Vercel serverless function: receives contact-form inquiries and emails them
// to the business inbox through Resend (https://resend.com).
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY      required — enables the endpoint
//   CONTACT_TO_EMAIL    optional — inbox for inquiries (default fame@shinewoods.com)
//   CONTACT_FROM_EMAIL  optional — verified sender, e.g. "Sunshine Website <web@yourdomain.com>"
//                       (default: Resend's test sender, which can only deliver to
//                       the Resend account owner's own address)
//
// GET  /api/contact → { configured: boolean }   (the form uses this to decide
//                                                 whether to submit here)
// POST /api/contact → { ok: true } | { ok: false, error }

const LIMITS = { name: 120, email: 200, phone: 40, type: 120, message: 5000 }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[+()\-\s\d]{7,20}$/

// Best-effort rate limit per server instance: 5 inquiries / 10 minutes / IP.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function clean(body) {
  const v = {}
  for (const k of Object.keys(LIMITS)) v[k] = typeof body?.[k] === 'string' ? body[k].trim() : ''
  return v
}

function invalid(v) {
  if (v.name.length < 2 || v.name.length > LIMITS.name) return 'name'
  if (!emailRe.test(v.email) || v.email.length > LIMITS.email) return 'email'
  if (v.phone && (!phoneRe.test(v.phone) || v.phone.length > LIMITS.phone)) return 'phone'
  if (!v.type || v.type.length > LIMITS.type) return 'type'
  if (v.message.length < 10 || v.message.length > LIMITS.message) return 'message'
  return null
}

function limited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const key = process.env.RESEND_API_KEY

  if (req.method === 'GET') return res.status(200).json({ configured: Boolean(key) })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ ok: false, error: 'method_not_allowed' })
  }
  if (!key) return res.status(503).json({ ok: false, error: 'not_configured' })

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = {}
    }
  }

  // Spam trap: the hidden "website" field is only ever filled in by bots.
  if (body?.website) return res.status(200).json({ ok: true })

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown'
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'too_many_requests' })

  const v = clean(body)
  const bad = invalid(v)
  if (bad) return res.status(400).json({ ok: false, error: 'invalid', field: bad })

  const lang = typeof body?.lang === 'string' ? body.lang.slice(0, 8) : ''
  const rows = [
    ['Name', v.name],
    ['Email', v.email],
    ['Phone', v.phone || '—'],
    ['Inquiry type', v.type],
    ['Site language', lang || '—'],
  ]
  const text = `${rows.map(([k, x]) => `${k}: ${x}`).join('\n')}\n\nMessage:\n${v.message}\n`
  const html = `<h2 style="font-family:sans-serif">New website inquiry</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(([k, x]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k)}</td><td style="padding:4px 0">${esc(x)}</td></tr>`)
    .join('')}</table>
<p style="font-family:sans-serif;white-space:pre-wrap;margin-top:16px">${esc(v.message)}</p>`

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Sunshine Website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO_EMAIL || 'fame@shinewoods.com'],
        reply_to: v.email,
        subject: `Website inquiry: ${v.type} — ${v.name}`.slice(0, 180),
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text().catch(() => ''))
      return res.status(502).json({ ok: false, error: 'send_failed' })
    }
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact send failed', err)
    return res.status(502).json({ ok: false, error: 'send_failed' })
  }
}
