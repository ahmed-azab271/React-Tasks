import { Link } from 'react-router'

import { Button } from '../components/ui/button'

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h2 className="text-3xl font-bold">Page not found</h2>
      <Button asChild>
        <Link to="/">Back to Home</Link>
      </Button>
    </div>
  )
}

export default NotFound
