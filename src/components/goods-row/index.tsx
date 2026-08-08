// src/components/goods-row/index.tsx
import type React from "react" 
import type { GoodsItem } from "@/types/goods"
import  clsx from "clsx"
import {cdn} from "@/utils/oss"
import {isArray} from "lodash"
import "./index.scss"
interface Props{
    data:GoodsItem,
    line?:boolean,
    children?:React.ReactNode
}
export default function GoodsRow ({data,line=true,children}:Props){
    return (
        <div className="goods-row flex h-[100px] m-t-[20px]">
            <img className="goods-image " src={cdn(data.image)}  alt="商品图片"/>
            <div className={clsx("goods-info  h-[100px] m-l-[15px] p-b-[10px] flex flex-col justify-between",{bottomline:line})} >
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