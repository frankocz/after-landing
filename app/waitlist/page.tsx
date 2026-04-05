'use client'

import { useState } from 'react'

export default function WaitlistPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    try {
      const existing = JSON.parse(localStorage.getItem('after_waitlist') || '[]')
      localStorage.setItem('after_waitlist', JSON.stringify([...existing, trimmed]))
    } catch {}
    setSubmitted(true)
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#F5F2EC',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif',
        padding: '40px 24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
          width: '100%',
          maxWidth: '400px',
          textAlign: 'center',
        }}
      >
        {/* Wordmark */}
        <a
          href="/"
          style={{
            fontSize: '11px',
            letterSpacing: '0.5em',
            textTransform: 'uppercase',
            color: '#1a1a1a',
            fontWeight: 500,
            textDecoration: 'none',
          }}
        >
          AFTER
        </a>

        {/* Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 200,
              letterSpacing: '0.08em',
              color: '#1a1a1a',
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            get early access.
          </h1>
          <p
            style={{
              fontSize: '13px',
              color: '#888',
              letterSpacing: '0.06em',
              fontWeight: 300,
              margin: 0,
            }}
          >
            be first when we launch.
          </p>
        </div>

        {/* Form or confirmation */}
        {submitted ? (
          <p
            style={{
              fontSize: '13px',
              color: '#888',
              letterSpacing: '0.08em',
              fontWeight: 300,
            }}
          >
            you&rsquo;re on the list. we&rsquo;ll be in touch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{
                width: '100%',
                padding: '14px 20px',
                background: '#fff',
                border: '1px solid rgba(26,26,26,0.1)',
                borderRadius: '9999px',
                fontSize: '14px',
                color: '#1a1a1a',
                letterSpacing: '0.04em',
                outline: 'none',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(26,26,26,0.35)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(26,26,26,0.1)')}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px 20px',
                background: '#1a1a1a',
                color: '#fff',
                border: 'none',
                borderRadius: '9999px',
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '0.1em',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              I&rsquo;m in.
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
