import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { Toast } from 'tdesign-mobile-react';
import { LoadIcon } from 'tdesign-icons-react';
// ========== 类型定义 ==========

/** 后端统一返回格式 */
export interface ApiResponse<T = unknown> {
    code: number
    msg: string
    data: T
}

/** Loading 计数 */
let loadingCount = 0

function closeLoading() {
    if (loadingCount > 0) loadingCount--
    if (loadingCount === 0) {
        // TODO: 替换为你使用的 UI 库 loading 关闭
        // 例如 TDesign: Toast.hideLoading()
        Toast.clear();
    }
}

function showLoading(msg: string) {
    loadingCount++
    if (loadingCount === 1) {
        // TODO: 替换为你使用的 UI 库 loading 显示
        Toast({
            message: msg,
            direction: 'column',
            duration: 10000,
            preventScrollThrough: true,
            showOverlay: true,
            icon: <LoadIcon fillColor='transparent' strokeColor='currentColor' strokeWidth={2} />
        });
    }
}

const defaultCustom = {
    showSuccess: false,
    successMsg: '',
    showError: true,
    errorMsg: '',
    showLoading: true,
    loadingMsg: '加载中',
    auth: false,
}

const service: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.SHOPRO_DEV_BASE_URL || '/api',
    timeout: 8000,
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
})

// ========== 请求拦截器 ==========
service.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        config.custom = { ...defaultCustom, ...config.custom }

        // 需授权但未登录
        if (config.custom.auth) {
            const token = localStorage.getItem('token')
            if (!token) {
                console.error('请先登录')
                return Promise.reject(new Error('请先登录'))
            }
        }

        // 显示 loading
        if (config.custom.showLoading) {
            showLoading(config.custom.loadingMsg || '加载中')  // 加个默认值
        }

        // 自动携带 token
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.set('Authorization', token);
        }

        return config
    },
    (error: AxiosError<ApiResponse>) => Promise.reject(error)
)

// ========== 响应拦截器 ==========
service.interceptors.response.use(
    (response: AxiosResponse<ApiResponse>) => {
        const config = response.config;

        if (config.custom?.showLoading) {
            closeLoading()
        }

        const res = response.data

        if (res.code === 0) {
            if (res.msg && config.custom?.showSuccess) {
                console.log('成功:', config.custom.successMsg || res.msg)
            }
            return response
        }

        // 业务错误
        if (config.custom?.showError) {
            console.error('错误:', config.custom.errorMsg || res.msg || '服务器开小差啦,请稍后再试~')
        }
        return Promise.reject(new Error(res.msg || '请求失败'))
    },
    (error: AxiosError<ApiResponse>) => {
        if (error.config?.custom?.showLoading) closeLoading()

        let errorMessage = '网络请求出错'
        if (error.response) {
            const { status } = error.response
            switch (status) {
                case 400: errorMessage = '请求错误'; break
                case 401:
                    errorMessage = '您的登录已过期'
                    localStorage.removeItem('token')
                    break
                case 403: errorMessage = '拒绝访问'; break
                case 404: errorMessage = '请求出错'; break
                case 408: errorMessage = '请求超时'; break
                case 429: errorMessage = '请求频繁, 请稍后再访问'; break
                case 500: errorMessage = '服务器开小差啦,请稍后再试~'; break
                case 501: errorMessage = '服务未实现'; break
                case 502: errorMessage = '网络错误'; break
                case 503: errorMessage = '服务不可用'; break
                case 504: errorMessage = '网络超时'; break
                case 505: errorMessage = 'HTTP版本不受支持'; break
            }
        } else if (error.message?.includes('timeout')) {
            errorMessage = '请求超时'
        } else if (error.message?.includes('Network')) {
            errorMessage = navigator.onLine ? '服务器异常' : '请检查您的网络连接'
        }

        if (error.config?.custom?.showError !== false) {
            console.error('错误:', errorMessage)
        }

        return Promise.reject(error)
    }
)

// ========== URL 处理 ==========
function handleUrl(url: string): string {
    const apiPath = import.meta.env.SHOPRO_API_PATH || ''
    if (url[0] !== '/') {
        return apiPath + url
    }
    return url
}

// ========== 导出请求方法 ==========
export function get<T = unknown, P = unknown>(
    url: string,
    params?: P,
    config?: AxiosRequestConfig
): Promise<T> {
    return service
        .get<ApiResponse<T>>(handleUrl(url), {
            params,
            ...config,
        })
        .then(res => res.data.data)
}
export function post<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
): Promise<T> {
    return service
        .post<ApiResponse<T>>(handleUrl(url), data, config)
        .then(res => res.data.data)
}
export function put<T = unknown, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
): Promise<T> {
    return service
        .put<ApiResponse<T>>(handleUrl(url), data, config)
        .then(res => res.data.data)
}

export function del<T = unknown>(
    url: string,
    config?: AxiosRequestConfig
): Promise<T> {
    return service
        .delete<ApiResponse<T>>(handleUrl(url), config)
        .then(res => res.data.data)
}

export default service