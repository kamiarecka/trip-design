import { NavLink } from 'react-router'

const items = [
  { label: 'Itinerary', path: '/itinerary' },
  { label: 'Explore', path: '/explore' },
  { label: 'Budget', path: '/budget' },
  { label: 'Reservations', path: '/reservations' },
  { label: 'Packing list', path: '/packing-list' },
  { label: 'Settings', path: '/settings' },
]

function Sidebar() {
  return (
    <nav className="sidebar" aria-label="Main menu">
      {items.map(({ label, path }) => (
        <NavLink key={path} to={path} className="menu-item">
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export default Sidebar
