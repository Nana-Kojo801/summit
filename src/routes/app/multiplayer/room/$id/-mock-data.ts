export const players = [
  { id: 1, username: 'You', avatar: 'YO', isHost: true, isReady: true },
  {
    id: 2,
    username: 'Waiting...',
    avatar: '?',
    isHost: false,
    isReady: false,
    isEmpty: true,
  },
]

export const roomSettings = {
  mode: 'Standard',
  questions: 10,
  timeLimit: '2 minutes',
  difficulty: 'Medium',
  operations: ['Addition', 'Subtraction', 'Multiplication'],
}
