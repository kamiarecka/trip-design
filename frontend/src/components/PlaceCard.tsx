import { useState } from 'react'
import type { Activity, Draft } from '../data'

type Props = {
  activities: Activity[]
  /** Place not added to the plan yet. */
  draft: Draft | null
  /** Activity whose place is shown when there is no draft. */
  activity?: Activity
  onRename: (name: string) => void
  onPin: (id: number) => void
  onPinNew: () => void
  onUnpin: (id: number) => void
  onClose: () => void
}

function PlaceCard({
  activities,
  draft,
  activity,
  onRename,
  onPin,
  onPinNew,
  onUnpin,
  onClose,
}: Props) {
  const [isChoosing, setIsChoosing] = useState(false)
  // Activity that already has a place, waiting for confirmation
  const [toReplace, setToReplace] = useState<Activity | null>(null)
  const place = draft ?? activity?.location
  if (!place) return null

  return (
    <div className="place-card" role="group" aria-label="Selected place">
      <button type="button" className="close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      {draft?.isCustom ? (
        <input
          type="text"
          aria-label="Place name"
          placeholder="Name this place"
          autoFocus
          value={draft.name}
          onChange={(event) => onRename(event.target.value)}
        />
      ) : (
        <h2>{place.name}</h2>
      )}
      <p className="muted">{place.address || `${place.lat.toFixed(5)}, ${place.lon.toFixed(5)}`}</p>

      {!draft && activity && (
        <>
          <p className="muted">In plan: {activity.name}</p>
          <button type="button" className="cancel" onClick={() => onUnpin(activity.id)}>
            Remove place from activity
          </button>
        </>
      )}

      {draft && !isChoosing && (
        <button
          type="button"
          className="save"
          disabled={!draft.name.trim()}
          onClick={() => setIsChoosing(true)}
        >
          Add to plan
        </button>
      )}

      {draft && isChoosing && !toReplace && (
        <ul className="place-targets" aria-label="Choose an activity">
          {activities.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                disabled={!draft.name.trim()}
                onClick={() => (option.location ? setToReplace(option) : onPin(option.id))}
              >
                {option.time} {option.name}
              </button>
            </li>
          ))}
          <li>
            <button type="button" disabled={!draft.name.trim()} onClick={onPinNew}>
              + New activity
            </button>
          </li>
        </ul>
      )}

      {draft && toReplace && (
        <>
          <p>
            “{toReplace.name}” already has a place: {toReplace.location?.name}. Replace it?
          </p>
          <div className="form-buttons">
            <button type="button" className="save" onClick={() => onPin(toReplace.id)}>
              Replace
            </button>
            <button type="button" className="cancel" onClick={() => setToReplace(null)}>
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default PlaceCard
