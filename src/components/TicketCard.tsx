import type { Status, Ticket } from '../types'
import { IconButton } from './IconButton'
import { PriorityBadge } from './PriorityBadge'
import './TicketCard.css'

const STATUS_LABELS: Record<Status, string> = {
  open: 'Open',
  in_progress: 'In progress',
  resolved: 'Resolved',
}

export interface TicketCardProps {
  ticket: Ticket
  onResolve?: (id: string) => void
}

export function TicketCard({ ticket, onResolve }: TicketCardProps) {
  const created = new Date(ticket.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <article className={`ticket ticket--${ticket.status}`}>
      <div className="ticket__main">
        <h3 className="ticket__title">{ticket.title}</h3>
        <p className="ticket__meta">
          {ticket.customer} · {created} · <span className="ticket__status">{STATUS_LABELS[ticket.status]}</span>
        </p>
      </div>
      <PriorityBadge priority={ticket.priority} />
      {ticket.status !== 'resolved' && (
        <IconButton
          icon={
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          }
          aria-label={`Resolve ${ticket.id}`}
          onClick={() => onResolve?.(ticket.id)}
        />
      )}
    </article>
  )
}
