import type { TimelineEntry } from '../types';

/** Newest first. Add `role` and `details` lines when you can stand behind them. */
export const timeline: TimelineEntry[] = [
  { id: 'shiksha', organisation: 'Shiksha Coaching Classes', period: 'May 2026 – July 2026', kind: 'Experience', details: [] },
  { id: 'inditronix', organisation: 'Inditronix AI Labs', period: 'August 2025 – October 2025', kind: 'Experience', details: [] },
  {
    id: 'aircell',
    organisation: 'AIR Cell — IIT Patna',
    role: 'Head of Database Community',
    kind: 'Leadership',
    details: ['Led approximately 50 student volunteers.'],
  },
  {
    id: 'iitp',
    organisation: 'Indian Institute of Technology Patna',
    role: 'B.Tech, Mechanical Engineering',
    period: '2024 – 2028',
    kind: 'Education',
    details: ['Current CPI: 8.19'],
  },
];
