import { useMemo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

interface GoOptions {
    replace?: boolean
    state?: any
}

export function useRouter() {
    const navigate = useNavigate()
    const location = useLocation()

    // 解析当前 URL 的 query 参数
    const query = useMemo(
        () => Object.fromEntries(new URLSearchParams(location.search)),
        [location.search]
    )

    function go(
        path: string,
        params?: Record<string, string | number | boolean>,
        options?: GoOptions
    ) {
        if (params) {
            const search = new URLSearchParams()
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    search.append(key, String(value))
                }
            })
            const queryStr = search.toString()
            if (queryStr) {
                path = `${path}${path.includes('?') ? '&' : '?'}${queryStr}`
            }
        }

        navigate(path, {
            replace: options?.replace ?? false,
            state: options?.state,
        })
    }

    function back(defaultPath = '/') {
        if (location.key !== 'default') {
            navigate(-1)
        } else {
            navigate(defaultPath, { replace: true })
        }
    }

    /**
     * 跳转到登录页，并记住当前想访问的完整路径
     * 用在路由守卫 / 接口 401 拦截等场景
     * @param loginPath 登录页路径，默认 /login
     */
    function redirectToLogin(loginPath = '/login') {
        // 已经在登录页，不重复跳转
        if (location.pathname === loginPath) {
            return
        }
        // 当前完整路径（含 query 和 hash），登录后要跳回这里
        const from = location.pathname + location.search + location.hash
        navigate(loginPath, {
            replace: true,          // 用 replace，避免登录页残留在历史里
            state: { from },        // 把来源路径塞进 state
        })
    }

    /**
     * 登录成功后调用，跳回登录前想去的页面
     * 读不到来源时回到 defaultPath
     * @param defaultPath 兜底路径，默认 /
     */
    function redirectBack(defaultPath = '/') {
        const from = (location.state as { from?: string })?.from
        navigate(from || defaultPath, { replace: true })
    }

    return {
        go,
        back,
        location,
        query,
        redirectToLogin,
        redirectBack,
    }
}