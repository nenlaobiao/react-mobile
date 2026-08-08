// src/pages/index/user.tsx
import { useEffect } from 'react';
import { Grid, GridItem, Toast } from 'tdesign-mobile-react';
import { SettingIcon, ServiceIcon, ChevronRightIcon } from 'tdesign-icons-react';
import './user.scss'
import { useUserStore } from "@/store/user"
import { cdn } from '@/utils/oss';
import { useRouter } from "@/hooks/useRouter";

export default function User() {
    const { userInfo, numData, isLogin,updateUserData } = useUserStore();
    const { redirectToLogin } = useRouter()
    const assetsList = [
        { label: '余额(元)', value: userInfo.money },
        { label: '佣金(元)', value: userInfo.commission },
        { label: '优惠券', value: numData.coupons_num },
        { label: '积分', value: userInfo.score },
    ]
    const orderGridList = [
        { label: '待付款', imgUrl: '/src/assets/images/index/user/dfk.png', num: numData.order_num.unpaid },
        { label: '待发货', imgUrl: '/src/assets/images/index/user/dfh.png', num: numData.order_num.nosend },
        { label: '待收货', imgUrl: '/src/assets/images/index/user/dsh.png', num: numData.order_num.noget },
        { label: '待评价', imgUrl: '/src/assets/images/index/user/dpj.png', num: numData.order_num.nocomment },
        { label: '售后/退款', imgUrl: '/src/assets/images/index/user/sh.png', num: numData.order_num.aftersale },
    ]
    const menuGridList = [
        { label: '收货地址', imgUrl: '/src/assets/images/index/user/shdz.png', },
        { label: '足迹', imgUrl: '/src/assets/images/index/user/zj.png', },
        { label: '我的收藏', imgUrl: '/src/assets/images/index/user/wdsc.png', },
        { label: '服务中心', imgUrl: '/src/assets/images/index/user/fwzx.png', },
        { label: '在线客服', imgUrl: '/src/assets/images/index/user/zxkf.png', },
    ]
    useEffect(() => {
        updateUserData()
    }, [])
    function tapUserInfo() {
        if (!isLogin) {
            redirectToLogin()
            return
        }
        handleClick()
    }
    function handleClick() {
        Toast('暂未开放');
    }
    return (
        <div className="user-page pages-bg-gray">
            <div className="top-box flex">
                <div className='user-info flex items-center flex-1' onClick={tapUserInfo}>
                    <img className='user-avatar' src={cdn(userInfo.avatar)} alt="" />
                    <div className='user-info-right m-l-[15px]'>
                        <div className='user-nickname'>{userInfo.nickname || '请先登录'}</div>
                        <div className='user-mobile'>{userInfo.mobile}</div>
                    </div>
                </div>
                <div className='tools flex'>
                    <div className=' p-x-[8px]' onClick={handleClick}>
                        <SettingIcon />
                    </div>
                    <div className=' p-x-[8px]' onClick={handleClick}>
                        <ServiceIcon />
                    </div>
                </div>
            </div>
            <div className='assets-box p-x-[15px] m-t-[5px] flex items-center justify-between'>
                {assetsList.map((item, index) => (
                    <div className="assets-item flex flex-col items-center" key={index}>
                        <div className="assets-value" >{item.value}</div>
                        <div className="assets-label" >{item.label}</div>
                    </div>
                ))}
            </div>

            <div className="order-box m-x-[15px] m-t-[20px] p-t-[15px] p-b-[5px]  rounded-[10px]">
                <div className="title-box p-x-[15px] flex items-center justify-between">
                    <div className="title">我的订单</div>
                    <div className="subtitle " onClick={handleClick}>
                        全部订单
                        <ChevronRightIcon style={{ fontSize: '16px', verticalAlign: 'bottom' }} />
                    </div>
                </div>
                <Grid column={5} className={'grid-demo'}>
                    {orderGridList.map((item, index) => (
                        <GridItem text={item.label} image={item.imgUrl} badge={{ count: item.num }} key={index} />
                    ))}
                </Grid>
            </div>
            <div className="menu-box m-x-[15px] m-t-[20px] p-t-[15px] p-b-[5px]  rounded-[10px]">
                <div className="title-box p-x-[15px] flex items-center justify-between">
                    <div className="title">我的订单</div>
                </div>
                <Grid column={5} className={'grid-demo'}>
                    {menuGridList.map((item, index) => (
                        <GridItem text={item.label} image={item.imgUrl} key={index} />
                    ))}
                </Grid>
            </div>
        </div>
    )
}