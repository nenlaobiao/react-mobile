// src/pages/login/register.tsx
import { Navbar ,type FormInstanceFunctions } from "tdesign-mobile-react"
import { useState, useRef, useMemo } from 'react'
import { ChevronRightIcon, LogoQqFilledIcon, LogoWechatStrokeFilledIcon } from 'tdesign-icons-react';
import { useNavigate } from 'react-router-dom'
import { useSmsCode } from '@/hooks/smsCode'
import { useRouter } from "@/hooks/useRouter"
import API from "@/api"
import {type SmsRegisterParams } from "@/api/user"
import clsx from 'clsx'
import { Button, Form, Input, Toast, RadioGroup, Rate, Stepper, Textarea } from 'tdesign-mobile-react';
import './index.scss'

export default function Register() {
    const formRef = useRef<FormInstanceFunctions>(null)
    const {back, redirectBack } = useRouter()
    const navigate = useNavigate()
    const mobile = Form.useWatch('mobile', formRef as any) ?? ''
    const { text, smsTextColor, canSend, send } = useSmsCode('smsRegister', mobile)
    const rules = useMemo(
        () => ({
            mobile: [{ required: true, message: '请输入手机号' }, { len: 11, message: '请输入正确的手机号' }],
            password: [{ required: true, message: '请输入密码' }, { min: 6, message: '密码长度最少6个字符' }],
            code: [{ required: true, message: '请输入验证码' }, { len: 4, message: '验证码长度为4位' }],
        }),
        [],
    );
    async function onSubmit(e: any) {
        const values = formRef.current?.getFieldsValue?.(true) as unknown as SmsRegisterParams
        if (e.validateResult === true) {
            const { error } = await API.user.smsRegister(values)
            if (error == 0) {
                redirectBack()
            }
        }
    }
    function changeTheme(mode: 'light' | 'dark') {
        document.documentElement.setAttribute(
            'theme-mode',
            mode
        )

    }
    const otherLogin = [
        {
            title: '微信登录',
            color: '#fff',
            background: '#00c785',
            icon: LogoWechatStrokeFilledIcon,
            event: () => Toast('暂未开放')
        },
        {
            title: 'QQ登录',
            color: '#fff',
            background: '#23a0f0',
            icon: LogoQqFilledIcon,
            event: () => Toast('暂未开放')
        }
    ]

    return (
        <div className="login p-x-[28px] flex flex-col">
            <Navbar placeholder={true} title="" leftArrow={true} onLeftClick={() => back()}></Navbar>
            <div className="flex-1" style={{ width: '100%' }}>
                <h1 className="title p-t-[60px] m-b-[30px]">注册</h1>
                <Form
                    ref={formRef}
                    showErrorMessage
                    resetType="initial"
                    labelAlign="left"
                    scrollToFirstError="auto"
                    requiredMark={false}
                    labelWidth={0}
                    rules={rules}
                    onSubmit={onSubmit}
                >
                    <Form.FormItem name="mobile" >
                        <Input borderless placeholder="请输入手机号码" clearable clearTrigger={'focus'} />
                    </Form.FormItem>
                    <Form.FormItem name="code">
                        <Input borderless placeholder="请输入手机验证码" suffix={
                            <Button
                                className="code-btn"
                                shape="round"
                                theme="primary"
                                variant="text"
                                disabled={!canSend}
                                onClick={send}
                            >
                                <div style={{ color: smsTextColor }}>{text}</div>
                            </Button>
                        } />
                    </Form.FormItem>
                    <Form.FormItem name="password">
                        <Input borderless type="password" placeholder="请输入密码" clearable autocomplete="new-password" clearTrigger={'focus'} />
                    </Form.FormItem>
                    <Button className="m-t-[25px] submit-btn" theme="primary" disabled={false} type="submit" shape="round" block>
                        注册
                    </Button>
                </Form>
                <div className="register m-t-[20px] flex items-center justify-center" onClick={() => navigate('/login', { replace: true })}>
                    已注册, 去登陆<ChevronRightIcon fillColor='currentColor' strokeColor='currentColor' strokeWidth={2} />
                </div>
            </div>
            <div className="otherLogin p-b-[80px]">
                <div className="otherLogin-title">其他登录方式</div>
                <div className="otherLogin-content flex flex-item-center flex-justify-evenly  p-x-[20px] m-t-[20px]">
                    {
                        otherLogin.map((item) => {
                            const Icon = item.icon
                            return (
                                <div className="otherLogin-item flex flex-items-center flex-justify-center"
                                    style={{ color: item.color, backgroundColor: item.background }}
                                    key={item.title} onClick={item.event}>
                                    <Icon fillColor='currentColor' strokeColor='currentColor' strokeWidth={2} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}