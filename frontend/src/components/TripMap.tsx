import type { Day } from '../data'

// Static drawing, to be replaced with a real map library.
// The viewBox is always fully visible; roads run past it to fill any map shape.
function TripMap({ day }: { day: Day }) {
  return (
    <section className="map" aria-label="Map">
      <svg viewBox="0 0 374 476" aria-hidden="true">
        <g fill="none" stroke="#d3d6cb" strokeWidth="4">
          <path d="M-720 -534 L160 198 L1280 1066 M-720 106 L160 198 L1280 310 M100 -834 L160 198 L280 1566" />
          <path d="M-720 906 L160 198 L1280 -694 M-720 844 L1280 -396" />
        </g>
        <g fill="none" stroke="#fff" strokeWidth="11">
          <path d="M-720 -194 L160 198 L1280 718 M-720 538 L160 198 L1280 -414" />
          <path d="M680 -834 L160 198 L-400 1326 M286 -260 L341 740 M103 -260 L62 740 M160 198 L1000 1206" />
        </g>
        <path
          d="M-155 -240 L30 -40 C150 90 120 120 80 175 C30 250 80 290 115 330 C165 390 120 430 20 510 L-230 710"
          fill="none"
          stroke="#aed8e6"
          strokeWidth="22"
        />
        <polyline
          points={day.route}
          fill="none"
          stroke="#2f6f5e"
          strokeWidth="4"
          strokeDasharray="8 5"
        />
        {day.activities.map(({ name, x, y }, index) => (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle r="16" fill="#2f6f5e" stroke="#fff" strokeWidth="3" />
            <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="15">
              {index + 1}
            </text>
          </g>
        ))}
      </svg>

      <input type="search" placeholder="Search for a place..." aria-label="Search for a place" />
      <p className="route-summary">{day.summary}</p>
    </section>
  )
}

export default TripMap
