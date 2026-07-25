import { useEffect, useState } from 'react'
import { useSmsStore } from '@/store/sms'

type SmsStatus = 'empty' | 'first' | 'repeat'

export function useSmsCode(countdown: number = 60, phone: string) {

    const time = useSmsStore(state => state.time)
    const setSmsInfo = useSmsStore(state => state.setSmsInfo)
    const [isFirst, setIsFirst] = useState(true)
    const [status, setStatus] = useState<SmsStatus>('empty')

    const phoneValid = /^1\d{10}$/.test(phone)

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
        countdown - Math.ceil((now - time) / 1000),
        0
    )
    // 是否可以发送
    const canSend = remain === 0

    useEffect(() => {
        if (phoneValid && canSend) {
            setStatus(
                isFirst
                    ? 'first'
                    : 'repeat'
            )
        } else {
            setStatus('empty')
        }

    }, [phoneValid, canSend, isFirst])
    // 发送成功后调用
    const sendSuccess = () => {
        setIsFirst(false)
        setSmsInfo(() => ({
            time: Date.now()
        }))
    }
    const smsTextColor = (() => {
        switch (status) {
            case 'empty':
                return 'var(--td-text-color-primary)'
            case 'first':
                return 'var(--td-warning-color-4)'
            case 'repeat':
                return 'var(--td-brand-color-6)'
        }
    })()
    // 对外暴露
    return {
        remain,
        text:
            remain > 0
                ? `${remain}s后重新获取`
                : isFirst ? '获取验证码' : '重新获取',
        canSend,
        sendSuccess,
        smsTextColor

    }

}