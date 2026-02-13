export interface Card {
  id: string
  title: string
  description: string
  label: CardLabel
  createdAt: number
}

export type CardLabel = 'bug' | 'feature' | 'improvement' | 'urgent' | 'design' | 'none'

export interface Column {
  id: string
  title: string
  cards: Card[]
}

export type BoardState = Column[]

export const LABEL_COLORS: Record<CardLabel, { bg: string; text: string; name: string }> = {
  bug: { bg: 'bg-red-100', text: 'text-red-700', name: 'Bug' },
  feature: { bg: 'bg-blue-100', text: 'text-blue-700', name: 'Feature' },
  improvement: { bg: 'bg-green-100', text: 'text-green-700', name: 'Improvement' },
  urgent: { bg: 'bg-orange-100', text: 'text-orange-700', name: 'Urgent' },
  design: { bg: 'bg-purple-100', text: 'text-purple-700', name: 'Design' },
  none: { bg: 'bg-gray-100', text: 'text-gray-500', name: 'No Label' },
}

export const DEFAULT_BOARD: BoardState = [
  {
    id: 'todo',
    title: '📋 To Do',
    cards: [
      {
        id: 'card-1',
        title: 'Design landing page',
        description: 'Create wireframes and mockups for the new landing page',
        label: 'design',
        createdAt: Date.now() - 86400000,
      },
      {
        id: 'card-2',
        title: 'Set up CI/CD pipeline',
        description: 'Configure GitHub Actions for automated testing and deployment',
        label: 'feature',
        createdAt: Date.now() - 172800000,
      },
      {
        id: 'card-3',
        title: 'Fix login redirect bug',
        description: 'Users are not being redirected after successful login on mobile',
        label: 'bug',
        createdAt: Date.now() - 43200000,
      },
    ],
  },
  {
    id: 'in-progress',
    title: '🔄 In Progress',
    cards: [
      {
        id: 'card-4',
        title: 'Implement dark mode',
        description: 'Add theme toggle and dark mode styles throughout the app',
        label: 'feature',
        createdAt: Date.now() - 259200000,
      },
      {
        id: 'card-5',
        title: 'Optimize database queries',
        description: 'Review and optimize slow queries identified in monitoring',
        label: 'improvement',
        createdAt: Date.now() - 345600000,
      },
    ],
  },
  {
    id: 'done',
    title: '✅ Done',
    cards: [
      {
        id: 'card-6',
        title: 'User authentication',
        description: 'Implemented OAuth2 with Google and GitHub providers',
        label: 'feature',
        createdAt: Date.now() - 604800000,
      },
    ],
  },
]
