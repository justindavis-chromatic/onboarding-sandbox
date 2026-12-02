import type { NewTicket, Ticket } from './types'

// The app talks to a separate API server (server/api.mjs, port 4010).
// Storybook does not start that server, so stories must mock these
// requests (see H3: Mock network requests with MSW).
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:4010'

/** Load every ticket from the API. Throws if the response is not OK. */
export async function fetchTickets(): Promise<Ticket[]> {
  const res = await fetch(`${API_URL}/tickets`)
  if (!res.ok) throw new Error(`Failed to load tickets (${res.status})`)
  return res.json()
}

/** Create a ticket and return it as the API saved it. Throws if the response is not OK. */
export async function createTicket(ticket: NewTicket): Promise<Ticket> {
  const res = await fetch(`${API_URL}/tickets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ticket),
  })
  if (!res.ok) throw new Error(`Failed to create ticket (${res.status})`)
  return res.json()
}
