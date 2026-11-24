import { useState, type FormEvent } from 'react'
import type { NewTicket, Priority } from '../types'
import './NewTicketForm.css'

export interface NewTicketFormProps {
  onSubmit: (ticket: NewTicket) => Promise<void> | void
}

export function NewTicketForm({ onSubmit }: NewTicketFormProps) {
  const [title, setTitle] = useState('')
  const [customer, setCustomer] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (title.trim().length < 5) {
      setError('Title must be at least 5 characters.')
      return
    }
    if (!customer.trim()) {
      setError('Customer is required.')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await onSubmit({ title: title.trim(), customer: customer.trim(), priority })
      setTitle('')
      setCustomer('')
      setPriority('medium')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="new-ticket" onSubmit={handleSubmit} noValidate>
      <h2>New ticket</h2>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Customer
        <input value={customer} onChange={(e) => setCustomer(e.target.value)} />
      </label>
      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>
      {error && (
        <p className="new-ticket__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="button button--primary" disabled={submitting}>
        {submitting ? 'Creating…' : 'Create ticket'}
      </button>
    </form>
  )
}
