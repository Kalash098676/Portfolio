import { useState } from 'react'
import { Check, Copy, Download, Send } from 'lucide-react'
import SocialLinks from '../components/SocialLinks.jsx'
import { contact, profile } from '../data/portfolio.js'

const MESSAGES = {
  sending: 'Sending your message…',
  sent: 'Message sent. Thank you, I will reply soon.',
  mail: `Your email app should now be open with the message ready to send. If nothing opened, write to ${contact.email}.`,
  error: `The message could not be sent. Please try again or write to ${contact.email}.`,
}

const RULES = {
  name: (v) => (v.length < 2 ? 'Enter your name.' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, such as name@example.com.'),
  message: (v) => (v.length < 10 ? 'Write a message of at least 10 characters.' : ''),
}

function Field({ name, label, error, as: Tag = 'input', ...props }) {
  return (
    <div className="field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <Tag id={`contact-${name}`} name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} required {...props} />
      {error && <p id={`${name}-error`} className="field__error">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(Object.keys(RULES).map((key) => [key, String(data.get(key)).trim()]))
    const found = Object.fromEntries(Object.entries(RULES).map(([key, rule]) => [key, rule(values[key])]).filter(([, message]) => message))
    setErrors(found)
    setStatus('')
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()
    if (data.get('_gotcha')) return // Filled in by bots only.

    if (!contact.formEndpoint) {
      const subject = `Portfolio message from ${values.name}`
      const body = `${values.message}\n\n${values.name}\n${values.email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(contact.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(response.statusText)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  // Once a field shows an error, it is checked again while the visitor types.
  const recheck = ({ target: { name, value } }) => errors[name] && setErrors({ ...errors, [name]: RULES[name](value.trim()) })

  const copy = async () => {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="section container contact" aria-labelledby="contact-title">
      <div className="contact__text">
        <h2 id="contact-title" data-reveal>Open a channel</h2>
        <p className="lead" data-reveal>I am open to full-stack development roles, software engineering internships and data analytics projects.</p>
        <div className="contact__email" data-reveal>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <button type="button" className="icon-button" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</button>
        </div>
        <div className="contact__links" data-reveal>
          <SocialLinks />
          <a className="button button--small" href={profile.resume} download><Download size={16} aria-hidden="true" /> Resume</a>
        </div>
      </div>
      <form className="contact__form panel" onSubmit={submit} onChange={recheck} noValidate data-reveal>
        <Field name="name" label="Name" autoComplete="name" error={errors.name} />
        <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
        <Field name="message" label="Message" as="textarea" rows="5" error={errors.message} />
        <input className="sr-only" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" className="button button--primary" disabled={status === 'sending'}>Send Message <Send size={18} aria-hidden="true" /></button>
        <p className="contact__status" role="status">{MESSAGES[status]}</p>
      </form>
    </section>
  )
}
