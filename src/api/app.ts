import { get, post, put, del } from './request'


// ================= 类型 =================

export interface SendSmsData{
  mobile: string | number
  event: string
}

// ================= 接口 =================
/** 发送短信 */
export const sendSms = (data:SendSmsData)=>
  post('sendSms',data)

