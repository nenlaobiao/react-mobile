// pages/index/user.tsx
import {useEffect} from 'react';
import { Grid, GridItem,Toast } from 'tdesign-mobile-react';
import { SettingIcon, ServiceIcon,ChevronRightIcon } from 'tdesign-icons-react';
import './user.scss'
import { useUserStore } from "@/store/user"
import { cdn } from '@/utils/oss';
import { useRouter} from "@/hooks/useRouter";

export default function User() {
    const { userInfo ,numData,updateUserData} = useUserStore();
    const { redirectToLogin } = useRouter()
    const assetsList=[
        { label: '余额(元)', value: userInfo.money },
        { label: '佣金(元)', value: userInfo.commission },
        { label: '优惠券', value: numData.coupons_num },
        { label: '积分', value: userInfo.score },
    ]
    const orderGridList = [
        {label:'待付款',imgUrl:'/src/assets/images/index/user/dfk.png',num:numData.order_num.unpaid},
        {label:'待发货',imgUrl:'/src/assets/images/index/user/dfh.png',num:numData.order_num.nosend},
        {label:'待收货',imgUrl:'/src/assets/images/index/user/dsh.png',num:numData.order_num.noget},
        {label:'待评价',imgUrl:'/src/assets/images/index/user/dpj.png',num:numData.order_num.nocomment},
        {label:'售后/退款',imgUrl:'/src/assets/images/index/user/sh.png',num:numData.order_num.aftersale},
    ]
    useEffect(() =>{
        updateUserData()
    },[])

    function handleClick() {
        Toast('暂未开放');
    }
    return (
        <div className="user-page">
            <div className="top-box flex">
                <div className='user-info flex items-center flex-1' onClick={() => redirectToLogin()}>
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

            <div className="order-box m-x-[15px] m-t-[20px] p-y-[15px]  rounded-[10px]">
                <div className="title-box p-x-[15px] flex items-center justify-between">
                    <div className="title">我的订单</div>
                    <div className="allorder " onClick={handleClick}>
                        全部订单
                        <ChevronRightIcon style={{fontSize:'16px',verticalAlign:'bottom'}} />
                    </div>
                </div>
                <div className="order-grid flex items-center justify-between m-t-[15px]">
                    {orderGridList.map((item, index) => (
                        <div className="order-grid-item flex-1 flex flex-col items-center" key={index} onClick={handleClick}>
                            {Number(item.num )> 0 && (
                                <div className="num-box">
                                    <div className="num">{Number(item.num) > 99 ? '99+' : item.num}</div>
                                </div>
                            )}
                            <img className="order-icon" src={item.imgUrl} alt="" />
                            <div className="label m-t-[10px]">{item.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}