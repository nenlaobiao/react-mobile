// src/pages/goods/routes.tsx
import { lazy } from 'react'

const Search = lazy(() => import('./search'))
const List = lazy(() => import('./list'))

export default [
  {
    path: 'goods',
    children: [

      {
        path: 'search',
        element: <Search />,
      },
      {
        path: 'list',
        element: <List />,
      },
    ]
  }
]