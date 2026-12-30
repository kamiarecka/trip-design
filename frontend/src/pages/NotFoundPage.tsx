import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router'
import SimplePage from '../components/SimplePage'

function NotFoundPage() {
  return (
    <SimplePage title="Page not found" text="This page does not exist.">
      <Link component={RouterLink} to="/" color="textPrimary">
        Go to the home page
      </Link>
    </SimplePage>
  )
}

export default NotFoundPage
