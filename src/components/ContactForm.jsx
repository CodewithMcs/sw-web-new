import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Loader2, Send } from 'lucide-react'

const inquiryTypes = [
  'Casting requirement',
  'Talent registration',
  'Brand collaboration',
  'Celebrity coordination',
  'Event appearance',
  'Other',
]

const empty = { name: '', email: '', phone: '', type: '', message: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[+()\-\s\d]{7,20}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  else if (v.name.trim().length < 2) e.name = 'Name looks too short.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !phoneRe.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.type) e.type = 'Please choose an inquiry type.'
  if (!v.message.trim()) e.message = 'Please add a short message.'
  else if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label} {required ? <span className="text-accent">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs font-medium text-[#d94673]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (err) =>
  `w-full rounded-2xl border bg-mist/60 px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-muted/70 transition focus:bg-white focus:outline-none focus:ring-4 ${
    err ? 'border-[#f2a3bc] focus:ring-[#ffe0ea]' : 'border-ink/[0.08] focus:border-accent/50 focus:ring-lavender'
  }`

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const update = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus()
      return
    }
    // Frontend-only demo: nothing is sent anywhere.
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setValues(empty)
    }, 1400)
  }

  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `cf-${k}-error` : undefined })

  return (
    <div className="relative rounded-[2rem] border border-white bg-white/85 p-6 shadow-float backdrop-blur-xl sm:p-9">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
          >
            <span className="grid size-20 place-items-center rounded-full bg-gradient-to-br from-lavender to-sky shadow-lift">
              <CheckCircle2 className="size-10 text-accent" />
            </span>
            <h3 className="mt-6 font-display text-3xl font-medium">Thank you!</h3>
            <p className="mt-3 max-w-sm text-muted">
              Your details passed validation. This is a demo form, so your message has not been sent — please
              reach out on Instagram or WhatsApp to connect directly.
            </p>
            <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-7">
              Send another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-name" label="Full Name" required error={errors.name}>
                <input id="cf-name" name="name" autoComplete="name" placeholder="Your full name" value={values.name} onChange={update('name')} className={inputCls(errors.name)} {...aria('name')} />
              </Field>
              <Field id="cf-email" label="Email Address" required error={errors.email}>
                <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@email.com" value={values.email} onChange={update('email')} className={inputCls(errors.email)} {...aria('email')} />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-phone" label="Phone Number" error={errors.phone}>
                <input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 00000 00000" value={values.phone} onChange={update('phone')} className={inputCls(errors.phone)} {...aria('phone')} />
              </Field>
              <Field id="cf-type" label="Inquiry Type" required error={errors.type}>
                <div className="relative">
                  <select id="cf-type" name="type" value={values.type} onChange={update('type')} className={`${inputCls(errors.type)} appearance-none pr-10 ${values.type ? '' : 'text-muted/80'}`} {...aria('type')}>
                    <option value="" disabled>Select an option</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t} className="text-ink">{t}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
                </div>
              </Field>
            </div>
            <Field id="cf-message" label="Message" required error={errors.message}>
              <textarea id="cf-message" name="message" rows={5} placeholder="Tell us about your project, role or idea…" value={values.message} onChange={update('message')} className={`${inputCls(errors.message)} resize-none`} {...aria('message')} />
            </Field>

            <button type="submit" disabled={status === 'loading'} className="btn-primary h-14 w-full text-[0.95rem] disabled:cursor-wait disabled:opacity-80">
              {status === 'loading' ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send Inquiry <Send className="size-4" />
                </>
              )}
            </button>
            <p className="text-center text-xs text-muted">
              Demo form — submissions are validated in your browser only and are not sent.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
