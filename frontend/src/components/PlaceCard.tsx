import { useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { Activity, Draft } from '../data'

const targetStyle = { px: 1.5, py: 0.75, borderRadius: 1, font: 'inherit' }

type Props = {
  activities: Activity[]
  draft: Draft | null
  activity?: Activity
  onRename: (name: string) => void
  onPin: (id: number) => void
  onPinNew: () => void
  onUnpin: (id: number) => void
  onClose: () => void
}

function PlaceCard({
  activities,
  draft,
  activity,
  onRename,
  onPin,
  onPinNew,
  onUnpin,
  onClose,
}: Props) {
  const [isChoosing, setIsChoosing] = useState(false)
  const [toReplace, setToReplace] = useState<Activity | null>(null)
  const place = draft ?? activity?.location
  if (!place) return null

  return (
    <Paper
      role="group"
      aria-label="Selected place"
      elevation={4}
      sx={{
        position: 'absolute',
        bottom: 52,
        left: 14,
        display: 'grid',
        gap: 1,
        justifyItems: 'start',
        width: 'min(320px, calc(100% - 28px))',
        px: 2,
        py: 1.75,
        overflowWrap: 'anywhere',
      }}
    >
      <IconButton
        size="small"
        aria-label="Close"
        onClick={onClose}
        sx={{ position: 'absolute', top: 8, right: 8 }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
      {draft?.isCustom ? (
        <TextField
          placeholder="Name this place"
          autoFocus
          value={draft.name}
          onChange={(event) => onRename(event.target.value)}
          slotProps={{ htmlInput: { 'aria-label': 'Place name' } }}
          sx={{ width: 'calc(100% - 28px)' }}
        />
      ) : (
        <Typography variant="h2" sx={{ width: 'calc(100% - 28px)' }}>
          {place.name}
        </Typography>
      )}
      <Typography variant="body2" color="textSecondary">
        {place.address || `${place.lat.toFixed(5)}, ${place.lon.toFixed(5)}`}
      </Typography>

      {!draft && activity && (
        <>
          <Typography variant="body2" color="textSecondary">
            In plan: {activity.name}
          </Typography>
          <Button variant="outlined" onClick={() => onUnpin(activity.id)}>
            Remove place from activity
          </Button>
        </>
      )}

      {draft && !isChoosing && (
        <Button
          variant="contained"
          color="primary"
          disabled={!draft.name.trim()}
          onClick={() => setIsChoosing(true)}
        >
          Add to plan
        </Button>
      )}

      {draft && isChoosing && !toReplace && (
        <List
          aria-label="Choose an activity"
          disablePadding
          sx={{ width: '100%', maxHeight: 180, overflowY: 'auto' }}
        >
          {activities.map((option) => (
            <ListItem key={option.id} disablePadding>
              <ListItemButton
                component="button"
                disabled={!draft.name.trim()}
                onClick={() => (option.location ? setToReplace(option) : onPin(option.id))}
                sx={targetStyle}
              >
                {option.time} {option.name}
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton
              component="button"
              disabled={!draft.name.trim()}
              onClick={onPinNew}
              sx={targetStyle}
            >
              + New activity
            </ListItemButton>
          </ListItem>
        </List>
      )}

      {draft && toReplace && (
        <>
          <Typography>
            “{toReplace.name}” already has a place: {toReplace.location?.name}. Replace it?
          </Typography>
          <Stack direction="row" sx={{ gap: 1 }}>
            <Button variant="contained" color="primary" onClick={() => onPin(toReplace.id)}>
              Replace
            </Button>
            <Button onClick={() => setToReplace(null)}>Cancel</Button>
          </Stack>
        </>
      )}
    </Paper>
  )
}

export default PlaceCard
