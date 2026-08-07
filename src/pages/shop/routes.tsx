// src/pages/shop/routes.tsx
import { lazy } from 'react'

const Search = lazy(() => import('./search'))
const Category = lazy(() => import('../index/category'))

export default [
  {
    path: 'shop',
    children: [

      {
        path: 'search',
        element: <Search />,
      },
      {
        path: 'category',
        element: <Category />,
      },
    ]
  }
]