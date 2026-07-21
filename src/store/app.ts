import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppInfoState {
    isFirst: boolean, // 是否第一次进入应用
    setAppInfo: (fn: (state: AppInfoState) => Partial<AppInfoState>) => void
}


export const useAppStore = create<AppInfoState>()(persist(
    (set) => ({
        isFirst: true,
        setAppInfo: (fn) => set((state) => ({ ...state, ...fn(state) })),
    }),
    {
        name: 'app-storage', // 存储的名称
    }
))