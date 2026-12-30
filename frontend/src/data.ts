export type Location = {
  name: string
  address: string
  lat: number
  lon: number
}

export type Draft = Location & {
  isCustom: boolean
}

export type ActivityInfo = {
  time: string
  name: string
  place?: string
  duration: string
}

export type Activity = ActivityInfo & {
  id: number
  location?: Location
}

export type Day = {
  date: string
  city: string
  activities: Activity[]
}

export const cities = [
  'Amsterdam, Netherlands',
  'Athens, Greece',
  'Barcelona, Spain',
  'Berlin, Germany',
  'Kraków, Poland',
  'Lisbon, Portugal',
  'Paris, France',
  'Prague, Czechia',
  'Rome, Italy',
  'Vienna, Austria',
]

const emptyDay = { city: '', activities: [] }

export const days: Day[] = [
  { date: '2027-05-12', city: 'Rome, Italy', activities: [] },
  { date: '2027-05-13', ...emptyDay },
  { date: '2027-05-14', ...emptyDay },
  { date: '2027-05-15', ...emptyDay },
  { date: '2027-05-16', ...emptyDay },
]

export function getDay(date: string): Day {
  return days.find((day) => day.date === date) ?? { date, ...emptyDay }
}
