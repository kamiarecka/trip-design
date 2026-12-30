import { useState, type FormEvent } from 'react'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import type { ActivityInfo, Location } from '../data'

const durations = ['15 min', '30 min', '45 min', '1h', '1h 30 min', '2h', '3h', '4h', '5h', '6h']

type Props = {
  activity?: ActivityInfo
  location?: Location
  onSave: (activity: ActivityInfo) => void
  onCancel: () => void
}

function ActivityForm({ activity, location, onSave, onCancel }: Props) {
  const [time, setTime] = useState(activity?.time ?? '')
  const [typedName, setTypedName] = useState(activity?.name)
  const name = typedName ?? location?.name ?? ''
  const [place, setPlace] = useState(activity?.place ?? '')
  const [duration, setDuration] = useState(activity?.duration ?? '1h')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onSave({ time, name: name.trim(), place: place.trim(), duration })
  }

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit}
      sx={{ flex: 1, gap: 2, p: 1.5, bgcolor: 'background.default', borderRadius: 1 }}
    >
      <TextField
        label="Time"
        type="time"
        required
        autoFocus
        value={time}
        onChange={(event) => setTime(event.target.value)}
        slotProps={{ inputLabel: { shrink: true } }}
      />
      <TextField
        label="Activity"
        required
        value={name}
        onChange={(event) => setTypedName(event.target.value)}
        slotProps={{ htmlInput: { pattern: '.*\\S.*', title: 'Enter the activity name' } }}
      />
      <TextField
        label="Place"
        value={location?.name ?? place}
        onChange={(event) => setPlace(event.target.value)}
        slotProps={{
          htmlInput: { readOnly: Boolean(location), title: location && 'Chosen on the map' },
        }}
      />
      <TextField
        select
        label="Duration"
        value={duration}
        onChange={(event) => setDuration(event.target.value)}
      >
        {durations.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
      <Stack direction="row" sx={{ gap: 1 }}>
        <Button type="submit" variant="contained" color="primary">
          Save
        </Button>
        <Button onClick={onCancel}>Cancel</Button>
      </Stack>
    </Stack>
  )
}

export default ActivityForm
