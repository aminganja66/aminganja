'use client'

import { CircleCheck } from 'lucide-react'
import { Button } from '@astryxdesign/core/Button'
import { Theme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { useEffect, useState } from 'react'
import { recordEnquiry } from './enquiry-analytics'
import { CONTACT_EMAIL } from '@/lib/site'

const inputClass =
  'w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-colors'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const prompts: Record<string, string> = {
      build: 'My customers need to … Today they have to …',
      repair: 'When I try to … I expect … Instead, what happens is …',
      web: 'This page is for … They need to view or update …',
      support: 'I need help keeping … running. The main issue is …',
    }
    const key = new URLSearchParams(window.location.search).get('project') || ''
    if (Object.hasOwn(prompts, key))
      setFormData((f) => (f.message ? f : { ...f, message: prompts[key] }))
  }, [])
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error('failed')
      if (!formData.website) recordEnquiry('contact_form_submitted')
      setStatus('sent')
      setFormData({ name: '', email: '', message: '', website: '' })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="text-center py-16" role="status">
        <CircleCheck
          className="mx-auto mb-2"
          size={18}
          strokeWidth={1.5}
          aria-hidden
        />
        <h2 className="text-xl font-semibold text-white mb-2">Message sent</h2>
        <p className="text-gray-400">
          Thanks, I received your note and will reply by email.
        </p>
      </div>
    )
  }

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Message from ${formData.name || 'the website'}`)}&body=${encodeURIComponent(formData.message)}`

  return (
    <form
      aria-busy={status === 'sending'}
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-gray-300 mb-2"
        >
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          required
          pattern=".*\S.*"
          maxLength={120}
          className={inputClass}
        />
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-semibold text-gray-300 mb-2"
        >
          Email address
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          required
          maxLength={200}
          className={inputClass}
        />
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-gray-300 mb-2"
        >
          What would you like help with?
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          aria-describedby="message-help"
          onInput={(e) =>
            e.currentTarget.setCustomValidity(
              e.currentTarget.value.trim().length < 10
                ? 'Please write at least 10 characters.'
                : '',
            )
          }
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="For example, I take bookings by phone. Could customers book online instead?"
        />
        <span id="message-help" className="text-sm">
          At least 10 characters
        </span>
      </div>
      {/* Spam trap: hidden from people, visible to bots */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-300">
          Your message didn&apos;t go through. Please try again, or{' '}
          <a
            href={mailto}
            className="underline underline-offset-2 hover:text-white"
          >
            email {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
      <Theme theme={neutralTheme}>
        <Button
          type="submit"
          variant="primary"
          width="100%"
          isDisabled={status === 'sending'}
          label={status === 'sending' ? 'Sending…' : 'Send message'}
        />
      </Theme>
      <p className="text-xs text-gray-500 text-center">
        I use your details only to reply to you.{' '}
        <a
          href="/privacy"
          className="underline underline-offset-2 hover:text-white"
        >
          Privacy policy
        </a>
      </p>
    </form>
  )
}
