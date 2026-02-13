import { useState } from 'react'
import { X } from 'lucide-react'
import { type CardLabel, LABEL_COLORS } from '../types'

interface AddCardModalProps {
  columnId: string
  columnTitle: string
  onAdd: (columnId: string, title: string, description: string, label: CardLabel) => void
  onClose: () => void
}

export default function AddCardModal({ columnId, columnTitle, onAdd, onClose }: AddCardModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [label, setLabel] = useState<CardLabel>('none')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(columnId, title.trim(), description.trim(), label)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-card-pop">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Add New Card</h3>
            <p className="text-sm text-gray-400">Adding to {columnTitle}</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Implement user dashboard"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none text-sm transition-all duration-200"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add some details..."
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none text-sm transition-all duration-200 resize-none"
            />
          </div>

          {/* Label */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Label</label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(LABEL_COLORS) as CardLabel[]).map((key) => {
                const l = LABEL_COLORS[key]
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLabel(key)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border-2 transition-all duration-200 ${
                      label === key
                        ? `${l.bg} ${l.text} border-current shadow-sm scale-105`
                        : `${l.bg} ${l.text} border-transparent opacity-60 hover:opacity-100`
                    }`}
                  >
                    {l.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 disabled:from-gray-200 disabled:to-gray-300 text-white disabled:text-gray-400 py-2.5 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 disabled:active:scale-100"
            >
              Add Card
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
