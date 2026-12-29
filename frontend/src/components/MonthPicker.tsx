import { FIRST_YEAR, formatDate, LAST_YEAR } from '../dates'

const months = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'))
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index)

type Props = {
  /** YYYY-MM */
  month: string
  onChange: (month: string) => void
}

function MonthPicker({ month: value, onChange }: Props) {
  const [year, month] = value.split('-')

  return (
    <span className="month-picker">
      <select
        aria-label="Month"
        value={month}
        onChange={(event) => onChange(`${year}-${event.target.value}`)}
      >
        {months.map((option) => (
          <option key={option} value={option}>
            {formatDate(`${year}-${option}-01`, { month: 'long' })}
          </option>
        ))}
      </select>
      <select
        aria-label="Year"
        value={year}
        onChange={(event) => onChange(`${event.target.value}-${month}`)}
      >
        {years.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </span>
  )
}

export default MonthPicker
