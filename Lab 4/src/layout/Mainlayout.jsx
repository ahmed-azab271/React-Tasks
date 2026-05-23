import { Outlet } from 'react-router'

import Navbar from '../components/Navbar'

function MainLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-20">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
