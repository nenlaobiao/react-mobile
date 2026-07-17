import 'axios';

declare module 'axios' {
    interface AxiosRequestConfig {
        custom?: {
            /** 是否显示操作成功消息，默认 false */
            showSuccess?: boolean
            /** 成功提醒文字，默认使用后端 msg */
            successMsg?: string
            /** 是否显示失败消息，默认 true */
            showError?: boolean
            /** 失败提醒文字，默认使用后端 msg */
            errorMsg?: string
            /** 是否显示 loading，默认 true */
            showLoading?: boolean
            /** loading 提示文字 */
            loadingMsg?: string
            /** 是否需要授权，默认 false */
            auth?: boolean
        }
    }
}