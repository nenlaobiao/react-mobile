import { get, post, put, del } from './request.'

// ================= 类型 =================

export interface UserInfo {
  id: number
  name: string
  age: number
  email: string
}

export interface UserListParams {
  page: number
  size: number
  keyword?: string
}

export interface UserForm {
  name: string
  age: number
  email: string
}

// ================= 接口 =================

/**
 * 获取用户列表
 */
export const getUserList = (params: UserListParams) =>
  get<UserInfo[]>('/user/list', params)

/**
 * 获取用户详情
 */
export const getUserDetail = (id: number) =>
  get<UserInfo>(`/user/detail/${id}`)

/**
 * 新增用户
 */
export const addUser = (data: UserForm) =>
  post<UserInfo>('/user/add', data)

/**
 * 更新用户
 */
export const updateUser = (data: UserForm & { id: number }) =>
  put<UserInfo>('/user/update', data)

/**
 * 删除用户
 */
export const deleteUser = (id: number) =>
  del<void>(`/user/delete/${id}`)