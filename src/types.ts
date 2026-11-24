export type Priority = 'low' | 'medium' | 'high' | 'urgent'
export type Status = 'open' | 'in_progress' | 'resolved'

export interface Ticket {
  id: string
  title: string
  customer: string
  priority: Priority
  status: Status
  createdAt: string
}

export type NewTicket = Pick<Ticket, 'title' | 'customer' | 'priority'>
