import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { type Card } from '../types'
import KanbanCard from './KanbanCard'

interface SortableCardProps {
  card: Card
  onDelete: (id: string) => void
}

export default function SortableCard({ card, onDelete }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="animate-card-pop cursor-grab active:cursor-grabbing">
      <KanbanCard card={card} onDelete={onDelete} />
    </div>
  )
}
