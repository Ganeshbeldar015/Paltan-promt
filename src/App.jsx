import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import VantaBackground from './components/VantaBackground.jsx'
import { INITIAL_PROMPTS, SECTIONS, VANTA_EFFECTS } from './data/prompts.js'
import './App.css'

let lastStatusMessage = ''

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function legacyCopy(text) {
  const previousFocus = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
  document.body.append(field)
  field.select()
  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    field.remove()
    previousFocus?.focus?.({ preventScroll: true })
  }
}

function formatCount(count) {
  return count === 1 ? '1 prompt' : `${count} prompts`
}

function CopyIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M10.5 5.5V3.75A1.25 1.25 0 0 0 9.25 2.5h-5.5A1.25 1.25 0 0 0 2.5 3.75v5.5a1.25 1.25 0 0 0 1.25 1.25H5.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8.5 6.2 11.7 13 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ErrorIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 5.1v3.5M8 10.9v.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="4" y="3" width="2.75" height="10" rx="0.75" fill="currentColor" />
      <rect x="9.25" y="3" width="2.75" height="10" rx="0.75" fill="currentColor" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 3.25a.6.6 0 0 1 .92-.5l7.1 4.75a.6.6 0 0 1 0 1l-7.1 4.75a.6.6 0 0 1-.92-.5v-9.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function CopyButton({ title, targetRef }) {
  const [status, setStatus] = useState('idle')
  const [announcement, setAnnouncement] = useState('')
  const timerRef = useRef(0)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  async function handleCopy() {
    const text = targetRef.current?.innerText.trim() ?? ''
    if (!text) return

    let ok = true
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else if (!legacyCopy(text)) {
        ok = false
      }
    } catch {
      ok = legacyCopy(text)
    }

    clearTimeout(timerRef.current)
    setStatus(ok ? 'copied' : 'failed')

    let message = ok ? 'Copied' : 'Copy failed'
    if (message === lastStatusMessage) message += '\u00A0'
    lastStatusMessage = message

    setAnnouncement('')
    requestAnimationFrame(() => setAnnouncement(message))

    timerRef.current = window.setTimeout(() => {
      setStatus('idle')
      setAnnouncement('')
    }, 2000)
  }

  return (
    <span className="copy">
      <button
        type="button"
        className="btn btn-secondary copy-button"
        onClick={handleCopy}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
        aria-label={`Copy ${title}`}
      >
        {status === 'copied' ? (
          <CheckIcon />
        ) : status === 'failed' ? (
          <ErrorIcon />
        ) : (
          <CopyIcon />
        )}
        <span>Copy</span>
      </button>
      <span className="copy-tip" role="status">
        {announcement}
      </span>
    </span>
  )
}

function PromptRow({ prompt }) {
  const bodyRef = useRef(null)

  return (
    <li className="prompt-item">
      <div className="prompt-item-header">
        <div className="prompt-item-info">
          <h3 className="prompt-title">{prompt.title}</h3>
          {prompt.note ? <p className="prompt-note">{prompt.note}</p> : null}
        </div>
        <div className="prompt-actions">
          <CopyButton title={prompt.title} targetRef={bodyRef} />
        </div>
      </div>
      <pre className="prompt-pre" tabIndex={0}>
        <code ref={bodyRef}>{prompt.content}</code>
      </pre>
    </li>
  )
}

