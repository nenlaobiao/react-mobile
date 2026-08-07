// src/pages/user/routes.tsx
import { lazy } from 'react'
import AuthRoute from "@/router/authroute"
const UserInfo = lazy(() => import('./userinfo'))

export default [
  {
    path: 'user',
    element: <AuthRoute />,
    children: [
      {
        path: 'userinfo',
        element: <UserInfo />,
      },
    ]
  }
]


