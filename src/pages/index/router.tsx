// src/pages/index/router.tsx
import { lazy} from "react"
import type { RouteObject } from 'react-router-dom'

const Index = lazy(() => import('./index'))
const Category = lazy(() => import('./category'))
const Cart = lazy(() => import('./cart'))
const User = lazy(() => import('./user'))

export const indexRoutes: RouteObject[] =[
            {
                index: true,
                element: <Index />,
                handle: {
                    title: '首页',
                    auth: false,
                    tabbar: true,
                },
            },
            {
                path: "category",
                element: <Category />,
                handle: {
                    title: '分类',
                    auth: false,
                    tabbar: true,

                },
            },
            {
                path: "cart",
                element: <Cart />,
                handle: {
                    title: '购物车',
                    auth: false,
                    tabbar: true,

                },
            },
            {
                path: 'user',
                element: <User />,
                handle: {
                    auth: false,
                    tabbar: true,
                },
            },
]