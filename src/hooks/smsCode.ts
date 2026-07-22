import { useEffect, useState } from 'react'
import { useSmsStore } from '@/store/sms'


export function useSmsCode() {

    const time = useSmsStore( state => state.time )
    const setSmsInfo = useSmsStore( state => state.setSmsInfo )

    // 当前时间，用来驱动刷新
    const [now, setNow] = useState(Date.now())

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(Date.now())
        }, 1000)
        return () => {
            clearInterval(timer)
        }
    }, [])

    // 剩余秒数
    const remain = Math.max(
        60 - Math.ceil((now - time) / 1000),
        0
    )
    // 是否可以发送
    const canSend = remain === 0
    // 发送成功后调用
    const sendSuccess = () => {
        setSmsInfo(() => ({
            time: Date.now()
        }))
    }

    // 对外暴露
    return {
        remain,
        text:
            remain > 0
                ? `${remain}s后重新获取`
                : '获取验证码',
        canSend,
        sendSuccess

    }

}