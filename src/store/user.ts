import { create } from 'zustand'
import { persist } from 'zustand/middleware'
interface UserInfoState {
    avatar: string, // 头像
    nickname: string, // 昵称
    gender: number, // 性别
    mobile: string, // 手机号
    money: string, // 余额
    commission: string, // 佣金
    score: string, // 积分
    verification: Record<string, unknown>
}


const defaultUser: UserInfoState = {
    avatar: '', // 头像
    nickname: '', // 昵称
    gender: 0, // 性别
    mobile: '', // 手机号
    money: '--', // 余额
    commission: '--', // 佣金
    score: '--', // 积分
    verification: {}, // 认证字段
}

interface UserState {
    userInfo: UserInfoState
    isLogin: boolean
    setUserInfo: (userInfo: UserInfoState) => void
    resetUserInfo: () => void
    setIsLogin: (isLogin: boolean) => void
    set: (fn: (state: UserState) => Partial<UserState>) => void
}

export const useUserStore = create<UserState>()(persist(
    (set) => ({
        userInfo: defaultUser,
        isLogin: false,
        setUserInfo: (userInfo) => set((state) => ({ ...state, userInfo })),
        resetUserInfo: () => set((state) => ({ ...state, userInfo: defaultUser })),
        setIsLogin: (isLogin) => set((state) => ({ ...state, isLogin })),
        set: (fn) => set((state) => ({ ...state, ...fn(state) })),
    }),
    {
        name: 'user-storage', // 存储的名称
    }
))