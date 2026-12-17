'use client'

import { useEffect, useState, type ReactNode } from 'react'

type TabId = 'womens-health' | 'startup-mvp'

const tabs: { id: TabId; label: string }[] = [
  { id: 'womens-health', label: "Women's health apps" },
  { id: 'startup-mvp', label: 'Startup MVPs' },
]

// Both panels are rendered into the page HTML. The inactive one is only hidden, so search engines still read it
// and /process#startup-mvp opens the MVP tab directly.
export default function ProcessTabs({
  womensHealth,
  startupMvp,
}: {
  womensHealth: ReactNode
  startupMvp: ReactNode
}) {
  const [active, setActive] = useState<TabId>('womens-health')

  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash === 'startup-mvp' || hash === 'womens-health') setActive(hash)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const select = (id: TabId) => {
    setActive(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a project type"
        className="mb-10 inline-flex w-full sm:w-auto rounded-full border border-white/10 bg-white/[0.03] p-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => select(tab.id)}
            className={`flex-1 sm:flex-none rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
              active === tab.id ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-womens-health" aria-labelledby="tab-womens-health" hidden={active !== 'womens-health'}>
        {womensHealth}
      </div>
      <div role="tabpanel" id="panel-startup-mvp" aria-labelledby="tab-startup-mvp" hidden={active !== 'startup-mvp'}>
        {startupMvp}
      </div>
    </div>
  )
}
