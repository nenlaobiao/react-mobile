import { useEffect, useState, useMemo } from 'react'
import { useSmsStore, type SmsEvent } from '@/store/sms'
import { Toast } from "tdesign-mobile-react"
import Api from '@/api'

type SmsStatus = 'empty' | 'first' | 'repeat'

/**
 * @param event    短信类型，四种之一，用于隔离计时
 * @param phone    手机号
 * @param countdown 倒计时秒数，默认 60
 */
export function useSmsCode(event: SmsEvent, phone: string, countdown: number = 60) {
    // 只订阅当前 event 的时间戳和“是否发过”，其它 event 变化不会触发本组件重渲染
    const time = useSmsStore((state) => state.times[event])
    const isSent = useSmsStore((state) => state.sent[event] ?? false)
    const setSmsTime = useSmsStore((state) => state.setSmsTime)

    const phoneValid = useMemo(
        () => /^1\d{10}$/.test(phone),
        [phone]
    )

    // 当前时间，用来每秒驱动刷新
    const [now, setNow] = useState(Date.now())

    useEffect(() => {
        if (!time) return
        const timer = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(timer)
    }, [])

    // 剩余秒数：没发过(time 为 undefined)就是 0
    const remain = time
        ? Math.max(countdown - Math.ceil((now - time) / 1000), 0)
        : 0

    // 倒计时结束才能再次发送
    const countdownFinished = remain === 0

    // 是否允许点击发送：手机号合法 + 不在倒计时中
    const canSend = phoneValid && countdownFinished

    // 计算文案状态
    const status: SmsStatus = canSend
        ? (isSent ? 'repeat' : 'first')
        : 'empty'

    // 对外暴露的唯一触发函数：发请求 + 成功后自动计时
    const send = async () => {
        if (!canSend) return // 双保险，避免倒计时中/号码非法时误发
        const { error } = await Api.app.sendSms({ event, mobile: phone })
        if (error === 0) {
            // 发送成功 → 记录该 event 的时间戳，倒计时自动开始
            setSmsTime(event, Date.now())
            Toast.success('发送成功')
        }
    }

    const smsTextColor = (() => {
        switch (status) {
            case 'empty':
                return 'var(--td-text-color-placeholder)'
            case 'first':
                return 'var(--td-warning-color-4)'
            case 'repeat':
                return 'var(--td-brand-color-6)'
        }
    })()

    return {
        remain,
        text: remain > 0
            ? `${remain}s后重新获取`
            : isSent ? '重新获取' : '获取验证码',
        canSend,
        send,          // ← 现在对外暴露这个，点一下自动发+计时
        smsTextColor,
    }
}