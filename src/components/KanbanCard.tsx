import { Trash2 } from 'lucide-react'
import { type Card, LABEL_COLORS } from '../types'

interface KanbanCardProps {
  card: Card
  onDelete: (id: string) => void
  isDragging?: boolean
}

export default function KanbanCard({ card, onDelete, isDragging }: KanbanCardProps) {
  const label = LABEL_COLORS[card.label]
  const timeAgo = getTimeAgo(card.createdAt)

  return (
    <div
      className={`bg-white rounded-xl p-3.5 shadow-sm border border-gray-100 transition-all duration-200 group ${
        isDragging
          ? 'shadow-xl border-amber-300 ring-2 ring-amber-200/50'
          : 'hover:shadow-md hover:border-amber-200 hover:-translate-y-0.5'
      }`}
    >
      {/* Label */}
      {card.label !== 'none' && (
        <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${label.bg} ${label.text} mb-2`}>
          {label.name}
        </span>
      )}

      {/* Title */}
      <h4 className="text-sm font-semibold text-gray-800 mb-1 leading-snug">{card.title}</h4>

      {/* Description */}
      {card.description && (
        <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-2">{card.description}</p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-gray-300">{timeAgo}</span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(card.id)
          }}
          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 rounded-md transition-all duration-200"
          title="Delete card"
        >
          <Trash2 className="w-3.5 h-3.5 text-gray-300 hover:text-red-400 transition-colors" />
        </button>
      </div>
    </div>
  )
}

function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  if (seconds < 60) return 'Just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return `${Math.floor(days / 7)}w ago`
}
