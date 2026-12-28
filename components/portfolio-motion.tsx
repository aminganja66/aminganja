'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

function startMotion(main: HTMLElement) {
  const portrait = main.querySelector<HTMLElement>('.headshot img')
  const hero = main.querySelector<HTMLElement>('.portrait-hero')
  const intro = Array.from(main.querySelectorAll<HTMLElement>(
    '.hello, .pitch, .hand-note, .intro h1, article h1'
  )).filter(el => el.getBoundingClientRect().top < innerHeight).map((el, i) =>
    el.animate([
      { translate: '0 18px', opacity: .55 },
      { translate: '0 0', opacity: 1 },
    ], { duration: 800, delay: i * 85, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })
  )

  const targets = Array.from(main.querySelectorAll<HTMLElement>(
    'h2, .intro-note, .skills, .service-body, .project-image, .journey-photo, .career li, .journey li, .rows > a, .contact-type'
  )).map(el => ({
    el,
    image: el.matches('.project-image, .journey-photo') ? el.querySelector('img') : null,
    offset: 0,
    progress: 1,
  }))

  let frame = 0
  let last = 0
  let scroll = window.scrollY
  let x = 0, y = 0, aimX = 0, aimY = 0
  const fine = matchMedia('(hover: hover) and (pointer: fine)')

  function render(now: number) {
    frame = 0
    const dt = Math.min(64, now - last)
    last = now
    const ease = 1 - Math.exp(-dt / 145)
    scroll += (window.scrollY - scroll) * ease
    x += (aimX - x) * ease
    y += (aimY - y) * ease
    const lag = window.scrollY - scroll
    const height = window.innerHeight
    // Read layout before writing styles. Remove our own previous translation
    // so the reveal is reversible and its threshold never drifts.
    const tops = targets.map(t => t.el.getBoundingClientRect().top - t.offset)
    const heroTop = hero?.getBoundingClientRect().top
    if (portrait && heroTop !== undefined && heroTop > -height * 1.5) {
      const depth = clamp((scroll - window.scrollY - heroTop) / height)
      portrait.style.translate = x * 8 + 'px ' + (y * 5 + depth * 42) + 'px'
      portrait.style.scale = String(1 + depth * .09 + Math.abs(x) * .014)
    }

    targets.forEach((t, i) => {
      const top = tops[i]
      const distance = Math.min(height * .3, 260)
      // Limit scroll lag during quick jumps and anchor navigation.
      const raw = clamp((height - top - Math.min(distance * .45, Math.max(0, lag))) / distance)
      const p = t.el.matches(':focus-within, a:focus-visible *') ? 1 : raw * raw * (3 - 2 * raw)
      if (p === t.progress) return
      t.progress = p
      const style = t.el.style
      if (t.image) {
        style.clipPath = p === 1 ? '' : 'circle(' + (12 + 60 * p) + '% at 50% 50%)'
        t.image.style.scale = p === 1 ? '' : String(1.14 - .14 * p)
      } else {
        t.offset = (1 - p) * 30
        style.translate = p === 1 ? '' : '0 ' + t.offset + 'px'
        style.opacity = p === 1 ? '' : String(.25 + .75 * p)
      }
    })
    if (Math.abs(lag) > .1 || Math.abs(x - aimX) + Math.abs(y - aimY) > .001) wake()
  }

  function wake() {
    if (!frame) frame = requestAnimationFrame(render)
  }
  function move(event: PointerEvent) {
    if (!fine.matches || event.pointerType !== 'mouse') return
    aimX = event.clientX / innerWidth * 2 - 1
    aimY = event.clientY / innerHeight * 2 - 1
    wake()
  }
  function reset() {
    aimX = aimY = 0
    wake()
  }

  const observer = new ResizeObserver(wake)
  observer.observe(main)
  window.addEventListener('scroll', wake, { passive: true })
  window.addEventListener('resize', wake)
  main.addEventListener('focusin', wake)
  hero?.addEventListener('pointermove', move)
  hero?.addEventListener('pointerleave', reset)
  wake()
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    window.removeEventListener('scroll', wake)
    window.removeEventListener('resize', wake)
    main.removeEventListener('focusin', wake)
    hero?.removeEventListener('pointermove', move)
    hero?.removeEventListener('pointerleave', reset)
    intro.forEach(animation => animation.cancel())
    for (const { el, image } of targets) {
      if (image) el.style.clipPath = image.style.scale = ''
      else el.style.translate = el.style.opacity = ''
    }
    if (portrait) portrait.style.translate = portrait.style.scale = ''
  }
}

export default function PortfolioMotion() {
  const path = usePathname()
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let stop: (() => void) | undefined
    function sync() {
      stop?.()
      const main = document.querySelector<HTMLElement>('main')
      stop = main && !reduced.matches ? startMotion(main) : undefined
    }
    sync()
    reduced.addEventListener('change', sync)
    return () => {
      reduced.removeEventListener('change', sync)
      stop?.()
    }
  }, [path])
  return null
}
