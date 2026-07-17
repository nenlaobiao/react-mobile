import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useUserStore } from '@/store/user'
export default function AuthRoute() {
    const isLogin = useUserStore(state => state.isLogin)
    const location = useLocation()
    if (!isLogin) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location.pathname,
                }}
            />
        )
    }
    return <Outlet />
}
