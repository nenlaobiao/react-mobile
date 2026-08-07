// src/pages/index/routes.tsx
import MainLayout from '@/Layout'
import Index from "./index"
import Category from "./category"
import Cart from "./cart"
import User from "./user"

export default [
    {
        path: '/',
        element: <MainLayout />,
        children: [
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
        ],
    },

]