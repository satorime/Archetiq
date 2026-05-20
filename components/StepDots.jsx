export default function StepDots({ total, current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: '4px',
            borderRadius: '2px',
            transition: 'width 300ms cubic-bezier(0, 0, 0.2, 1), background-color 300ms ease',
            width: i === current ? '20px' : '4px',
            backgroundColor:
              i === current
                ? '#f5a623'
                : i < current
                ? '#2a2a2a'
                : '#1c1c1c',
          }}
        />
      ))}
    </div>
  )
}
