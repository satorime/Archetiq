'use client'

export default function ResultScreen({ result, onRestart }) {
  const roles = result.roles || []
  const roleContexts = result.roleContexts || roles.map(() => '')
  const skills = result.skills || []

  return (
    <div
      className="animate-enter"
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f0f0f',
        paddingBottom: '96px',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >

        {/* ── Wordmark header ────────────────────────────────────── */}
        <div style={{ paddingTop: '32px', paddingBottom: '56px' }}>
          <p
            style={{
              color: '#242424',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            Archetiq
          </p>
        </div>

        {/* ── BOLD: Archetype hero ───────────────────────────────── */}
        <div style={{ marginBottom: '48px' }}>
          <p
            style={{
              color: '#383838',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Your Archetype
          </p>

          <h1
            style={{
              fontFamily: 'var(--font-display, Georgia, serif)',
              fontWeight: 900,
              fontSize: 'clamp(3.5rem, 14vw, 5rem)',
              lineHeight: 0.92,
              letterSpacing: '-0.03em',
              color: '#e8e4dc',
              margin: '0 0 20px',
            }}
          >
            {result.archetype}
          </h1>

          <p
            style={{
              color: '#f5a623',
              fontSize: '1.0625rem',
              fontStyle: 'italic',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '-0.005em',
            }}
          >
            {result.tagline}
          </p>
        </div>

        {/* ── QUIET: Description ─────────────────────────────────── */}
        <div style={{ marginBottom: '52px' }}>
          <p
            style={{
              color: '#888880',
              fontSize: '1rem',
              lineHeight: 1.8,
              fontWeight: 400,
              letterSpacing: '0.005em',
            }}
          >
            {result.description}
          </p>
        </div>

        {/* ── BOLD: Ideal Roles ──────────────────────────────────── */}
        <div style={{ marginBottom: '44px' }}>
          <p
            style={{
              color: '#383838',
              fontSize: '0.625rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            Ideal Roles
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
            }}
          >
            {roles.map((role, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#141414',
                  border: '1px solid #1e1e1e',
                  borderRadius: '8px',
                  padding: '16px 14px',
                }}
              >
                <p
                  style={{
                    color: '#e8e4dc',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    letterSpacing: '-0.01em',
                    marginBottom: roleContexts[i] ? '7px' : '0',
                  }}
                >
                  {role}
                </p>
                {roleContexts[i] && (
                  <p
                    style={{
                      color: '#3c3c3c',
                      fontSize: '0.6875rem',
                      lineHeight: 1.45,
                      fontWeight: 400,
                    }}
                  >
                    {roleContexts[i]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── QUIET: Skill pills ─────────────────────────────────── */}
        <div style={{ marginBottom: '44px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {skills.map((skill, i) => (
              <span
                key={i}
                style={{
                  color: '#f5a623',
                  backgroundColor: '#1a1500',
                  border: '1px solid #241a00',
                  borderRadius: '100px',
                  padding: '6px 14px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.01em',
                  lineHeight: 1,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* ── BOLD: Growth edge callout ──────────────────────────── */}
        <div
          style={{
            borderLeft: '2px solid #f5a623',
            backgroundColor: '#181818',
            padding: '20px 22px',
            borderRadius: '0 8px 8px 0',
            marginBottom: '56px',
          }}
        >
          <p
            style={{
              color: '#f5a623',
              fontSize: '0.5625rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            Growth Edge
          </p>
          <p
            style={{
              color: '#7a7a72',
              fontSize: '0.9375rem',
              lineHeight: 1.7,
              fontWeight: 400,
              letterSpacing: '0.005em',
            }}
          >
            {result.challenge}
          </p>
        </div>

        {/* ── CTA ───────────────────────────────────────────────── */}
        <button className="btn-primary" style={{ marginBottom: '16px' }}>
          Explore Careers
        </button>

        <button onClick={onRestart} className="btn-ghost">
          Retake the quiz
        </button>

        {/* Footer mark */}
        <p
          style={{
            textAlign: 'center',
            color: '#222',
            fontSize: '0.6875rem',
            marginTop: '40px',
            letterSpacing: '0.04em',
          }}
        >
          archetiq &nbsp;·&nbsp; 120,000+ professionals
        </p>

      </div>
    </div>
  )
}
