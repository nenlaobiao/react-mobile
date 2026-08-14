// src/components/goods-card/index.tsx
import type React from "react"
import type { GoodsItem } from "@/types/goods"
import clsx from "clsx"
import { cdn } from "@/utils/oss"
import { isArray } from "lodash"
import "./index.scss"
interface Props {
    data: GoodsItem
    type?: 'col' | 'row'
    line?: boolean
    children?: React.ReactNode
}
export default function GoodsCard({ data, type = 'row', line = true, children }: Props) {
    return (
        <div className={clsx('goods-card flex p-x-[10px] border-rd-[10px]', type)}>
            <img className="goods-image m-y-[10px]" src={cdn(data.image)} alt="商品图片" />
            <div className={clsx("goods-info  m-l-[15px] p-y-[10px] flex-1 flex flex-col justify-between", { bottomline: line })} >
                <div className="goods-info-top">
                    <span className="title line-clamp-2">{data.title}</span>
                    <span className="subtitle line-clamp-1">{data.subtitle}</span>
                </div>
                <div className="goods-info-bottom flex items-end justify-between">
                    <div className="price-box">
                        <span className="rmb">￥</span>
                        <span className="price">{isArray(data.price) ? data.price[0] : data.price}</span>
                        {Number(data.original_price) > 0 && <span className="original line-through">￥{data.original_price}</span>}
                    </div>
                    {children}
                </div>
            </div>
        </div>
    )
}