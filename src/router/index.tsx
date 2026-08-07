import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/Layout'
import AuthRoute from '@/router/authroute'
import Login from '@/pages/login/index'
import Register from '@/pages/login/register'

import { indexRoutes } from '@/pages/index/router'
import { shopRoutes } from '@/pages/shop/router'
import { publicRoutes } from '@/pages/public/router'
import { userRoutes } from '@/pages/user/router'

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: indexRoutes,
    },
    {
        path: 'user',
        element: <AuthRoute />,
        children: userRoutes
    },
    {
        path: 'public',
        children: publicRoutes
    },
    {
        path: 'shop',
        children: shopRoutes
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

export function forceLoginRedirect(
    loginPath = '/login'
) {

    const from =
        window.location.pathname +
        window.location.search +
        window.location.hash


    // 已经在登录页，不重复跳转
    if (window.location.pathname === loginPath) {
        return
    }

    router.navigate(loginPath, {
        replace: true,
        state: {
            from
        }
    })
}

export default router