import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'

import MainLayout from './layout/Mainlayout'
import NotFound from './pages/NotFound'
import ProductDetails from './pages/ProductDetails'
import ProductsList from './pages/ProductsList'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ProductsList />,
      },
      {
        path: 'product/:id',
        element: <ProductDetails />,
      },
      {
        path: 'cart',
        lazy: async () => {
          const { default: Component } = await import('./pages/Cart')
          return { Component }
        },
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Suspense used for lazy loading */}
    <Suspense fallback={<div className="flex h-screen items-center justify-center text-2xl font-bold">Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode>,
)
