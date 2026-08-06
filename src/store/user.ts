import { create } from 'zustand'
import { TokenName } from "@/config"
import { persist } from 'zustand/middleware'
import API from "@/api"
import { type UserInfoState, type UserNumData } from "@/types/user"
import { isEmpty, cloneDeep, clone } from 'lodash-es';
const defaultUser: UserInfoState = {
    status_text: "",
    gender_text: "",
    id: 0,
    username: "",
    nickname: "",
    mobile: "",
    avatar: "/static/img/default_avatar.png",
    gender: 0,
    money: "--",
    commission: "--",
    score: "--",
    email: "",
    status: "",
    verification: {
        username: false,
        mobile: false,
        password: false,
        email: false
    },
    parent_user_id: null,
    total_consume: "--",
    parent_user: null,
    third_oauth: []
}
const defaultNumData: UserNumData = {
    coupons_num: '--',
    order_num: {
        aftersale: 0,
        nocomment: 0,
        noget: 0,
        nosend: 0,
        unpaid: 0,
    },
};

interface UserState {
    /** 用户信息 */
    userInfo: UserInfoState
    /** 是否登录 */
    isLogin: boolean
    /** 上次更用户信息更新时间 */
    lastUpdateTime: number
    /**  */
    numData: UserNumData,
    /** 修改TOKEN */
    setToken(token: string): void
    /** 登陆后执行 */
    loginAfter(): void
    /** 更新用户信息 */
    updateUserData(): void
    /** 重置用户信息 */
    resetUserData(): void
    /** 获取用户信息 */
    getUserInfo(): Promise<UserInfoState>
    getNumData():Promise<void>
}

export const useUserStore = create<UserState>()(persist(
    (set, get) => ({
        userInfo: cloneDeep(defaultUser),
        isLogin: false,
        lastUpdateTime: 0,
        numData: cloneDeep(defaultNumData),
        setToken(token = '') {
            if (token === '') {
                set({ isLogin: false })
                localStorage.removeItem(TokenName)
            } else {
                set({ isLogin: true })
                localStorage.setItem(TokenName, token)
                get().loginAfter()
            }
        },
        loginAfter() {
            get().updateUserData()
        },
        async updateUserData() {
            if (!get().isLogin) {
                get().resetUserData()
                return
            }
            const nowTime = Date.now()
            if (get().lastUpdateTime + 5000 > nowTime) return;
            await get().getUserInfo()
            await get().getNumData()

        },
        async getUserInfo() {
            let { error, data } = await API.user.profile()
            if (error === 0) {
                set({ userInfo: data })
            }
            return data
        },
        resetUserData() {
            set((state) => ({ ...state, userInfo: cloneDeep(defaultUser) ,numData: cloneDeep(defaultNumData)}))
        },
        async getNumData() {
            const { error, data } = await API.user.data();
            if (error === 0) {
                set({ numData: data })
            }
        },
    }),
    {
        name: 'user-storage', // 存储的名称
    }
))