import { useState } from 'react'
import Planner from './components/Planner'
import Sidebar from './components/Sidebar'
import TripMap from './components/TripMap'
import { days } from './data'

function App() {
  const [selectedDay, setSelectedDay] = useState(0)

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
        <Planner days={days} selected={selectedDay} onSelect={setSelectedDay} />
        <TripMap day={days[selectedDay]} />
      </main>
    </div>
  )
}

export default App
