import { useCallback, useEffect, useState } from 'react'
import { createTicket, fetchTickets } from './api'
import { NewTicketForm } from './components/NewTicketForm'
import { ThemeToggle, type Theme } from './components/ThemeToggle'
import { TicketList } from './components/TicketList'
import type { NewTicket, Ticket } from './types'
import './App.css'

export default function App() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setTickets(await fetchTickets())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tickets')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function handleCreate(input: NewTicket) {
    const created = await createTicket(input)
    setTickets((prev) => [created, ...prev])
  }

  function handleResolve(id: string) {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'resolved' } : t)))
  }

  const open = tickets.filter((t) => t.status !== 'resolved').length

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <h1>Ticket Board</h1>
          <p className="app__sub">{loading ? '…' : `${open} open of ${tickets.length}`}</p>
        </div>
        <ThemeToggle theme={theme} onChange={setTheme} />
      </header>
      <main className="app__grid">
        <TicketList
          tickets={tickets}
          loading={loading}
          error={error}
          onResolve={handleResolve}
          onRetry={load}
        />
        <NewTicketForm onSubmit={handleCreate} />
      </main>
    </div>
  )
}
