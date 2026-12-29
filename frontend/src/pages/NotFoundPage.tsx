import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <p className="muted">This page does not exist.</p>
      <Link to="/">Go to the home page</Link>
    </section>
  )
}

export default NotFoundPage
