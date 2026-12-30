import type { ReactNode } from 'react'
import Select from '@mui/material/Select'
import type { SxProps } from '@mui/material/styles'

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
  sx?: SxProps
}

function PlainSelect({ label, value, onChange, children, sx }: Props) {
  return (
    <Select
      variant="standard"
      disableUnderline
      displayEmpty
      IconComponent={() => null}
      inputProps={{ 'aria-label': label }}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={[
        {
          font: 'inherit',
          '& .MuiSelect-select.MuiSelect-select.MuiSelect-select': { px: 0.5, py: 0, minWidth: 0, borderRadius: 1 },
          '& .MuiSelect-select:hover, & .MuiSelect-select:focus': { bgcolor: 'background.default' },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Select>
  )
}

export default PlainSelect
