import { create } from 'zustand'

import { persist } from 'zustand/middleware'
import type { AppConfig } from "@/types/app"
import API from "@/api"

interface AppInfoState {
    isFirst: boolean // 是否第一次进入应用
    info: AppConfig
    initDone:boolean // 加载完成
    setAppInfo: (fn: (state: AppInfoState) => Partial<AppInfoState>) => void
    init: () => Promise<string>
}


export const useAppStore = create<AppInfoState>()(persist(
    (set) => ({
        isFirst: true,
        initDone:false,
        info: {
            name: '', // 商城名称
            logo: '', // logo
            version: '', // 版本号
            cdnurl: '', // 云存储域名
            filesystem: '', // 云存储平台
            user_protocol: {}, // 用户协议
            privacy_protocol: {}, // 隐私协议
            about_us: {}, // 关于我们
            copyright: '', // 版权信息 I
            copytime: '', // 版权信息 II
        },
        setAppInfo: (fn) => set((state) => ({ ...state, ...fn(state) })),
        init: async () => {
            set((state)=>({...state,initDone:false}))
            try {
                let { error, data , msg} = await API.app.init()
                if (error == 0) {
                    set((state)=>({...state,info:data.app}))
                }
                set((state)=>({...state,initDone:error === 0}))
                return msg
            } catch (error) {
                console.error('初始化失败',error)
                return '初始化失败'
            }
        }
    }),
    {
        name: 'app-storage', // 存储的名称
    }
))