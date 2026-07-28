// store/sms.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// 4 种短信类型
export type SmsEvent = 'changeMobile' | 'resetPassword' | 'smsLogin' | 'smsRegister'

interface SmsState {
    // 每个 event 各自的“上次发送时间戳”，未发送过则没有该 key
    times: Partial<Record<SmsEvent, number>>
    // 记录哪些 event 已经发过一次（用于“获取验证码 / 重新获取”文案）
    sent: Partial<Record<SmsEvent, boolean>>
    setSmsTime: (event: SmsEvent, time: number) => void
}

export const useSmsStore = create<SmsState>()(persist(
    (set) => ({
        times: {},
        sent: {},
        setSmsTime: (event, time) =>
            set((state) => ({
                times: { ...state.times, [event]: time },
                sent: { ...state.sent, [event]: true },
            })),
    }),
    {
        name: 'sms-storage', // 存储的名称
    }
))