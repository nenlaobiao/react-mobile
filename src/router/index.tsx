import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/App'
import AuthRoute from '@/router/authroute'
import Home from '@/pages/index/index'
import Category from '@/pages/shop/category'
import Cart from '@/pages/shop/cart'
import User from '@/pages/index/user'
import Login from '@/pages/login/index'
import Register from '@/pages/login/register'

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
                handle: {
                    title: '首页',
                    auth: false,
                },
            },
            {
                path: "category",
                element: <Category />,
                handle: {
                    title: '分类',
                    auth: false,
                },
            },
            {
                path: "cart",
                element: <Cart />,
                handle: {
                    title: '购物车',
                    auth: false,
                },
            },
            {
                path: 'user',
                element: <User />,
                handle: {
                    noNavbar: true,
                    auth: false,
                },
            },
        ],
    },
    {
        element: <AuthRoute />,
        children: [

        ]
    },
    {
        path: 'login',
        element: <Login />,
        handle: {
            title: '登录',
            auth: false,
        },
    },
    {
        path: 'register',
        element: <Register />,
        handle: {
            title: '注册',
            auth: false,
        },
    },
])

export default router