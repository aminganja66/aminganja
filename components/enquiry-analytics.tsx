'use client'

import { track } from '@vercel/analytics'
import { useEffect } from 'react'

// Only page names supplied by the site's metadata, never search terms or form values.
function pageName() {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  return canonical ? new URL(canonical.href).pathname : 'unknown'
}

function source() {
  if (!document.referrer) return 'direct-or-unknown'
  const url = new URL(document.referrer)
  if (url.origin === location.origin) return 'internal'
  return /^(www\.)?(google\.(com|co\.in|co\.uk|in)|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(url.hostname)
    ? 'search-referrer' : 'other-referrer'
}

let landing = ''
type EventName = 'contact_click' | 'contact_email_click' | 'contact_form_submitted'

export function recordEnquiry(name: EventName, url = new URL(location.href)) {
  const intent = url.searchParams.get('project') ?? ''
  try {
    track(name, {
      landing: landing || pageName(),
      page: pageName(),
      source: source(),
      project: ['advice', 'build', 'repair', 'web', 'support'].includes(intent) ? intent : 'general',
    })
  } catch {
    // A blocked analytics script must never turn a successful submission into a retry.
  }
}

export default function EnquiryAnalytics() {
  useEffect(() => {
    landing ||= pageName()
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]')
      if (!link) return
      if (link.protocol === 'mailto:') recordEnquiry('contact_email_click')
      else if (link.origin === location.origin && link.pathname === '/contact') {
        recordEnquiry('contact_click', new URL(link.href))
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
