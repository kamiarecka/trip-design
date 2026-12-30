import { useState } from 'react'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import ToggleButton from '@mui/material/ToggleButton'
import Typography from '@mui/material/Typography'
import { cities, days, type Activity, type ActivityInfo, type Day, type Location } from '../data'
import { addDays, FIRST_YEAR, formatDate, LAST_YEAR } from '../dates'
import ActivityCard from './ActivityCard'
import ActivityForm from './ActivityForm'
import DeleteDialog from './DeleteDialog'
import MonthPicker from './MonthPicker'
import PlainSelect from './PlainSelect'

const VISIBLE_DAYS = 5

type Props = {
  day: Day
  openForm: number | 'new' | null
  newLocation?: Location
  selectedId?: number
  onSelectDay: (date: string) => void
  onOpenForm: (form: number | 'new' | null) => void
  onSelectActivity: (id: number) => void
  onAdd: (info: ActivityInfo) => void
  onEdit: (id: number, info: ActivityInfo) => void
  onDelete: (id: number) => void
}

function Planner({
  day,
  openForm,
  newLocation,
  selectedId,
  onSelectDay,
  onOpenForm,
  onSelectActivity,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const [firstDate, setFirstDate] = useState(days[0].date)
  const visibleDates = Array.from({ length: VISIBLE_DAYS }, (_, index) => addDays(firstDate, index))
  const [toDelete, setToDelete] = useState<Activity | null>(null)
  const [pickedCities, setPickedCities] = useState<Record<string, string>>({})

  return (
    <Paper component="section" elevation={0} sx={{ px: 2.5, py: 2, borderRadius: 1.5 }}>
      <Typography variant="h1">
        <MonthPicker
          month={visibleDates[Math.floor(VISIBLE_DAYS / 2)].slice(0, 7)}
          onChange={(month) => setFirstDate(`${month}-01`)}
        />
      </Typography>

      <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5, my: 1.75 }}>
        <IconButton
          size="small"
          aria-label="Previous day"
          disabled={visibleDates[0] <= `${FIRST_YEAR}-01-01`}
          onClick={() => setFirstDate(addDays(firstDate, -1))}
        >
          <ArrowBackIosIcon fontSize="small" sx={{ translate: '4px' }} />
        </IconButton>
        <Box
          sx={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: `repeat(${VISIBLE_DAYS}, 1fr)`,
            gap: 1,
          }}
        >
          {visibleDates.map((date) => (
            <ToggleButton
              key={date}
              value={date}
              color="primary"
              selected={date === day.date}
              onChange={() => date !== day.date && onSelectDay(date)}
              sx={{
                flexDirection: 'column',
                px: 0,
                py: 1,
                border: 0,
                bgcolor: 'background.default',
                color: 'text.primary',
                '&.Mui-selected, &.Mui-selected:hover': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                },
              }}
            >
              <Typography component="span" sx={{ fontSize: 13 }}>
                {formatDate(date, { month: 'short' })}
              </Typography>
              <Typography component="span" sx={{ fontSize: 19 }}>
                {formatDate(date, { day: 'numeric' })}
              </Typography>
            </ToggleButton>
          ))}
        </Box>
        <IconButton
          size="small"
          aria-label="Next day"
          disabled={visibleDates[VISIBLE_DAYS - 1] >= `${LAST_YEAR}-12-31`}
          onClick={() => setFirstDate(addDays(firstDate, 1))}
        >
          <ArrowForwardIosIcon fontSize="small" />
        </IconButton>
      </Stack>

      <PlainSelect
        label="City"
        value={pickedCities[day.date] ?? day.city}
        onChange={(city) => setPickedCities({ ...pickedCities, [day.date]: city })}
        sx={{ ml: -0.5, fontSize: 18 }}
      >
        <MenuItem value="">Choose a city</MenuItem>
        {cities.map((city) => (
          <MenuItem key={city} value={city}>
            {city}
          </MenuItem>
        ))}
      </PlainSelect>

      <List component="ol" disablePadding sx={{ my: 1.75 }}>
        {day.activities.map((activity, index) => (
          <ListItem
            key={activity.id}
            disablePadding
            sx={{
              gap: 1.25,
              pb: 1,
              '&:not(:last-child)::before': {
                content: '""',
                position: 'absolute',
                top: '50%',
                left: 13,
                height: '100%',
                borderLeft: '2px dashed',
                borderColor: 'divider',
              },
            }}
          >
            <Avatar
              sx={{
                width: 28,
                height: 28,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: 14,
              }}
            >
              {index + 1}
            </Avatar>
            {openForm === activity.id ? (
              <ActivityForm
                activity={activity}
                location={activity.location}
                onSave={(info) => onEdit(activity.id, info)}
                onCancel={() => onOpenForm(null)}
              />
            ) : (
              <ActivityCard
                activity={activity}
                isSelected={activity.id === selectedId}
                onShowOnMap={() => onSelectActivity(activity.id)}
                onEdit={() => onOpenForm(activity.id)}
                onDelete={() => setToDelete(activity)}
              />
            )}
          </ListItem>
        ))}
      </List>

      {openForm === 'new' ? (
        <ActivityForm location={newLocation} onSave={onAdd} onCancel={() => onOpenForm(null)} />
      ) : (
        <Button
          variant="outlined"
          fullWidth
          onClick={() => onOpenForm('new')}
          sx={{ border: '2px dashed' }}
        >
          + Add activity
        </Button>
      )}

      {toDelete && (
        <DeleteDialog
          name={toDelete.name}
          onDelete={() => {
            onDelete(toDelete.id)
            setToDelete(null)
          }}
          onCancel={() => setToDelete(null)}
        />
      )}
    </Paper>
  )
}

export default Planner
