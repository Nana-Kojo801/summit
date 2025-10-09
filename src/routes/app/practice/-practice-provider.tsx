import { type PracticeSchema, practiceSchema } from '@/lib/validators'
import { createContext, useContext, useState } from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { GameSettings, GameResult } from '@/components/gameplay'
import { useGamePlayStore } from '@/components/gameplay/game-play-store'
import type { PracticePreset } from '@/types'

interface PracticeContextType {
  practiceSettingsForm: UseFormReturn<PracticeSchema>
  currentView: PageView
  activePresetId: PracticePreset["_id"] | null

  setCurrentView: React.Dispatch<React.SetStateAction<PageView>>
  setActivePresetId: React.Dispatch<React.SetStateAction<PracticePreset["_id"] | null>>

  handleStartGame: (settings: GameSettings) => void
  handleGameFinish: (results: GameResult) => void
  handlePlayAgain: () => void
  handleBackToSettings: () => void
  handleExitGame: () => void
}

type PageView = 'settings' | 'gameplay' | 'results'

const PracticeContext = createContext<PracticeContextType | undefined>(
  undefined,
)

export const PracticeProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const practiceSettingsForm = useForm<PracticeSchema>({
    // @ts-expect-error - Zod version compatibility issue with react-hook-form
    resolver: zodResolver(practiceSchema),
    defaultValues: {
      selectedOperations: ['+'],
      timeLimit: 60,
      questionCount: 10,
      minNumber: 1,
      maxNumber: 100,
      sequenceType: 'range',
      sequenceLength: 5,
      minSequenceLength: 4,
      maxSequenceLength: 6,
      sequenceSpeed: 1500,
    },
  })

  const [currentView, setCurrentView] = useState<PageView>('settings')
  const [activePresetId, setActivePresetId] = useState<PracticePreset["_id"] | null>(null)
  const { reset } = useGamePlayStore()

  const handleStartGame = (settings: GameSettings) => {
    setCurrentView('gameplay')
  }

  const handleGameFinish = (results: GameResult) => {
    
  }

  const handlePlayAgain = () => {
    
  }

  const handleBackToSettings = () => {
    setCurrentView('settings')
  }

  const handleExitGame = () => {
    setCurrentView('settings')
    reset()
  }
  
  return (
    <PracticeContext.Provider
      value={{
        practiceSettingsForm,
        currentView,
        activePresetId,
        setCurrentView,
        setActivePresetId,
        handleStartGame,
        handleGameFinish,
        handlePlayAgain,
        handleBackToSettings,
        handleExitGame,
      }}
    >
      {children}
    </PracticeContext.Provider>
  )
}

export const usePracticeStore = () => {
  const context = useContext(PracticeContext)
  if (!context) {
    throw new Error(
      'usePracticeSettings must be used within a PracticeProvider',
    )
  }
  return context
}
