'use client'

import { useEffect, useId, useState, type FormEvent } from 'react'
import { createSignupForm, SIGNUP_MESSAGES, type SignupOutcome } from '@tamable/blog-kit/signup-form'
import site from '@/site.config'
import styles from './SignupForm.module.css'

const signup = createSignupForm('/api/newsletter')

// Shows only while signups are open for the site in Tamable, which it asks when the page opens.
export default function SignupForm() {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [outcome, setOutcome] = useState<SignupOutcome | null>(null)

  useEffect(() => {
    let here = true
    void signup.load().then(answer => here && setOpen(answer))
    return () => {
      here = false
    }
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setBusy(true)
    setOutcome(null)
    setOutcome(await signup.submit({ email: String(fields.get('email') ?? ''), website: String(fields.get('leave-empty') ?? '') }))
    setBusy(false)
  }

  if (!open) return null

  return (
    <section className={styles.signup} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>{site.newsletter.title}</h2>
      <p className={styles.text}>{site.newsletter.text}</p>
      {outcome !== 'sent' && (
        <form className={styles.form} onSubmit={submit}>
          <label className="visually-hidden" htmlFor={`${id}-email`}>Your email address</label>
          <input id={`${id}-email`} className={styles.email} name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
          {/* Only scripts fill this in. */}
          <span className="visually-hidden" aria-hidden="true">
            <input name="leave-empty" type="text" tabIndex={-1} autoComplete="off" />
          </span>
          <button className={styles.button} type="submit" disabled={busy}>{busy ? 'Sending…' : 'Subscribe'}</button>
        </form>
      )}
      <p className={styles.message} role="status">{outcome && SIGNUP_MESSAGES[outcome]}</p>
    </section>
  )
}
