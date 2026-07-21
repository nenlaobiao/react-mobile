import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/App'
import AuthRoute from '@/router/authroute'
import Home from '@/pages/index/index'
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
                path: 'user',
                element: <User />,
                handle: {
                    title: '用户中心',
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