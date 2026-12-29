import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import DashboardLayout from './components/DashboardLayout'

const ItineraryPage = lazy(() => import('./pages/ItineraryPage'))
const ExplorePage = lazy(() => import('./pages/ExplorePage'))
const BudgetPage = lazy(() => import('./pages/BudgetPage'))
const ReservationsPage = lazy(() => import('./pages/ReservationsPage'))
const PackingListPage = lazy(() => import('./pages/PackingListPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Navigate to="/itinerary" replace />} />
        <Route path="itinerary" element={<ItineraryPage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="budget" element={<BudgetPage />} />
        <Route path="reservations" element={<ReservationsPage />} />
        <Route path="packing-list" element={<PackingListPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
