import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, CircleAlert, Loader2, Mail, RotateCcw } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { site, whatsappHref } from '../data/site'
import { useI18n } from '../i18n'

const empty = { name: '', email: '', phone: '', type: '', message: '', website: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[+()\-\s\d]{7,20}$/

function validate(v, m) {
  const e = {}
  if (!v.name.trim()) e.name = m.name
  else if (v.name.trim().length < 2) e.name = m.nameShort
  if (!v.email.trim()) e.email = m.email
  else if (!emailRe.test(v.email.trim())) e.email = m.emailBad
  if (v.phone.trim() && !phoneRe.test(v.phone.trim())) e.phone = m.phoneBad
  if (!v.type) e.type = m.type
  if (!v.message.trim()) e.message = m.message
  else if (v.message.trim().length < 10) e.message = m.messageShort
  return e
}

function Field({ id, label, required, error, children }) {
  const { t } = useI18n()
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label} {required ? <span className="text-accent">*</span> : <span className="font-normal text-muted">{t.form.optional}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs font-medium text-[#ff8fa8]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-2xl border bg-stage/60 px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted/70 transition focus:bg-surface focus:outline-none focus:ring-4 ${
    err ? 'border-[#ff8fa8]/70 focus:ring-[#ff8fa8]/20' : 'border-white/10 focus:border-gold/60 focus:ring-gold/15'
  }`

/**
 * Inquiry form. There is no server for this site, so a valid inquiry is
 * delivered through the business's own verified channels: it opens WhatsApp
 * (site.whatsappNumber) or the visitor's email app (site.email) with every
 * detail filled in, and the visitor presses send there. See README → "Contact
 * form" for adding a server-side email service later.
 */
export default function ContactForm() {
  const { t } = useI18n()
  const f = t.form
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | opening | sent | error
  const [result, setResult] = useState(null) // { channel, href }
  const lock = useRef(0)

  const update = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: validate(next, f.errors)[k] }))
  }

  const compose = (v) =>
    [
      f.subject,
      '',
      `${f.name}: ${v.name.trim()}`,
      `${f.email}: ${v.email.trim()}`,
      v.phone.trim() ? `${f.phone}: ${v.phone.trim()}` : null,
      `${f.type}: ${v.type}`,
      '',
      `${f.message}:`,
      v.message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n')

  const onSubmit = (e) => {
    e.preventDefault()
    // Ignore double clicks / repeat submits for a few seconds.
    if (status === 'opening' || Date.now() - lock.current < 4000) return
    const found = validate(values, f.errors)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus()
      return
    }
    lock.current = Date.now()
    const channel = e.nativeEvent.submitter?.value === 'email' ? 'email' : 'whatsapp'

    // Spam trap: real visitors never see or fill the "website" field.
    if (values.website) {
      setResult({ channel, href: '' })
      setStatus('sent')
      return
    }

    const text = compose(values)
    const href =
      channel === 'email'
        ? `mailto:${site.email}?subject=${encodeURIComponent(`${f.subject} — ${values.type}`)}&body=${encodeURIComponent(text)}`
        : whatsappHref(text)
    setResult({ channel, href })
    setStatus('opening')

    if (channel === 'email') {
      window.location.href = href
    } else {
      const win = window.open(href, '_blank')
      if (!win) {
        setStatus('error')
        return
      }
      win.opener = null
    }
    setTimeout(() => setStatus('sent'), 700)
  }

  const reset = () => {
    setValues(empty)
    setResult(null)
    setStatus('idle')
    lock.current = 0
  }

  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `cf-${k}-error` : undefined })
  const busy = status === 'opening'

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-surface/80 p-6 shadow-float backdrop-blur-xl sm:p-9">
      <AnimatePresence mode="wait">
        {status === 'sent' || status === 'error' ? (
          <motion.div
            key={status}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            role={status === 'error' ? 'alert' : 'status'}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
          >
            <span
              className={`grid size-20 place-items-center rounded-full border ${
                status === 'error' ? 'border-[#ff8fa8]/40 bg-[#ff8fa8]/10 text-[#ff8fa8]' : 'border-gold/40 bg-gold/10 text-gold'
              }`}
            >
              {status === 'error' ? <CircleAlert aria-hidden className="size-10" /> : <CheckCircle2 aria-hidden className="size-10" />}
            </span>
            <h3 className="mt-6 font-display text-4xl tracking-wide">{status === 'error' ? f.errorTitle : f.thanks}</h3>
            <p className="mt-3 max-w-sm text-muted">
              {status === 'error' ? f.errorText : result?.channel === 'email' ? f.thanksEmail : f.thanksWhatsapp}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {result?.href && (
                <a
                  href={result.href}
                  {...(result.channel === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() => setStatus('sent')}
                  className="btn-primary"
                >
                  {result.channel === 'email' ? <Mail aria-hidden className="size-4" /> : <FaWhatsapp aria-hidden className="size-4" />}
                  {status === 'error' ? f.retry : result.channel === 'email' ? f.sendEmail : f.sendWhatsapp}
                </a>
              )}
              <button type="button" onClick={reset} className="btn-ghost">
                <RotateCcw aria-hidden className="size-4" /> {f.again}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            aria-busy={busy}
            className="grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-name" label={f.name} required error={errors.name}>
                <input id="cf-name" name="name" autoComplete="name" placeholder={f.namePh} value={values.name} onChange={update('name')} className={inputCls(errors.name)} {...aria('name')} />
              </Field>
              <Field id="cf-email" label={f.email} required error={errors.email}>
                <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@email.com" value={values.email} onChange={update('email')} className={inputCls(errors.email)} {...aria('email')} />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-phone" label={f.phone} error={errors.phone}>
                <input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+00 00000 00000" value={values.phone} onChange={update('phone')} className={inputCls(errors.phone)} {...aria('phone')} />
              </Field>
              <Field id="cf-type" label={f.type} required error={errors.type}>
                <div className="relative">
                  <select id="cf-type" name="type" value={values.type} onChange={update('type')} className={`${inputCls(errors.type)} appearance-none pr-10 ${values.type ? '' : 'text-muted'}`} {...aria('type')}>
                    <option value="" disabled>{f.typePh}</option>
                    {f.types.map((x) => (
                      <option key={x} value={x} className="bg-surface text-ink">{x}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
                </div>
              </Field>
            </div>
            <Field id="cf-message" label={f.message} required error={errors.message}>
              <textarea id="cf-message" name="message" rows={5} placeholder={f.messagePh} value={values.message} onChange={update('message')} className={`${inputCls(errors.message)} resize-none`} {...aria('message')} />
            </Field>

            {/* Spam trap, hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="cf-website">Website</label>
              <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button type="submit" name="channel" value="whatsapp" disabled={busy} className="btn-primary h-14 w-full text-[0.95rem] disabled:cursor-wait disabled:opacity-80">
                {busy && result?.channel === 'whatsapp' ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <FaWhatsapp aria-hidden className="size-4" />}
                {busy && result?.channel === 'whatsapp' ? f.opening : f.sendWhatsapp}
              </button>
              <button type="submit" name="channel" value="email" disabled={busy} className="btn-ghost h-14 w-full text-[0.95rem] disabled:cursor-wait disabled:opacity-80">
                {busy && result?.channel === 'email' ? <Loader2 aria-hidden className="size-4 animate-spin" /> : <Mail aria-hidden className="size-4" />}
                {busy && result?.channel === 'email' ? f.opening : f.sendEmail}
              </button>
            </div>
            <p className="text-center text-xs leading-relaxed text-muted">{f.note}</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
