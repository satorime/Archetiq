'use client'

import { useEffect, useState } from 'react'

const MESSAGES = [
  'Mapping your cognitive signature',
  'Identifying your primary archetype',
  'Calibrating your growth edge',
  'Cross-referencing behavioral patterns',
  'Finalizing your professional profile',
]

const FALLBACK = {
  archetype: 'The Strategist',
  tagline: 'You see the game others are still learning.',
  description:
    "You're wired for the long view. While others react to what's in front of them, you're three moves ahead — seeing patterns, spotting leverage, and building toward outcomes that matter. You thrive when given a problem big enough to deserve your full attention. People look to you not just for answers, but for the clarity that turns chaos into a plan.",
  roles: ['Product Director', 'Strategy Consultant', 'Chief of Staff'],
  roleContexts: [
    'Sets direction and ships products',
    'Solves structural business problems',
    'Drives execution at the top',
  ],
  skills: ['Systems Thinking', 'Decision Making', 'Vision', 'Leadership'],
  challenge:
    "Your biggest growth edge is trusting others enough to execute without your oversight — delegation is your next unlock.",
}

export default function ProcessingScreen({ answers, onComplete }) {
  const [msgIndex, setMsgIndex] = useState(0)
  const [msgOpacity, setMsgOpacity] = useState(1)

  useEffect(() => {
    let completed = false
    let timerDone = false
    let apiResult = null

    function tryAdvance() {
      if (completed) return
      if (timerDone && apiResult !== null) {
        completed = true
        onComplete(apiResult)
      }
    }

    // Fade-cross message cycling — soft fade, not letter-by-letter
    const cycleMessage = () => {
      setMsgOpacity(0)
      setTimeout(() => {
        setMsgIndex((prev) => (prev + 1) % MESSAGES.length)
        setMsgOpacity(1)
      }, 250)
    }

    const msgInterval = setInterval(cycleMessage, 800)

    const minTimer = setTimeout(() => {
      timerDone = true
      tryAdvance()
    }, 2500)

    fetch('/api/result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`status ${res.status}`)
        return res.json()
      })
      .then((data) => {
        apiResult = data
        tryAdvance()
      })
      .catch(() => {
        apiResult = FALLBACK
        tryAdvance()
      })

    return () => {
      clearInterval(msgInterval)
      clearTimeout(minTimer)
    }
  }, [])

  return (
    <div
      className="animate-enter"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f0f0f',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: '480px', width: '100%', textAlign: 'center' }}>

        {/* Wordmark */}
        <p
          style={{
            color: '#242424',
            fontSize: '0.6875rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: '80px',
          }}
        >
          Archetiq
        </p>

        {/* Cycling message — fade-cross, never types letter by letter */}
        <p
          style={{
            color: '#4a4a4a',
            fontSize: '1.125rem',
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '-0.01em',
            marginBottom: '80px',
            minHeight: '1.75rem',
            opacity: msgOpacity,
            transition: 'opacity 250ms ease',
          }}
        >
          {MESSAGES[msgIndex]}
        </p>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: '1.5px',
            backgroundColor: '#1a1a1a',
            borderRadius: '1px',
            overflow: 'hidden',
          }}
        >
          <div
            className="animate-progress"
            style={{
              height: '100%',
              backgroundColor: '#f5a623',
              borderRadius: '1px',
            }}
          />
        </div>
      </div>
    </div>
  )
}
