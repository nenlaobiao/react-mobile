// src/pages/public/routes.tsx
import { lazy } from 'react'

const RichText = lazy(() => import('./richtext'))

export default [
  {
    path: 'public',
    children: [
      {
        path: 'richtext',
        element: <RichText />,
      },
    ]
  }

]
