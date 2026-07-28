// pages/login/index.tsx
import { Navbar, type FormInstanceFunctions } from "tdesign-mobile-react"
import { useRef, useMemo } from 'react'
import { ChevronRightIcon, LogoQqFilledIcon, LogoWechatStrokeFilledIcon } from 'tdesign-icons-react';
import { useNavigate } from 'react-router-dom'
import API from "@/api"
import { useRouter } from "@/hooks/useRouter"
import { type LoginParams } from "@/api/user"

import { Button, Form, Input, Toast } from 'tdesign-mobile-react';
import './index.scss'

export default function Login() {
    const formRef = useRef<FormInstanceFunctions>(null)

    const navigate = useNavigate()
    const { redirectBack } = useRouter()
    const mobile = Form.useWatch('mobile', formRef as any) ?? ''

    const rules = useMemo(
        () => ({
            account: [{ required: true, message: '请输入手机号' }, { len: 11, message: '请输入正确的手机号' }],
            password: [{ required: true, message: '请输入密码' }, { min: 6, message: '密码长度最少6个字符' }],
        }),
        [],
    );
    async function onSubmit(e: any) {
        const values = formRef.current?.getFieldsValue?.(true) as unknown as LoginParams
        if (e.validateResult === true) {
            const { error } = await API.user.accountLogin(values)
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
            <Navbar placeholder={true} title="" leftArrow={true} onLeftClick={() => navigate(-1)}></Navbar>
            <div className="flex-1" style={{ width: '100%' }}>
                <h1 className="title p-t-[60px] m-b-[30px]">手机号码登录</h1>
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
                    <Form.FormItem name="account" >
                        <Input borderless placeholder="请输入手机号码" clearable clearTrigger={'focus'} />
                    </Form.FormItem>
                    <Form.FormItem name="password">
                        <Input borderless type="password" placeholder="请输入密码" clearable clearTrigger={'focus'} />
                    </Form.FormItem>
                    <Button className="m-t-[25px] submit-btn" theme="primary" disabled={false} type="submit" shape="round" block>
                        登录
                    </Button>
                </Form>
                <div className="register m-t-[20px] flex items-center justify-center" onClick={() => navigate('/register')}>
                    新用户注册<ChevronRightIcon fillColor='currentColor' strokeColor='currentColor' strokeWidth={2} />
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