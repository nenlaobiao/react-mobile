// src/pages/shop/routes.tsx
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'

const Search = lazy(() => import('./search'))
const Category = lazy(() => import('../index/category'))

export const shopRoutes: RouteObject[] = [
  {
    path: 'search',
    element: <Search />,
  },
  {
    path : 'category',
    element: <Category />,
  },
]