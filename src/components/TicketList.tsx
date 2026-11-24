import type { Ticket } from '../types'
import { TicketCard } from './TicketCard'
import './TicketList.css'

export interface TicketListProps {
  tickets: Ticket[]
  loading?: boolean
  error?: string | null
  onResolve?: (id: string) => void
  onRetry?: () => void
}

export function TicketList({ tickets, loading, error, onResolve, onRetry }: TicketListProps) {
  if (loading) {
    return (
      <div className="list-state" role="status">
        Loading tickets…
      </div>
    )
  }
  if (error) {
    return (
      <div className="list-state list-state--error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    )
  }
  if (tickets.length === 0) {
    return <div className="list-state">No tickets yet. Nice work.</div>
  }
  return (
    <ul className="ticket-list">
      {tickets.map((t) => (
        <li key={t.id}>
          <TicketCard ticket={t} onResolve={onResolve} />
        </li>
      ))}
    </ul>
  )
}
