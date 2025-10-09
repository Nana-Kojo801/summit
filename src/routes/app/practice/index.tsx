import { createFileRoute } from '@tanstack/react-router'
import { PracticeProvider, usePracticeStore } from './-practice-provider'
import { SettingsForm } from './-components/settings-form'
import { Gameplay } from '@/components/gameplay'
import { useGamePlayStore } from '@/components/gameplay/game-play-store'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '@convex/_generated/api'

export const Route = createFileRoute('/app/practice/')({
  loader: async ({ context: { queryClient } }) => {
    await queryClient.prefetchQuery(convexQuery(api.practicePresets.getPresets, {}))
  },
  component: () => (
    <PracticeProvider>
      <PracticePage />
    </PracticeProvider>
  ),
})

function PracticePage() {
  const {
    currentView,
    handleExitGame,
    handleGameFinish,
  } = usePracticeStore()

  const config = useGamePlayStore((state) => state.config)

  // Render based on current view
  if (currentView === 'gameplay' && config) {
    return <Gameplay onExit={handleExitGame} onFinish={handleGameFinish} />
  }

  return <SettingsForm />
}
