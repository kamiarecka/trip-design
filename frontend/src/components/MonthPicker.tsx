import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import { FIRST_YEAR, formatDate, LAST_YEAR } from '../dates'
import PlainSelect from './PlainSelect'

const months = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'))
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => String(FIRST_YEAR + index))

type Props = {
  month: string
  onChange: (month: string) => void
}

function MonthPicker({ month: value, onChange }: Props) {
  const [year, month] = value.split('-')

  return (
    <Stack direction="row" sx={{ gap: 0.5, ml: -0.5 }}>
      <PlainSelect
        label="Month"
        value={month}
        onChange={(newMonth) => onChange(`${year}-${newMonth}`)}
      >
        {months.map((option) => (
          <MenuItem key={option} value={option}>
            {formatDate(`${year}-${option}-01`, { month: 'long' })}
          </MenuItem>
        ))}
      </PlainSelect>
      <PlainSelect
        label="Year"
        value={year}
        onChange={(newYear) => onChange(`${newYear}-${month}`)}
      >
        {years.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </PlainSelect>
    </Stack>
  )
}

export default MonthPicker
