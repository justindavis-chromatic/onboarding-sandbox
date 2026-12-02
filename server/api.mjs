// Tiny in-memory API for `npm run dev`. Storybook does not start this
// server, so stories mock these routes with MSW instead.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const PORT = Number(process.env.API_PORT ?? 4010)
const tickets = JSON.parse(readFileSync(new URL('./tickets.json', import.meta.url), 'utf8'))
let next = 1043

// Send a JSON response with permissive CORS headers. An undefined body sends an
// empty response (used for 204 preflight replies).
function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  })
  res.end(body === undefined ? '' : JSON.stringify(body))
}

createServer((req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204)
  if (req.url === '/tickets' && req.method === 'GET') {
    return setTimeout(() => send(res, 200, tickets), 300)
  }
  if (req.url === '/tickets' && req.method === 'POST') {
    let raw = ''
    req.on('data', (c) => (raw += c))
    req.on('end', () => {
      try {
        const { title, customer, priority } = JSON.parse(raw)
        const ticket = {
          id: `T-${next++}`,
          title,
          customer,
          priority,
          status: 'open',
          createdAt: new Date().toISOString(),
        }
        tickets.unshift(ticket)
        send(res, 201, ticket)
      } catch {
        send(res, 400, { error: 'Invalid JSON' })
      }
    })
    return
  }
  send(res, 404, { error: 'Not found' })
}).listen(PORT, () => console.log(`Ticket API on http://localhost:${PORT}`))
