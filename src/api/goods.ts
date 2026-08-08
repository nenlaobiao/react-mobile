// src/api/goods.ts
import { get, post, put, del } from './request'
import type { GoodsDetail ,GoodsItem} from "@/types/goods"
import type { SheepList } from "@/types/request"

interface GoodsListParams {
    /** 排序方式 价格、销量、*/
    sort: string
    /** 正序、倒叙 */
    order: string
    /** 分类id */
    category_id: string | number
    /** 搜索词 */
    keyword: string
    /** 分页 */
    page: number
    /** 每页数量 */
    list_rows: number
}

/** 商品详情 */
export const detail = (id: string, params: object) => get<GoodsDetail>(`goods/goods/${id}`, params)
/** 商品列表 */
export const list = (params: GoodsListParams) => get<SheepList<GoodsItem>>('goods/goods', params)
/** 查询商品 */
export const ids = (params: object) => get<SheepList<GoodsItem>>('goods/goods/ids', params)
/** 商品评论 */
export const comment = (id: string, params: object) => get(`goods/comment/${id}`, params)
/** 商品评论类型 */
export const getType = (id: string) => get(`goods/comment/getType/${id}`)
/** 商品活动 */
export const activity = (params: object) => get('goods/goods/activity', params)
/** 商品活动列表 */
export const activityList = (params: object) => get('goods/goods/activityList', params)