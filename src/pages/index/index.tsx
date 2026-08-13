// src/pages/index/index.tsx
import { useRouter } from "@/hooks/useRouter"
import { Search, Navbar, Sticky, Toast, Swiper } from "tdesign-mobile-react"
import { LocationIcon, CaretDownSmallIcon, ChatMessageIcon, ScanIcon } from "tdesign-icons-react"
import { useState } from "react"
import clsx from "clsx"
import "./index.scss"
export default function Home() {
    const { go } = useRouter()
    const [stickyIsFixed, setStickyIsFixed] = useState(false)
    function onTapMsg(msg: string) {
        Toast(msg)
    }
    const imageCdn = 'https://tdesign.gtimg.com/mobile/demos';
    const imageList = [
        `${imageCdn}/swiper1.png`,
        `${imageCdn}/swiper2.png`,
        `${imageCdn}/swiper1.png`,
        `${imageCdn}/swiper2.png`,
        `${imageCdn}/swiper1.png`,
    ];

    const swiperItems = () => (
        <>
            {imageList.map((item, index) => (
                <Swiper.SwiperItem key={index}>
                    <img style={{ height: '100%' }} src={item} />
                </Swiper.SwiperItem>
            ))}
        </>
    );
    function onStickyScroll(isFixed: boolean) {
        if (stickyIsFixed != isFixed) {
            setStickyIsFixed(isFixed)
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
            <Sticky onScroll={(context) => onStickyScroll(context.isFixed)}>
                <div className={clsx('sticky-content p-x-[15px] p-y-[10px]', { isFixed: stickyIsFixed })} onClick={() => go('/goods/search')}>
                    <Search
                        shape="round"
                        readonly
                        placeholder="吃出美好生活"
                    />
                </div>
            </Sticky>
            <div className="tdesign-demo-block-wrap p-x-[15px]">
                <Swiper
                    height="120px"
                    interval={3000}
                    duration={500}
                    autoplay={true}
                    defaultCurrent={1}
                    navigation={{ type: 'dots-bar' }}
                >
                    {swiperItems()}
                </Swiper>
            </div>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>
            <p>11111</p>

        </div>
    )
}
