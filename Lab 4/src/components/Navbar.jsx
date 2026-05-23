import { NavLink } from 'react-router'

import { Button } from './ui/button'

function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <h1 className="text-lg font-semibold">Store</h1>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="lg">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }
            >
              Home
            </NavLink>
          </Button>

          <Button asChild variant="ghost" size="lg">
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }
            >
              Cart
            </NavLink>
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
