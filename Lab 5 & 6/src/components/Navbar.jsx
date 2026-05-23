import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'

import { useLanguage } from '../context/LanguageContext'
import useThemeStore from '../store/useThemeStore'
import { Button } from './ui/button'

function Navbar() {
  const { theme, toggleTheme } = useThemeStore()
  const { language, toggleLanguage } = useLanguage()
  const cartCount = useSelector((state) => state.cart.cartItems.length)

  return (
    <nav className={theme === 'light' ? 'fixed inset-x-0 top-0 z-50 border-b bg-background/95 shadow-sm backdrop-blur' : 'fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-900/95 text-white shadow-sm backdrop-blur'}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <h1 className="text-lg font-semibold">
          {language === 'en' ? 'Welcome' : 'مرحباً'}
        </h1>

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
              to="/register"
              className={({ isActive }) =>
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }
            >
              Register
            </NavLink>
          </Button>

          <Button asChild variant="ghost" size="lg">
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }
            >
              Cart ({cartCount})
            </NavLink>
          </Button>

          <Button variant="outline" size="lg" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Light'}
          </Button>

          <Button variant="outline" size="lg" onClick={toggleLanguage}>
            {language === 'en' ? 'AR' : 'EN'}
          </Button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
