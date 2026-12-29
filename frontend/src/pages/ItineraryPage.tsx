import { useState } from 'react'
import Planner from '../components/Planner'
import TripMap from '../components/TripMap'
import { days, getDay, type Activity, type ActivityInfo, type Draft, type Location } from '../data'

function toLocation({ name, address, lat, lon }: Draft): Location {
  return { name: name.trim(), address, lat, lon }
}

function ItineraryPage() {
  const [selectedDate, setSelectedDate] = useState(days[0].date)
  // Activities of the days changed by the user, by date
  const [changedDays, setChangedDays] = useState<Record<string, Activity[]>>({})
  // Id of the edited activity, or 'new' when adding one
  const [openForm, setOpenForm] = useState<number | 'new' | null>(null)
  // Activity highlighted in the plan and shown on the map
  const [selected, setSelected] = useState<{ id: number } | null>(null)
  // Place marked on the map, but not added to the plan yet
  const [draft, setDraft] = useState<Draft | null>(null)
  // Whether the new activity form was opened to add the draft
  const [isPinningNew, setIsPinningNew] = useState(false)
  const savedDay = getDay(selectedDate)
  const day = { ...savedDay, activities: changedDays[selectedDate] ?? savedDay.activities }
  const newLocation = isPinningNew && draft ? toLocation(draft) : undefined

  function changeForm(form: number | 'new' | null) {
    setOpenForm(form)
    setIsPinningNew(false)
  }

  function selectDay(date: string) {
    setSelectedDate(date)
    setSelected(null)
    changeForm(null)
  }

  function selectActivity(id: number | null) {
    setSelected(id === null ? null : { id })
    setDraft(null)
    setIsPinningNew(false)
  }

  function changeDraft(newDraft: Draft | null) {
    setDraft(newDraft)
    setSelected(null)
    if (!newDraft) setIsPinningNew(false)
  }

  function saveActivities(activities: Activity[]) {
    setChangedDays({
      ...changedDays,
      [selectedDate]: activities.toSorted((a, b) => a.time.localeCompare(b.time)),
    })
  }

  function updateActivity(id: number, changes: Partial<Activity>) {
    saveActivities(
      day.activities.map((activity) => (activity.id === id ? { ...activity, ...changes } : activity)),
    )
  }

  function addActivity(info: ActivityInfo) {
    const id = Math.max(0, ...day.activities.map((activity) => activity.id)) + 1
    saveActivities([...day.activities, { id, ...info, location: newLocation }])
    if (newLocation) selectActivity(id)
    changeForm(null)
  }

  function pin(id: number) {
    if (!draft) return
    updateActivity(id, { location: toLocation(draft) })
    selectActivity(id)
  }

  return (
    <>
      <Planner
        day={day}
        openForm={openForm}
        newLocation={newLocation}
        selectedId={selected?.id}
        onSelectDay={selectDay}
        onOpenForm={changeForm}
        onSelectActivity={selectActivity}
        onAdd={addActivity}
        onEdit={(id, info) => {
          updateActivity(id, info)
          changeForm(null)
        }}
        onDelete={(id) => {
          saveActivities(day.activities.filter((activity) => activity.id !== id))
          if (selected?.id === id) setSelected(null)
        }}
      />
      <TripMap
        date={selectedDate}
        activities={day.activities}
        draft={draft}
        selected={selected}
        onDraftChange={changeDraft}
        onSelect={selectActivity}
        onPin={pin}
        onPinNew={() => {
          setOpenForm('new')
          setIsPinningNew(true)
        }}
        onUnpin={(id) => {
          updateActivity(id, { location: undefined })
          setSelected(null)
        }}
      />
    </>
  )
}

export default ItineraryPage
