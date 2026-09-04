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

interface GoodsTabItem {
    name: string
    label: string
    value: string
    /** 有 ids 走 goods/ids */
    ids?: number[]
    /** 无 ids 时走 goods.list 的排序筛选，如排序 'desc'；缺省不下发 */
    order?: string
}

interface PickModule {
    title: string
    subtitle: string
    goods: GoodsItem[]
}

const TAB_DATA: GoodsTabItem[] = [
    { name:'全部', label:'猜你喜欢', value:'all', order:'desc' },
    { name:'时令', label:'当季优选', value:'season', ids:[15,16,17,18,19] },
    { name:'进口', label:'国际直采', value:'import', ids:[22,24,26,29,30] },
    { name:'人气', label:'大家在买', value:'hot', ids:[5,6,7,8,9,12,13,14] },
]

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
    const [currentTab, setCurrentTab] = useState<GoodsTabItem>(TAB_DATA[0])
    const [pickModules, setPickModules] = useState<PickModule[]>([])
    const PICK_IDS = [30,29,26,24,22,21,19,18,17,16,15,14,13,12,9,8,7,6,5,4]
    const PICK_TITLES = ['产地量贩', '吃好点']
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
        fetchGoodsByTab(TAB_DATA[0])
        getSaleGoods()
        getPickGoods()
    },[])
    function onStickyScroll(isFixed: boolean) {
        if (stickyIsFixed != isFixed) {
            setStickyIsFixed(isFixed)
        }
    }
    async function fetchGoodsByTab(tab: GoodsTabItem) {
        // 有 ids -> goods/ids；没有 -> goods.list + order 排序筛选
        const res = tab.ids?.length
            ? await API.goods.ids(tab.ids.join(','))
            : await API.goods.list({ order: tab.order })
        if (res.error == 0) {
            const data = Array.isArray(res.data) ? res.data : res.data.data
            setGoods((prev) => ({ ...prev, list: data }))
        }
    }
    function onTabChange(tab: GoodsTabItem) {
        if (tab === currentTab) return
        setCurrentTab(tab)
        fetchGoodsByTab(tab)
    }
    async function getSaleGoods() {
        let {error,data} = await API.goods.ids('13,14,15')
        if (error == 0) {
            setSaleGoods(data)
        }
    }
    async function getPickGoods() {
        let { error, data } = await API.goods.ids(PICK_IDS.join(','))
        if (error != 0) return
        const pool = [...data]
        // 洗牌后随机取 4 个，按 2+2 分成两组
        const picked = pool.sort(() => Math.random() - 0.5).slice(0, 4)
        const modules = PICK_TITLES.map((title, i) => {
            const group = picked.slice(i * 2, i * 2 + 2)
            const first = group[0]
            const price = Array.isArray(first?.price) ? first.price[0] : first?.price
            return {
                title,
                subtitle: first ? `${first.title}${price || ''}` : '',
                goods: group,
            }
        })
        setPickModules(modules)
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
                {menu.map((item,index)=>(
                    <div className="menu-item flex flex-col items-center" key={index} onClick={()=>onTapMsg(item.label)}>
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
            <div className="pick-wrap m-x-[12px] p-t-[12px] flex gap-[10px]">
                {pickModules.map((mod) => (
                    <div className="pick-module flex-1 rounded-[10px] flex flex-col" key={mod.title}>
                        <div className="pick-module__head p-x-[12px] p-t-[12px]">
                            <div className="pick-module__title">{mod.title}</div>
                            <div className="pick-module__subtitle">{mod.subtitle}</div>
                        </div>
                        <div className="pick-module__list flex p-x-[10px] p-b-[10px] m-t-auto">
                            {mod.goods.map((g) => (
                                <div className="pick-module__item flex-1 min-w-0" key={g.id} onClick={() => onTapMsg(g.title)}>
                                    <img className="pick-module__img w-full" src={cdn(g.image)} alt="" loading="lazy" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="goods-tab m-x-[12px] p-t-[10px] flex">
                {TAB_DATA.map((tab, i) => (
                    <div
                        key={tab.value}
                        className={clsx('goods-tab__item flex-1 flex flex-col items-center', { active: currentTab.value === tab.value })}
                        onClick={() => onTabChange(tab)}
                    >
                        {i > 0 && <div className="goods-tab__divider" />}
                        <span className="goods-tab__name">{tab.name}</span>
                        <span className="goods-tab__label">{tab.label}</span>
                    </div>
                ))}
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
