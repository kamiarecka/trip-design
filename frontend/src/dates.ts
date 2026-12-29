// Years available in the calendar: the current one and 10 ahead.
export const FIRST_YEAR = new Date().getFullYear()
export const LAST_YEAR = FIRST_YEAR + 10

// Dates are ISO strings (YYYY-MM-DD), always handled in UTC so time zones cannot shift the day.
export function addDays(date: string, count: number) {
  const result = new Date(date)
  result.setUTCDate(result.getUTCDate() + count)
  return result.toISOString().slice(0, 10)
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })
}
