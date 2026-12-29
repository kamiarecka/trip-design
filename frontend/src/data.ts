// Placeholder data, to be replaced with a real API.
export type Location = {
  name: string
  address: string
  lat: number
  lon: number
}

/** A place marked on the map, but not added to the plan yet. */
export type Draft = Location & {
  /** Clicked on the map by the user, who also gives it a name. */
  isCustom: boolean
}

/** The part of an activity that the user can edit. */
export type ActivityInfo = {
  time: string
  name: string
  /** Typed by the user; the name of the location is shown instead when there is one. */
  place?: string
  duration: string
}

export type Activity = ActivityInfo & {
  /** Unique within a day. */
  id: number
  location?: Location
}

export type Day = {
  /** ISO date, YYYY-MM-DD. */
  date: string
  /** One of cities, or empty when not chosen yet. */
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

/** Dates outside the trip have no data, so they get an empty day. */
export function getDay(date: string): Day {
  return days.find((day) => day.date === date) ?? { date, ...emptyDay }
}
