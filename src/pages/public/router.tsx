// src/pages/public/routes.tsx
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'

const RichText = lazy(() => import('./richtext'))

export const publicRoutes: RouteObject[] = [
  {
    path: 'richtext',
    element: <RichText />,
  },
]
