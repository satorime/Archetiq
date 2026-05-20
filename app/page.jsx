'use client'

import { useState } from 'react'
import IntroScreen from '../components/IntroScreen'
import QuestionScreen from '../components/QuestionScreen'
import ProcessingScreen from '../components/ProcessingScreen'
import ResultScreen from '../components/ResultScreen'

export default function Home() {
  const [stage, setStage] = useState('intro')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)

  const handleStart = () => {
    setAnswers([])
    setCurrentQuestion(0)
    setStage('question')
  }

  const handleAnswer = (answer) => {
    const updated = [...answers]
    updated[currentQuestion] = answer
    setAnswers(updated)
  }

  const handleNext = () => {
    if (currentQuestion < 5) {
      setCurrentQuestion((q) => q + 1)
    } else {
      setStage('processing')
    }
  }

  const handleBack = () => {
    if (currentQuestion === 0) {
      setStage('intro')
    } else {
      setCurrentQuestion((q) => q - 1)
    }
  }

  const handleComplete = (apiResult) => {
    setResult(apiResult)
    setStage('result')
  }

  const handleRestart = () => {
    setResult(null)
    setAnswers([])
    setCurrentQuestion(0)
    setStage('intro')
  }

  if (stage === 'intro') {
    return <IntroScreen onStart={handleStart} />
  }

  if (stage === 'question') {
    return (
      <QuestionScreen
        questionIndex={currentQuestion}
        selectedAnswer={answers[currentQuestion] ?? null}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onBack={handleBack}
      />
    )
  }

  if (stage === 'processing') {
    return <ProcessingScreen answers={answers} onComplete={handleComplete} />
  }

  if (stage === 'result') {
    return <ResultScreen result={result} onRestart={handleRestart} />
  }

  return null
}
