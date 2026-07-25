import { get, post, put, del } from './request.'

// ================= 类型 =================

export interface LoginParams{
  account: string
  password: string
}


// ================= 接口 =================

export const accountLogin = (params:LoginParams)=>
  post('/user/api/user/accountLogin',params)