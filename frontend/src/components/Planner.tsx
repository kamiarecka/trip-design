import { useState } from 'react'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { cities, days, type Activity, type ActivityInfo, type Day, type Location } from '../data'
import { addDays, FIRST_YEAR, formatDate, LAST_YEAR } from '../dates'
import ActivityForm from './ActivityForm'
import DeleteDialog from './DeleteDialog'
import MonthPicker from './MonthPicker'

const VISIBLE_DAYS = 5

type Props = {
  day: Day
  /** Id of the edited activity, or 'new' when adding one. */
  openForm: number | 'new' | null
  /** Place chosen on the map for the new activity. */
  newLocation?: Location
  selectedId?: number
  onSelectDay: (date: string) => void
  onOpenForm: (form: number | 'new' | null) => void
  onSelectActivity: (id: number) => void
  onAdd: (info: ActivityInfo) => void
  onEdit: (id: number, info: ActivityInfo) => void
  onDelete: (id: number) => void
}

function Planner({
  day,
  openForm,
  newLocation,
  selectedId,
  onSelectDay,
  onOpenForm,
  onSelectActivity,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const [firstDate, setFirstDate] = useState(days[0].date)
  const visibleDates = Array.from({ length: VISIBLE_DAYS }, (_, index) => addDays(firstDate, index))
  const [toDelete, setToDelete] = useState<Activity | null>(null)
  // Cities picked by the user, by date
  const [pickedCities, setPickedCities] = useState<Record<string, string>>({})

  return (
    <section className="planner">
      <h1>
        {/* The middle day decides which month is shown when the visible days span two */}
        <MonthPicker
          month={visibleDates[Math.floor(VISIBLE_DAYS / 2)].slice(0, 7)}
          onChange={(month) => setFirstDate(`${month}-01`)}
        />
      </h1>

      <div className="calendar">
        <button
          type="button"
          className="arrow"
          aria-label="Previous day"
          disabled={visibleDates[0] <= `${FIRST_YEAR}-01-01`}
          onClick={() => setFirstDate(addDays(firstDate, -1))}
        >
          <ArrowBackIosIcon fontSize="small" />
        </button>
        <div className="days">
          {visibleDates.map((date) => (
            <button
              key={date}
              type="button"
              className="day"
              aria-pressed={date === day.date}
              onClick={() => date !== day.date && onSelectDay(date)}
            >
              <span>{formatDate(date, { month: 'short' })}</span>
              <strong>{formatDate(date, { day: 'numeric' })}</strong>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="arrow"
          aria-label="Next day"
          disabled={visibleDates[VISIBLE_DAYS - 1] >= `${LAST_YEAR}-12-31`}
          onClick={() => setFirstDate(addDays(firstDate, 1))}
        >
          <ArrowForwardIosIcon fontSize="small" />
        </button>
      </div>

      <select
        className="city"
        aria-label="City"
        value={pickedCities[day.date] ?? day.city}
        onChange={(event) => setPickedCities({ ...pickedCities, [day.date]: event.target.value })}
      >
        <option value="">Choose a city</option>
        {cities.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>

      <ol className="activities">
        {day.activities.map((activity, index) => (
          <li key={activity.id}>
            <span className="marker">{index + 1}</span>
            {openForm === activity.id ? (
              <ActivityForm
                activity={activity}
                location={activity.location}
                onSave={(info) => onEdit(activity.id, info)}
                onCancel={() => onOpenForm(null)}
              />
            ) : (
              <div className={activity.id === selectedId ? 'activity selected' : 'activity'}>
                <time>{activity.time}</time>
                <div>
                  <h2>
                    {activity.location ? (
                      <button
                        type="button"
                        className="show-on-map"
                        title="Show on the map"
                        onClick={() => onSelectActivity(activity.id)}
                      >
                        {activity.name}
                      </button>
                    ) : (
                      activity.name
                    )}
                  </h2>
                  <p className="muted">
                    {[activity.location?.name ?? activity.place, activity.duration].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <div className="activity-buttons">
                  <button
                    type="button"
                    aria-label={`Edit ${activity.name}`}
                    onClick={() => onOpenForm(activity.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${activity.name}`}
                    onClick={() => setToDelete(activity)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>

      {openForm === 'new' ? (
        <ActivityForm location={newLocation} onSave={onAdd} onCancel={() => onOpenForm(null)} />
      ) : (
        <button type="button" className="add-activity" onClick={() => onOpenForm('new')}>
          + Add activity
        </button>
      )}

      {toDelete && (
        <DeleteDialog
          name={toDelete.name}
          onDelete={() => {
            onDelete(toDelete.id)
            setToDelete(null)
          }}
          onCancel={() => setToDelete(null)}
        />
      )}
    </section>
  )
}

export default Planner
