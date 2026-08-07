import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import Login from '@/pages/login/index'
import Register from '@/pages/login/register'

const modules = import.meta.glob('../pages/**/routes.tsx', { eager: true }) as
    Record<string, { default: RouteObject[] }>

const featureRoutes = Object.values(modules).flatMap(m => m.default)

const router = createBrowserRouter([
    ...featureRoutes,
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