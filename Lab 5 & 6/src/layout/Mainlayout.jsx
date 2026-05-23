import { Outlet } from 'react-router'

import Navbar from '../components/Navbar'
import useThemeStore from '../store/useThemeStore'

function MainLayout() {
  const { theme } = useThemeStore()

  return (
    <div className={theme === 'light' ? 'min-h-screen bg-background' : 'min-h-screen bg-slate-950 text-white'}>
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-20">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
