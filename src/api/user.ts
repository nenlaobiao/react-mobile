import { extend } from 'lodash-es'
import { get, post, put, del } from './request'
import { type UserInfoState, type UserNumData } from "@/types/user"


// ================= 类型 =================

export interface LoginParams {
  account: string
  password: string
}
export interface SmsRegisterParams {
  mobile: string
  password: string
  code: string | number
}

// ================= 接口 =================
/** 登录 */
export const accountLogin = (params: LoginParams) =>
  post('/user/api/user/accountLogin', params)

/** 短信注册 */
export const smsRegister = (params: SmsRegisterParams) =>
  post('/user/api/user/smsRegister', params)

/** 获取用户信息 */
export const profile = () =>
  get<UserInfoState>('/user/api/user/profile', {}, { custom: { showLoading: false, auth: true } })
/** 获取用户优惠券、等资产信息 */
export const data = () =>
  get<UserNumData>('user/user/data', {}, { custom: { showLoading: false, auth: true } })