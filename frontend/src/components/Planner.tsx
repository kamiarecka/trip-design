import type { Day } from '../data'

type Props = {
  days: Day[]
  selected: number
  onSelect: (index: number) => void
}

function Planner({ days, selected, onSelect }: Props) {
  const day = days[selected]

  return (
    <section className="planner">
      <h1>Rome, Italy</h1>
      <p className="muted">12–16 May 2027 · 5 days</p>

      <div className="days">
        {days.map(({ date }, index) => (
          <button
            key={date}
            type="button"
            className="day"
            aria-pressed={index === selected}
            onClick={() => onSelect(index)}
          >
            <span>May</span>
            <strong>{date}</strong>
          </button>
        ))}
      </div>

      <h2>
        Day {selected + 1} — {day.title}
      </h2>

      <ol className="activities">
        {day.activities.map((activity, index) => (
          <li key={activity.time}>
            <span className="marker">{index + 1}</span>
            <div className="activity">
              <time>{activity.time}</time>
              <div>
                <h3>{activity.name}</h3>
                <p className="muted">{activity.details}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <button type="button" className="add-activity">
        + Add activity
      </button>
    </section>
  )
}

export default Planner
