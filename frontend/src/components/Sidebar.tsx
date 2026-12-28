const items = [
  'Overview',
  'Itinerary',
  'Explore',
  'Budget',
  'Reservations',
  'Packing list',
  'Settings',
]

function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main menu">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          className="menu-item"
          aria-current={item === 'Itinerary' ? 'page' : undefined}
        >
          {item}
        </button>
      ))}
    </nav>
  )
}

export default Sidebar
