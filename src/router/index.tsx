import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import AuthRoute from '@/router/authroute'
import Home from '@/pages/index/index'
import User from '@/pages/index/user'
import Login from '@/pages/login'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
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

])

export default router