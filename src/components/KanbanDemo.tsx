import { useState, useEffect, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { ArrowLeft, Plus } from 'lucide-react'
import { type BoardState, type Card, type CardLabel, DEFAULT_BOARD } from '../types'
import KanbanCard from './KanbanCard'
import SortableCard from './SortableCard'
import AddCardModal from './AddCardModal'

const STORAGE_KEY = 'taskhive-board'

interface KanbanDemoProps {
  onBack: () => void
}

export default function KanbanDemo({ onBack }: KanbanDemoProps) {
  const [board, setBoard] = useState<BoardState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return JSON.parse(saved)
    } catch {}
    return DEFAULT_BOARD
  })

  const [activeCard, setActiveCard] = useState<Card | null>(null)
  const [addModalColumn, setAddModalColumn] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board))
  }, [board])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  )

  const findColumnByCardId = useCallback(
    (cardId: string) => {
      // Check if cardId is actually a column id
      const col = board.find((c) => c.id === cardId)
      if (col) return col
      return board.find((c) => c.cards.some((card) => card.id === cardId))
    },
    [board]
  )

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const column = findColumnByCardId(active.id as string)
    if (column) {
      const card = column.cards.find((c) => c.id === active.id)
      if (card) setActiveCard(card)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    const activeColumn = findColumnByCardId(activeId)
    const overColumn = findColumnByCardId(overId)

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id) return

    setBoard((prev) => {
      const activeCol = prev.find((c) => c.id === activeColumn.id)!
      const overCol = prev.find((c) => c.id === overColumn.id)!

      const activeCards = [...activeCol.cards]
      const overCards = [...overCol.cards]

      const activeIndex = activeCards.findIndex((c) => c.id === activeId)
      const [movedCard] = activeCards.splice(activeIndex, 1)

      const overIndex = overCards.findIndex((c) => c.id === overId)
      if (overIndex >= 0) {
        overCards.splice(overIndex, 0, movedCard)
      } else {
        overCards.push(movedCard)
      }

      return prev.map((col) => {
        if (col.id === activeColumn.id) return { ...col, cards: activeCards }
        if (col.id === overColumn.id) return { ...col, cards: overCards }
        return col
      })
    })
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveCard(null)
    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const activeColumn = findColumnByCardId(activeId)
    const overColumn = findColumnByCardId(overId)

    if (!activeColumn || !overColumn) return
    if (activeColumn.id !== overColumn.id) return // cross-column already handled in dragOver

    // Same column reorder
    setBoard((prev) =>
      prev.map((col) => {
        if (col.id !== activeColumn.id) return col
        const cards = [...col.cards]
        const oldIndex = cards.findIndex((c) => c.id === activeId)
        const newIndex = cards.findIndex((c) => c.id === overId)
        const [moved] = cards.splice(oldIndex, 1)
        cards.splice(newIndex, 0, moved)
        return { ...col, cards }
      })
    )
  }

  const addCard = (columnId: string, title: string, description: string, label: CardLabel) => {
    const newCard: Card = {
      id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title,
      description,
      label,
      createdAt: Date.now(),
    }

    setBoard((prev) =>
      prev.map((col) => (col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col))
    )
    setAddModalColumn(null)
  }

  const deleteCard = (cardId: string) => {
    setBoard((prev) =>
      prev.map((col) => ({
        ...col,
        cards: col.cards.filter((c) => c.id !== cardId),
      }))
    )
  }

  const resetBoard = () => {
    setBoard(DEFAULT_BOARD)
    localStorage.removeItem(STORAGE_KEY)
  }

  const columnColors: Record<string, string> = {
    todo: 'bg-gray-50 border-gray-200',
    'in-progress': 'bg-amber-50/50 border-amber-200',
    done: 'bg-green-50/50 border-green-200',
  }

  const columnHeaderColors: Record<string, string> = {
    todo: 'from-gray-400 to-gray-500',
    'in-progress': 'from-amber-400 to-amber-500',
    done: 'from-green-400 to-green-500',
  }

  return (
    <div className="pt-20 pb-12 min-h-screen bg-gradient-to-br from-amber-50/30 via-white to-amber-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                🐝 TaskHive Demo
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Drag cards between columns • Add new tasks • Everything saves locally
              </p>
            </div>
          </div>
          <button
            onClick={resetBoard}
            className="text-sm text-gray-400 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
          >
            Reset Board
          </button>
        </div>

        {/* Board */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {board.map((column) => (
              <div
                key={column.id}
                className={`rounded-2xl border-2 ${columnColors[column.id] || 'bg-gray-50 border-gray-200'} p-4 min-h-[400px] transition-colors duration-200`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${columnHeaderColors[column.id] || 'from-gray-400 to-gray-500'}`} />
                    <h3 className="font-semibold text-gray-700">{column.title}</h3>
                    <span className="text-xs bg-white/80 rounded-full px-2 py-0.5 text-gray-400 font-medium">
                      {column.cards.length}
                    </span>
                  </div>
                  <button
                    onClick={() => setAddModalColumn(column.id)}
                    className="p-1.5 hover:bg-white rounded-lg transition-all duration-200 hover:shadow-sm group"
                    title="Add card"
                  >
                    <Plus className="w-4 h-4 text-gray-400 group-hover:text-amber-500" />
                  </button>
                </div>

                {/* Cards */}
                <SortableContext items={column.cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-3 min-h-[50px]">
                    {column.cards.map((card) => (
                      <SortableCard key={card.id} card={card} onDelete={deleteCard} />
                    ))}
                  </div>
                </SortableContext>

                {/* Add card button at bottom */}
                <button
                  onClick={() => setAddModalColumn(column.id)}
                  className="mt-3 w-full py-2.5 border-2 border-dashed border-gray-200 hover:border-amber-300 rounded-xl text-sm text-gray-400 hover:text-amber-500 transition-all duration-200 hover:bg-white/50 flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add a card
                </button>
              </div>
            ))}
          </div>

          <DragOverlay>
            {activeCard ? (
              <div className="rotate-3 scale-105">
                <KanbanCard card={activeCard} onDelete={() => {}} isDragging />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Add Card Modal */}
      {addModalColumn && (
        <AddCardModal
          columnId={addModalColumn}
          columnTitle={board.find((c) => c.id === addModalColumn)?.title || ''}
          onAdd={addCard}
          onClose={() => setAddModalColumn(null)}
        />
      )}
    </div>
  )
}
