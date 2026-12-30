import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Activity } from '../data'

type Props = {
  activity: Activity
  isSelected: boolean
  onShowOnMap: () => void
  onEdit: () => void
  onDelete: () => void
}

function ActivityCard({ activity, isSelected, onShowOnMap, onEdit, onDelete }: Props) {
  return (
    <Box
      sx={{
        position: 'relative',
        flex: 1,
        display: 'flex',
        columnGap: 2.5,
        px: 1.5,
        py: 1,
        bgcolor: 'background.default',
        borderRadius: 1,
        boxShadow: isSelected ? 'inset 0 0 0 2px var(--mui-palette-text-primary)' : 'none',
        '&:hover .activity-buttons, &:focus-within .activity-buttons': { opacity: 1 },
        '@media (hover: none)': { flexWrap: 'wrap', rowGap: 1 },
      }}
    >
      <Typography component="time" variant="body2" color="textSecondary" sx={{ lineHeight: '22px' }}>
        {activity.time}
      </Typography>
      <Box>
        <Typography variant="h2">
          {activity.location ? (
            <ButtonBase
              disableRipple
              title="Show on the map"
              onClick={onShowOnMap}
              sx={{
                position: 'static',
                font: 'inherit',
                textAlign: 'left',
                '&::after': { content: '""', position: 'absolute', inset: 0 },
              }}
            >
              {activity.name}
            </ButtonBase>
          ) : (
            activity.name
          )}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {[activity.location?.name ?? activity.place, activity.duration].filter(Boolean).join(' · ')}
        </Typography>
      </Box>
      <Stack
        direction="row"
        className="activity-buttons"
        sx={{
          position: 'absolute',
          top: '50%',
          right: 12,
          translate: '0 -50%',
          gap: 0.5,
          zIndex: 1,
          bgcolor: 'background.default',
          opacity: 0,
          '@media (hover: none)': { position: 'static', translate: 'none', width: '100%', opacity: 1 },
        }}
      >
        <Button size="small" aria-label={`Edit ${activity.name}`} onClick={onEdit} sx={buttonStyle}>
          Edit
        </Button>
        <Button size="small" aria-label={`Delete ${activity.name}`} onClick={onDelete} sx={buttonStyle}>
          Delete
        </Button>
      </Stack>
    </Box>
  )
}

const buttonStyle = {
  bgcolor: 'background.paper',
  '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
}

export default ActivityCard
