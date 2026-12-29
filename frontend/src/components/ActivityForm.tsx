import { useState, type FormEvent } from 'react'
import type { ActivityInfo, Location } from '../data'

const durations = ['15 min', '30 min', '45 min', '1h', '1h 30 min', '2h', '3h', '4h', '5h', '6h']

type Props = {
  /** Activity to edit; leave out to add a new one. */
  activity?: ActivityInfo
  /** Place chosen on the map. */
  location?: Location
  onSave: (activity: ActivityInfo) => void
  onCancel: () => void
}

function ActivityForm({ activity, location, onSave, onCancel }: Props) {
  const [time, setTime] = useState(activity?.time ?? '')
  // The name of the place is used until the user types something
  const [typedName, setTypedName] = useState(activity?.name)
  const name = typedName ?? location?.name ?? ''
  const [place, setPlace] = useState(activity?.place ?? '')
  const [duration, setDuration] = useState(activity?.duration ?? '1h')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onSave({ time, name: name.trim(), place: place.trim(), duration })
  }

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
      <label>
        Time
        <input
          type="time"
          required
          autoFocus
          value={time}
          onChange={(event) => setTime(event.target.value)}
        />
      </label>
      <label>
        Activity
        <input
          type="text"
          required
          pattern=".*\S.*"
          title="Enter the activity name"
          value={name}
          onChange={(event) => setTypedName(event.target.value)}
        />
      </label>
      <label>
        Place
        <input
          type="text"
          readOnly={Boolean(location)}
          title={location && 'Chosen on the map'}
          value={location?.name ?? place}
          onChange={(event) => setPlace(event.target.value)}
        />
      </label>
      <label>
        Duration
        <select value={duration} onChange={(event) => setDuration(event.target.value)}>
          {durations.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <div className="form-buttons">
        <button type="submit" className="save">
          Save
        </button>
        <button type="button" className="cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default ActivityForm
