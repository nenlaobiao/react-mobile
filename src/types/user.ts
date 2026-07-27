/** 用户信息 */
export interface UserInfoState {
    status_text: string
    gender_text: string
    id: number
    /** 用户名 */
    username: string | null
    /** 昵称 */
    nickname: string
    /** 手机号 */
    mobile: string
    /** 头像 */
    avatar: string
    /** 性别 */
    gender: number
    /** 余额 */
    money: number | string
    /** 佣金 */
    commission: number | string
    /** 积分 */
    score: number | string
    /** 邮箱 */
    email: string | null
    status: 'normal' | string
    /** 认证字段 */
    verification: {
        /** 是否设置用户名 */
        username: boolean
        /** 是否设置手机号 */
        mobile: boolean
        /** 是否设置密码 */
        password: boolean
        /** 是否设置邮箱 */
        email: boolean
    }
    parent_user_id: number | null
    total_consume: number | string
    parent_user: any | null
    third_oauth: unknown[]
}
export interface UserNumData {
    coupons_num: string | number,
    order_num: {
        aftersale: string | number,
        nocomment: string | number,
        noget: string | number,
        nosend: string | number,
        unpaid: string | number,
    },
}