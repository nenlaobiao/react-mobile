import { useEffect, useRef } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Toast} from "tdesign-mobile-react"
import { useUserStore } from '@/store/user'
export default function AuthRoute() {
    const isLogin = useUserStore(state => state.isLogin)
    const location = useLocation()
    const warned = useRef(false)

    useEffect(() => {
        if (!isLogin && !warned.current) {
            warned.current = true
            Toast('请登陆后访问')
        }
    }, [isLogin])

    if (!isLogin) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname + location.search + location.hash }}
            />
        )
    }
    return <Outlet />
}
