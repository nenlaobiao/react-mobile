// src/pages/index/index.tsx
import { useRouter } from "@/hooks/useRouter"
import { Search, Navbar, Sticky, Toast, Swiper } from "tdesign-mobile-react"
import { CartIcon,LocationIcon, CaretDownSmallIcon, ChatMessageIcon, ScanIcon } from "tdesign-icons-react"

import { cdn } from "@/utils/oss"
import API from "@/api"
import type {GoodsItem} from "@/types/goods"
import { useEffect ,useState ,useRef} from "react"
import GoodsCard from "@/components/goods-card"
import clsx from "clsx"
import "./index.scss"
export default function Home() {
    const indexPageRef = useRef<HTMLDivElement>(null)
    const { go } = useRouter()
    const [stickyIsFixed, setStickyIsFixed] = useState(false)
    const [goods,setGoods ] = useState({
        list:[] as GoodsItem[] ,
        page:0,
        loadStatus:'',
    })
    const [saleGoods,setSaleGoods ] = useState<GoodsItem[]>([])
    const [menu] = useState([
        { id:1, label:'海鲜水产', icon:'/src/assets/images/index/index/海鲜水产.png' },
        { id:2, label:'粮油', icon:'/src/assets/images/index/index/粮油.png' },
        { id:3, label:'肉禽蛋品', icon:'/src/assets/images/index/index/肉禽蛋品.png' },
        { id:4, label:'水果蔬菜', icon:'/src/assets/images/index/index/水果蔬菜.png' },
        { id:5, label:'速食冷冻', icon:'/src/assets/images/index/index/速食冷冻.png' },
    ])
    function onTapMsg(msg: string) {
        Toast(msg)
    }
    const imageList = [
        "/storage/decorate/20221115/045e097320773c23321a2d3a33a9da0b.png",
    ];
    useEffect(()=>{
        getGoodsList()
        getSaleGoods()
    },[])
    function onStickyScroll(isFixed: boolean) {
        if (stickyIsFixed != isFixed) {
            setStickyIsFixed(isFixed)
        }
    }
    async function getGoodsList() {
        let {error,data} = await API.goods.list()
        if (error == 0) {
            console.log('getGoodsList',data)
            setGoods((prev)=>({
                ...prev,
                page:data.current_page,
                list:data.data
            }))
        }

    }
    async function getSaleGoods() {
        let {error,data} = await API.goods.ids('13,14,15')
        if (error == 0) {
            setSaleGoods(data)
        }
    }
    return (
        <div className="index-page pages-bg-gray">
            <Navbar placeholder fixed={false}
                left={
                    <div className="navbar-left flex items-center" onClick={() => onTapMsg('切换地址:敬请期待')}>
                        <LocationIcon className="font-size-[18px] m-r-[4px]" />海淀区中关村大厦<CaretDownSmallIcon className="font-size-[18px]" />
                    </div>
                }
                right={
                    <div className="navbar-right flex items-center">
                        <ScanIcon className="box-content p-[8px]" onClick={() => onTapMsg('扫码:敬请期待')} />
                        <ChatMessageIcon className="box-content p-[8px]" onClick={() => onTapMsg('消息:敬请期待')} />
                    </div>
                }
            />
            <Sticky container={() => indexPageRef.current!}  onScroll={(context) => onStickyScroll(context.isFixed)} >
                <div className={clsx('sticky-content p-x-[15px] p-y-[10px]', { isFixed: stickyIsFixed })} onClick={() => go('/goods/search')}>
                    <Search
                        shape="round"
                        readonly
                        placeholder="吃出美好生活"
                    />
                </div>
            </Sticky>
            <div className="tdesign-demo-block-wrap p-x-[12px]">
                <Swiper
                    height="120px"
                    interval={3000}
                    duration={500}
                    autoplay={true}
                    defaultCurrent={1}
                    navigation={{ type: 'dots-bar' }}
                >
                    {imageList.map((item, index) => (
                        <Swiper.SwiperItem key={index}>
                            <img style={{ height: '100%' ,objectFit:"fill"}} src={cdn(item)} />
                        </Swiper.SwiperItem>
                    ))}
                </Swiper>
            </div>
            <div className="menu flex items-center justify-between p-x-[12px] p-t-[10px]">
                {menu.map((item)=>(
                    <div className="menu-item flex flex-col items-center" onClick={()=>onTapMsg(item.label)}>
                        <img className="item-icon" src={item.icon} alt="" />
                        <span className="item-label">{item.label}</span>
                    </div>
                ))}
            </div>
            <div className="great-price mx-[12px] mt-[12px] px-[10px] py-[12px] rounded-[10px] overflow-hidden">
                <div className="great-price__head flex items-center justify-between mb-[10px]">
                    <div className="great-price__left flex items-center min-w-0">
                        <span className="great-price__title">超划算</span>
                        <span className="great-price__tag ml-[6px] px-[6px] py-[1px] rounded-[3px] shrink-0">冬日礼遇</span>
                    </div>
                    <div className="great-price__more flex items-center shrink-0" onClick={()=>onTapMsg('查看全部')}>
                        查看全部
                    </div>
                </div>
                <div className="great-price__grid grid grid-cols-3 gap-[8px]">
                    {saleGoods.map(sale=>(
                        <div className="great-price__item min-w-0 overflow-hidden" key={sale.id}>
                            <img className="great-price__img w-full aspect-square rounded-[6px]" src={cdn(sale.image)} alt="商品图片" loading="lazy" />
                            <span className="great-price__name mt-[6px] min-h-[18px] line-clamp-1">{sale.title}</span>
                            <div className="great-price__foot flex items-center justify-between mt-[4px]">
                                <span className="great-price__price">
                                    <i className="great-price__rmb">￥</i>{Array.isArray(sale.price) ? sale.price[0] : sale.price}
                                </span>
                                <div className="great-price__cart flex items-center justify-center w-[22px] h-[22px] rounded-full shrink-0" onClick={()=>onTapMsg('点击购物车')}>
                                    <CartIcon size={16} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
           <div className="goodsList m-x-[12px] p-t-[10px]">
                {goods.list.map(goods=>(
                    <GoodsCard type="col" data={goods} key={goods.id}>
                        <div className="cartIconBox flex items-center justify-center" onClick={()=>onTapMsg('点击购物车')}>
                            <CartIcon size={16} />
                        </div>
                    </GoodsCard>
                ))}
           </div>

        </div>
    )
}
