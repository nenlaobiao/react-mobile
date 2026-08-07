// src/pages/user/router.tsx
import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
const UserInfo = lazy(() => import('./userinfo'))

export  const userRoutes: RouteObject[] = [
  {
    path: 'userinfo',
    element: <UserInfo />,
  },
]