function VantaControls({ effect, onSelectEffect, vantaStatus }) {
  const current = VANTA_EFFECTS.find((item) => item.id === effect) ?? VANTA_EFFECTS[0]

  return (
    <div className="vanta-controls">
      <div className="vanta-chip-row" role="group" aria-label="Background animation effect">
        {VANTA_EFFECTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="btn vanta-chip"
            aria-pressed={effect === item.id}
            onClick={() => onSelectEffect(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="vanta-caption">
        {vantaStatus === 'fallback'
          ? 'WebGL is unavailable in this browser, showing the static light gradient.'
          : current.description}
      </p>
    </div>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('all')
  const [query, setQuery] = useState('')
  const [vantaEffect, setVantaEffect] = useState(() =>
    prefersReducedMotion() ? 'off' : 'fog',
  )
  const [bgPaused, setBgPaused] = useState(false)
  const [vantaStatus, setVantaStatus] = useState('static')
  const filterBtnRefs = useRef({})

  const handleStatusChange = useCallback((status) => {
    setVantaStatus(status)
  }, [])

  function handleSelectSection(sectionId) {
    setActiveSection(sectionId)
    filterBtnRefs.current[sectionId]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    })
  }

  function handleSelectEffect(nextEffect) {
    setVantaEffect(nextEffect)
    if (nextEffect !== 'off') {
      setBgPaused(false)
    }
  }

  function handleTogglePlayback() {
    if (vantaEffect === 'off') {
      setVantaEffect('fog')
      setBgPaused(false)
      return
    }
    setBgPaused((prev) => !prev)
  }

  const normalizedQuery = query.trim().toLowerCase()

  const promptsBySection = useMemo(() => {
    const grouped = Object.fromEntries(SECTIONS.map((section) => [section.id, []]))
    for (const prompt of INITIAL_PROMPTS) {
      if (!grouped[prompt.sectionId]) continue
      if (normalizedQuery) {
        const haystack = `${prompt.title} ${prompt.note ?? ''} ${prompt.content}`.toLowerCase()
        if (!haystack.includes(normalizedQuery)) continue
      }
      grouped[prompt.sectionId].push(prompt)
    }
    return grouped
  }, [normalizedQuery])

  const countsBySection = useMemo(() => {
    const counts = Object.fromEntries(SECTIONS.map((section) => [section.id, 0]))
    for (const prompt of INITIAL_PROMPTS) {
      if (counts[prompt.sectionId] !== undefined) {
        counts[prompt.sectionId] += 1
      }
    }
    return counts
  }, [])

  const visibleSections = useMemo(() => {
    const base =
      activeSection === 'all'
        ? SECTIONS
        : SECTIONS.filter((section) => section.id === activeSection)
    if (!normalizedQuery) return base
    return base.filter((section) => promptsBySection[section.id].length > 0)
  }, [activeSection, normalizedQuery, promptsBySection])

  const isAnimating = vantaEffect !== 'off' && !bgPaused && vantaStatus !== 'fallback'

  return (
    <>
      <VantaBackground
        effect={vantaEffect}
        paused={bgPaused}
        onStatusChange={handleStatusChange}
      />

      <div className="page">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to prompts
        </a>

        <header className="site-header">
          <div className="site-brand">
            <h1 className="site-title">Paltan Prompt</h1>
            <p className="site-description">
              Section-wise prompt workspace for building, reviewing, and polishing
              interfaces.
            </p>
          </div>

          {vantaStatus !== 'fallback' ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleTogglePlayback}
            >
              {isAnimating ? <PauseIcon /> : <PlayIcon />}
              <span>{isAnimating ? 'Pause background' : 'Play background'}</span>
            </button>
          ) : null}
        </header>

        <div className="workspace">
          <aside className="sidebar" aria-label="Sections">
            <div className="filter-bar" role="group" aria-label="Filter by section">
              <button
                ref={(el) => {
                  filterBtnRefs.current.all = el
                }}
                type="button"
                className="filter-btn"
                aria-pressed={activeSection === 'all'}
                onClick={() => handleSelectSection('all')}
              >
                <span>All sections</span>
                <span className="filter-count">{INITIAL_PROMPTS.length}</span>
              </button>

              <div className="sidebar-divider" aria-hidden="true" />

              {SECTIONS.map((section) => (
                <button
                  key={section.id}
                  ref={(el) => {
                    filterBtnRefs.current[section.id] = el
                  }}
                  type="button"
                  className="filter-btn"
                  aria-pressed={activeSection === section.id}
                  onClick={() => handleSelectSection(section.id)}
                >
                  <span>{section.label}</span>
                  <span className="filter-count">{countsBySection[section.id]}</span>
                </button>
              ))}
            </div>
          </aside>

          <main id="main-content" className="workspace-main" tabIndex={-1}>
            <div className="workspace-bar">
              <p className="workspace-summary">
                {activeSection === 'all'
                  ? `${SECTIONS.length} sections, ${formatCount(INITIAL_PROMPTS.length)}`
                  : `${SECTIONS.find((section) => section.id === activeSection)?.heading}, ${formatCount(
                      promptsBySection[activeSection]?.length ?? 0,
                    )}`}
              </p>

              {INITIAL_PROMPTS.length > 0 ? (
                <div className="search-field">
                  <label htmlFor="prompt-search" className="visually-hidden">
                    Search prompts
                  </label>
                  <input
                    id="prompt-search"
                    type="search"
                    className="search-input"
                    placeholder="Search prompts"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </div>
              ) : null}
            </div>

            {normalizedQuery && visibleSections.length === 0 ? (
              <div className="search-empty">
                <h2>No matching prompts</h2>
                <p>Nothing matched &ldquo;{query.trim()}&rdquo; in this view.</p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setQuery('')}
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div
                className={
                  activeSection === 'all'
                    ? 'sections-grid'
                    : 'sections-grid sections-grid--single'
                }
              >
                {visibleSections.map((section) => {
                  const items = promptsBySection[section.id]
                  const isSingle = activeSection !== 'all'
                  const isVanta = section.id === 'vanta'
                  const showPromptsInline =
                    items.length > 0 && (isSingle || Boolean(normalizedQuery))
                  const isWide = isSingle || isVanta || showPromptsInline

                  return (
                    <section
                      key={section.id}
                      id={`section-${section.id}`}
                      className={
                        isWide
                          ? 'prompt-section prompt-section--wide'
                          : 'prompt-section'
                      }
                    >
                      <div className="section-header">
                        <h2 className="section-heading">
                          {isSingle ? (
                            section.heading
                          ) : (
                            <button
                              type="button"
                              className="section-heading-btn"
                              onClick={() => handleSelectSection(section.id)}
                            >
                              {section.heading}
                            </button>
                          )}
                        </h2>
                        <span className="section-count">
                          {isWide ? formatCount(items.length) : items.length}
                        </span>
                      </div>

                      <p className="section-description">{section.description}</p>

                      {isVanta ? (
                        <VantaControls
                          effect={vantaEffect}
                          onSelectEffect={handleSelectEffect}
                          vantaStatus={vantaStatus}
                        />
                      ) : null}

                      {showPromptsInline ? (
                        <ul className="prompt-list">
                          {items.map((prompt) => (
                            <PromptRow key={prompt.id} prompt={prompt} />
                          ))}
                        </ul>
                      ) : items.length > 0 ? (
                        <div
                          className={
                            isVanta
                              ? 'section-tile-footer section-tile-footer--band'
                              : 'section-tile-footer'
                          }
                        >
                          <span className="section-status">
                            {formatCount(items.length)} ready
                          </span>
                          <button
                            type="button"
                            className={
                              isVanta
                                ? 'btn btn-secondary'
                                : 'btn btn-secondary btn-compact'
                            }
                            onClick={() => handleSelectSection(section.id)}
                          >
                            View prompts
                          </button>
                        </div>
                      ) : isSingle ? (
                        <div className="empty-slot">
                          <p className="empty-copy">
                            No prompts in {section.label} yet. Hardcoded prompts for
                            this section go in <code>src/data/prompts.js</code>.
                          </p>
                        </div>
                      ) : (
                        <div className="section-tile-footer">
                          <span className="section-status">Ready for prompts</span>
                        </div>
                      )}
                    </section>
                  )
                })}
              </div>
            )}
          </main>
        </div>

        <footer className="site-footer">
          <p>
            Prompts are hardcoded in <code>src/data/prompts.js</code>. Background
            effects run with Vanta.js and fall back to a static light gradient.
          </p>
        </footer>
      </div>
    </>
  )
}
