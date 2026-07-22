import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SmsInfoState {
    time: number, // 倒计时时间
    setSmsInfo: (fn: (state: SmsInfoState) => Partial<SmsInfoState>) => void
}


export const useSmsStore = create<SmsInfoState>()(persist(
    (set) => ({
        time: 0,
        setSmsInfo: (fn) => set((state) => ({ ...state, ...fn(state) })),
    }),
    {
        name: 'sms-storage', // 存储的名称
    }
))