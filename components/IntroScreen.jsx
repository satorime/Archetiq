export default function IntroScreen({ onStart }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        backgroundColor: '#0f0f0f',
      }}
    >
      <div
        className="animate-enter"
        style={{ maxWidth: '480px', width: '100%' }}
      >
        {/* Wordmark */}
        <p
          style={{
            color: '#2e2e2e',
            fontSize: '0.6875rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: '40px',
          }}
        >
          Archetiq
        </p>

        {/* Display headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display, Georgia, serif)',
            fontWeight: 900,
            fontSize: 'clamp(2.625rem, 8vw, 3.75rem)',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            color: '#e8e4dc',
            marginBottom: '24px',
          }}
        >
          Discover the career path built for how&nbsp;you&nbsp;think.
        </h1>

        {/* Sub */}
        <p
          style={{
            color: '#3e3e3e',
            fontSize: '1rem',
            lineHeight: 1.7,
            marginBottom: '44px',
            fontWeight: 400,
          }}
        >
          6 questions. Real insight. No fluff.
        </p>

        {/* CTA */}
        <button onClick={onStart} className="btn-primary" style={{ marginBottom: '20px' }}>
          Begin the assessment
        </button>

        {/* Trust line */}
        <p
          style={{
            color: '#282828',
            fontSize: '0.75rem',
            fontWeight: 400,
            textAlign: 'center',
          }}
        >
          Taken by 120,000+ professionals
        </p>
      </div>
    </div>
  )
}
