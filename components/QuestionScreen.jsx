'use client'

import { useState, useEffect } from 'react'
import StepDots from './StepDots'

const QUESTIONS = [
  {
    text: 'How do you do your best work?',
    options: [
      'Alone with deep focus',
      'Leading a team',
      'Collaborating closely',
      'Jumping between problems',
    ],
  },
  {
    text: 'What kind of environment energizes you?',
    options: [
      'Structured and clear',
      'Fast-paced and dynamic',
      'Creative and open',
      'Analytical and precise',
    ],
  },
  {
    text: 'When making decisions, you tend to:',
    options: [
      'Rely on data and logic',
      'Go with your gut',
      'Get input from others',
      'Weigh long-term impact',
    ],
  },
  {
    text: "What are you naturally good at?",
    options: [
      'Seeing the big picture',
      'Building things from scratch',
      'Connecting with people',
      'Breaking down complexity',
    ],
  },
  {
    text: 'What drives you most at work?',
    options: [
      'Solving hard problems',
      'Making a visible impact',
      'Helping others grow',
      'Creating something new',
    ],
  },
  {
    text: 'Your ideal workday looks like:',
    options: [
      'Deep work blocks',
      'Back-to-back meetings',
      'Mix of both',
      'Total variety',
    ],
  },
]

export default function QuestionScreen({
  questionIndex,
  selectedAnswer,
  onAnswer,
  onNext,
  onBack,
}) {
  const question = QUESTIONS[questionIndex]
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(false)
    const t = setTimeout(() => setVisible(true), 40)
    return () => clearTimeout(t)
  }, [questionIndex])

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#0f0f0f',
      }}
    >
      {/* Top nav */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 24px 0',
          maxWidth: '480px',
          width: '100%',
          margin: '0 auto',
          boxSizing: 'border-box',
        }}
      >
        <button onClick={onBack} className="back-link">
          ← Back
        </button>
        <span
          style={{
            color: '#2e2e2e',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
          }}
        >
          {questionIndex + 1} / 6
        </span>
      </div>

      {/* Main content — animates on question change */}
      <div
        key={questionIndex}
        className="animate-enter"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          maxWidth: '480px',
          width: '100%',
          margin: '0 auto',
          padding: '40px 24px 32px',
          boxSizing: 'border-box',
        }}
      >
        {/* Question header */}
        <div style={{ marginBottom: '32px' }}>
          <p
            style={{
              color: '#2e2e2e',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            Question {questionIndex + 1}
          </p>
          <h2
            style={{
              color: '#e8e4dc',
              fontSize: 'clamp(1.375rem, 4vw, 1.625rem)',
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: '-0.015em',
              margin: 0,
            }}
          >
            {question.text}
          </h2>
        </div>

        {/* Option cards */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {question.options.map((option) => {
            const isSelected = selectedAnswer === option
            return (
              <button
                key={option}
                onClick={() => onAnswer(option)}
                className={`option-card ${isSelected ? 'option-card--selected' : ''}`}
                style={{
                  position: 'relative',
                  width: '100%',
                  textAlign: 'left',
                  padding: '18px 20px',
                  borderRadius: '10px',
                  border: `1px solid ${isSelected ? '#f5a623' : '#1e1e1e'}`,
                  backgroundColor: isSelected ? '#1a1500' : '#141414',
                }}
              >
                {/* Amber corner dot */}
                <span
                  className="option-dot"
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '14px',
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    backgroundColor: '#f5a623',
                    display: 'block',
                  }}
                />
                <span
                  style={{
                    color: isSelected ? '#e8e4dc' : '#505050',
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    lineHeight: 1.45,
                    display: 'block',
                    paddingRight: '16px',
                  }}
                >
                  {option}
                </span>
              </button>
            )
          })}
        </div>

        {/* Bottom controls */}
        <div style={{ marginTop: '32px' }}>
          <div style={{ marginBottom: '20px' }}>
            <StepDots total={6} current={questionIndex} />
          </div>

          {/* Next button — slides in when answer selected */}
          <div
            style={{
              opacity: selectedAnswer ? 1 : 0,
              transform: selectedAnswer ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 220ms ease, transform 220ms ease',
              pointerEvents: selectedAnswer ? 'auto' : 'none',
            }}
          >
            <button onClick={onNext} className="btn-primary">
              {questionIndex === 5 ? 'See My Results' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
