import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'

function DashboardLayout() {
  return (
    <div className="app">
      <header className="header">
        <span className="logo">TripStudio</span>
        <span className="breadcrumb">My trips / Italy 2027</span>
        <button type="button" className="share">
          Share trip
        </button>
      </header>
      <Sidebar />
      <main className="content">
        <Suspense fallback={<p className="muted">Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default DashboardLayout
