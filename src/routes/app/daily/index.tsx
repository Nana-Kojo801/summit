import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { ReadyScreen } from './-components/ready-screen'
import { GameScreen } from './-components/game-screen'
import { CompletedScreen } from './-components/completed-screen'
import { useDaily } from './-components/daily-store'

export const Route = createFileRoute('/app/daily/')({
  component: DailyPage,
})


function DailyPage() {
  const {
    state,
    questions,
    currentQuestion,
    time,
    score,
    streak,
    userAnswer,
    showResult,
    isCorrect,
    isShowingSequence,
    currentSequenceIndex,
    sequenceSpeed,
    totalQuestions,
    setState,
    setCurrentQuestion,
    setTime,
    setScore,
    setStreak,
    setUserAnswer,
    setShowResult,
    setIsCorrect,
    setIsShowingSequence,
    setCurrentSequenceIndex,
    generateQuestions
  } = useDaily()



  // Sequence display timer
  useEffect(() => {
    if (isShowingSequence && questions.length > 0) {
      const sequence = questions[currentQuestion].sequence
      
      if (currentSequenceIndex < sequence.length) {
        const timer = setTimeout(() => {
          setCurrentSequenceIndex(currentSequenceIndex + 1)
        }, sequenceSpeed)
        return () => clearTimeout(timer)
      } else {
        // Sequence complete, allow answer input
        setTimeout(() => {
          setIsShowingSequence(false)
        }, 500)
      }
    }
  }, [isShowingSequence, currentSequenceIndex, questions, currentQuestion, sequenceSpeed])

  // Timer
  useEffect(() => {
    if (state === 'playing' && time > 0 && !showResult) {
      const timer = setTimeout(() => setTime(time - 1), 1000)
      return () => clearTimeout(timer)
    } else if (time === 0) {
      setState('completed')
    }
  }, [state, time, showResult])

  const submitAnswer = () => {
    const question = questions[currentQuestion]
    const correct = parseInt(userAnswer) === question.answer
    setIsCorrect(correct)
    setShowResult(true)

    if (correct) {
      const points = 50 + currentQuestion * 10
      setScore(score + points)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setUserAnswer('')
        setShowResult(false)
        setIsShowingSequence(true)
        setCurrentSequenceIndex(0)
      } else {
        setState('completed')
      }
    }, 2000)
  }

  const start = () => {
    generateQuestions()
    setState('playing')
    setTime(120)
    setCurrentQuestion(0)
    setScore(0)
    setStreak(0)
    setUserAnswer('')
    setShowResult(false)
    setIsShowingSequence(true)
    setCurrentSequenceIndex(0)
  }

  if (state === 'ready') {
    return <ReadyScreen onStart={start} />
  }

  if (state === 'playing' && questions.length > 0) {
    return (
      <GameScreen
        currentQuestion={currentQuestion}
        totalQuestions={totalQuestions}
        streak={streak}
        time={time}
        question={questions[currentQuestion]}
        isShowingSequence={isShowingSequence}
        currentSequenceIndex={currentSequenceIndex}
        showResult={showResult}
        isCorrect={isCorrect}
        userAnswer={userAnswer}
        score={score}
        onAnswer={setUserAnswer}
        onSubmit={submitAnswer}
      />
    )
  }

  if (state === 'completed') {
    const correct = Math.round((score / (50 * totalQuestions + 45 * totalQuestions)) * totalQuestions)
    const accuracy = Math.round((correct / totalQuestions) * 100)
    
    return (
      <CompletedScreen
        score={score}
        accuracy={accuracy}
        correct={correct}
        onTryAgain={start}
      />
    )
  }

  return null
}

