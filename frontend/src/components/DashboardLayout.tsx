import { Suspense } from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

function DashboardLayout() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplate: { xs: 'auto auto 1fr / minmax(0, 1fr)', md: 'auto 1fr / 200px 1fr' },
        minHeight: '100vh',
      }}
    >
      <AppBar
        position="static"
        elevation={0}
        sx={{ gridColumn: '1 / -1', bgcolor: 'grey.500', color: 'common.white' }}
      >
        <Toolbar
          disableGutters
          sx={{ flexWrap: { xs: 'wrap', md: 'nowrap' }, columnGap: { xs: 2, md: 0 }, rowGap: 0.5, px: 2.5, py: 1 }}
        >
          <Typography component="span" sx={{ width: { md: 210 }, fontSize: 24 }}>
            TripStudio
          </Typography>
          <Typography component="span" sx={{ fontSize: 18 }}>
            My trips / Italy 2027
          </Typography>
          <Button variant="contained" color="primary" sx={{ ml: 'auto', px: 2.75 }}>
            Share trip
          </Button>
        </Toolbar>
      </AppBar>
      <Sidebar />
      <Box
        component="main"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(340px, 1fr) minmax(0, 1.2fr)' },
          alignContent: { xs: 'start', md: 'normal' },
          gap: 2,
          p: 2,
        }}
      >
        <Suspense
          fallback={
            <Typography variant="body2" color="textSecondary">
              Loading…
            </Typography>
          }
        >
          <Outlet />
        </Suspense>
      </Box>
    </Box>
  )
}

export default DashboardLayout
