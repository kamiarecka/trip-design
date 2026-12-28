// Placeholder data, to be replaced with a real API.
export type Activity = {
  time: string
  name: string
  details: string
  /** Position on the placeholder map, in SVG units. */
  x: number
  y: number
}

export type Day = {
  date: number
  title: string
  activities: Activity[]
  /** SVG points of the walking route. */
  route: string
  summary: string
}

const emptyDay = { activities: [], route: '', summary: 'No route yet' }

export const days: Day[] = [
  {
    date: 12,
    title: 'Exploring Rome',
    activities: [
      { time: '09:00', name: 'Colosseum', details: 'Sightseeing · 2h', x: 270, y: 364 },
      { time: '12:00', name: 'Lunch in Monti', details: 'Restaurant · 1h', x: 237, y: 283 },
      { time: '14:00', name: 'Trevi Fountain', details: 'Sightseeing · 45 min', x: 173, y: 117 },
      { time: '16:00', name: 'Pantheon', details: 'Sightseeing · 1h', x: 129, y: 165 },
    ],
    route: '270,364 237,283 271,231 173,117 129,165',
    summary: 'Walking · 4.2 km · 58 min',
  },
  { date: 13, title: 'Nothing planned', ...emptyDay },
  { date: 14, title: 'Nothing planned', ...emptyDay },
  { date: 15, title: 'Nothing planned', ...emptyDay },
  { date: 16, title: 'Nothing planned', ...emptyDay },
]
