import { http, HttpResponse } from 'msw';
import { API_URL } from '../src/api';
import type { NewTicket, Ticket } from '../src/types';

// Mirrors the seed data in server/api.mjs so stories look like the running app.
export const mockTickets: Ticket[] = [
  {
    id: 'T-1042',
    title: 'Snapshots differ between local and CI fonts',
    customer: 'Acme Corp',
    priority: 'high',
    status: 'open',
    createdAt: '2026-11-12T14:00:00Z',
  },
  {
    id: 'T-1041',
    title: 'TurboSnap bails on lockfile change',
    customer: 'Globex',
    priority: 'urgent',
    status: 'in_progress',
    createdAt: '2026-11-11T09:30:00Z',
  },
  {
    id: 'T-1039',
    title: 'Add Teams for the design org',
    customer: 'Initech',
    priority: 'medium',
    status: 'open',
    createdAt: '2026-11-08T16:15:00Z',
  },
  {
    id: 'T-1035',
    title: "Rename the 'mobile' mode",
    customer: 'Umbrella',
    priority: 'low',
    status: 'resolved',
    createdAt: '2026-11-03T11:00:00Z',
  },
];

export const mswHandlers = [
  http.get(`${API_URL}/tickets`, () => HttpResponse.json(mockTickets)),
  http.post(`${API_URL}/tickets`, async ({ request }) => {
    const input = (await request.json()) as NewTicket;
    const created: Ticket = {
      ...input,
      id: 'T-2000',
      status: 'open',
      createdAt: '2026-11-19T12:00:00Z',
    };
    return HttpResponse.json(created, { status: 201 });
  }),
];
