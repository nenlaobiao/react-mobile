// src/api/app.ts
import { get, post, put, del } from './request'
import type {RootConfig} from "@/types/app"

// ================= 类型 =================

export interface SendSmsData{
  mobile: string | number
  event: string
}
export interface Richtext{
  id: string
  title: string
  content: string
}

// ================= 接口 =================
// 初始化
export const init = (id: string | number = '') => get<RootConfig>('init',{templateId:id})

/** 发送短信 */
export const sendSms = (data:SendSmsData)=>
  post('sendSms',data)


export const getRichtext = (id: string) => get<Richtext>(`data/richtext/${id}`)