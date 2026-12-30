import type { ReactNode } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

type Props = {
  title: string
  text: string
  children?: ReactNode
}

function SimplePage({ title, text, children }: Props) {
  return (
    <Paper
      component="section"
      elevation={0}
      sx={{ gridColumn: '1 / -1', alignSelf: 'start', px: 2.5, py: 2, borderRadius: 1.5 }}
    >
      <Typography variant="h1">{title}</Typography>
      <Typography variant="body2" color="textSecondary">
        {text}
      </Typography>
      {children}
    </Paper>
  )
}

export default SimplePage
