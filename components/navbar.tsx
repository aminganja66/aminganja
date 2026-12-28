'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
export default function Navbar() {
  const path = usePathname(),
    [open, set] = useState(false),
    trigger = useRef<HTMLButtonElement>(null)
  function close() {
    if (open) {
      set(false)
      trigger.current?.focus()
    }
  }
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false)
      }}
    >
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={close}>
          <span className="initials" aria-hidden="true">
            AG
          </span>
          <span className="sr-only">Amin Ganja, home</span>
        </Link>
        <Link
          href="/contact"
          className="action"
          onClick={close}
        >
          <span className="wide-label">Let’s talk</span>
          <span className="short-label">Contact</span>
          <ArrowUpRight size={17} aria-hidden />
        </Link>
        <button
          ref={trigger}
          aria-expanded={open}
          aria-controls="routes"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => (open ? close() : set(true))}
        >
          {open ? (
            <X size={18} strokeWidth={1.5} aria-hidden />
          ) : (
            <Menu size={18} strokeWidth={1.5} aria-hidden />
          )}
        </button>
        <nav id="routes" className={open ? 'shown' : ''}>
          {[
            ['About', '/#about'],
            ['My work', '/work'],
            ['Services', '/services'],
            ['Process & pricing', '/process'],
            ['Blog', '/blog'],
          ].map(([label, url]) => (
            <Link
              key={url}
              href={url}
              onClick={close}
              aria-current={
                path === url || path.startsWith(url + '/') ? 'page' : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
