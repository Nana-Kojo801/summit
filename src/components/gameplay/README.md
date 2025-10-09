# Gameplay Components

This directory contains the global gameplay components that can be used throughout the Ciphra application.

## Components

### `Gameplay.tsx`
The main gameplay component that handles the entire game session.

**Props:**
- `settings: GameSettings` - Game configuration
- `onExit: () => void` - Callback when user exits
- `onFinish: (results: GameResult) => void` - Callback when game completes

**Usage:**
```tsx
import { Gameplay } from '@/components/gameplay'

<Gameplay 
  settings={{
    selectedOperations: ['addition', 'multiplication'],
    questionCount: 10,
    timeLimit: 60,
    minNumber: 1,
    maxNumber: 100,
    sequenceType: 'range',
    sequenceLength: 5,
    minSequenceLength: 4,
    maxSequenceLength: 6,
    sequenceSpeed: 1500,
  }}
  onExit={() => navigateToSettings()}
  onFinish={(results) => showResults(results)}
/>
```

### `useGameplay.ts`
Custom hook that manages all gameplay state and logic.

**Returns:**
- Game state (idle, countdown, playing, finished)
- Question data and current progress
- Score and timer information
- Actions (startGame, submitAnswer, etc.)

### `types.ts`
TypeScript type definitions for the gameplay system.

**Key Types:**
- `GameSettings` - Configuration for game sessions
- `GameResult` - Results data after game completion
- `Question` - Individual question structure
- `AnswerRecord` - User answer tracking

### UI Components

#### `countdown-display.tsx`
Displays the countdown before game starts (3, 2, 1, Go!!)

#### `sequence-display.tsx`
Shows the sequence of numbers during the memorization phase

#### `keypad.tsx`
Interactive keypad for answer input

#### `result-display.tsx`
Shows immediate feedback after each answer (correct/incorrect)

## Features

- **State Machine**: Manages game flow through idle → countdown → playing → finished
- **Question Generation**: Creates sequences based on settings
- **Timer Management**: Handles both countdown and session timers
- **Keyboard Support**: Full keyboard input support
- **Responsive Design**: Works on mobile and desktop
- **Type Safety**: Full TypeScript support

## Integration

These components are designed to be used in any part of the application that needs gameplay functionality:

- Practice Mode
- Daily Challenges
- Multiplayer Games
- Tournament Mode
- Custom Game Modes

## Example Integration

```tsx
// In any component that needs gameplay
import { Gameplay, type GameSettings, type GameResult } from '@/components/gameplay'

function MyGameMode() {
  const [gameState, setGameState] = useState<'setup' | 'playing' | 'results'>('setup')
  const [results, setResults] = useState<GameResult | null>(null)

  const handleStartGame = (settings: GameSettings) => {
    setGameState('playing')
  }

  const handleGameFinish = (gameResults: GameResult) => {
    setResults(gameResults)
    setGameState('results')
  }

  const handleExit = () => {
    setGameState('setup')
  }

  if (gameState === 'playing') {
    return (
      <Gameplay 
        settings={mySettings}
        onExit={handleExit}
        onFinish={handleGameFinish}
      />
    )
  }

  // ... other states
}
```

## Customization

The components are designed to be flexible and can be extended:

- Custom question types
- Different UI themes
- Additional game modes
- Custom result displays
- Integration with analytics

All components follow the app's design system and are fully responsive.
