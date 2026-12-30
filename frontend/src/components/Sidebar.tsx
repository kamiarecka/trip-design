import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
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
    <List
      component="nav"
      aria-label="Main menu"
      disablePadding
      sx={{
        display: 'flex',
        flexDirection: { xs: 'row', md: 'column' },
        gap: 1,
        px: 1.25,
        py: { xs: 1, md: 3 },
        overflowX: { xs: 'auto', md: 'visible' },
        scrollbarWidth: 'thin',
        bgcolor: 'background.paper',
      }}
    >
      {items.map(({ label, path }) => (
        <ListItemButton
          key={path}
          component={NavLink}
          to={path}
          sx={{
            flex: 'none',
            borderRadius: 1,
            color: 'text.secondary',
            whiteSpace: 'nowrap',
            '&.active': { bgcolor: 'primary.main', color: 'primary.contrastText' },
          }}
        >
          {label}
        </ListItemButton>
      ))}
    </List>
  )
}

export default Sidebar
