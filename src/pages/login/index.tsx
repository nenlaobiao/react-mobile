// pages/login/index.tsx
import { Navbar } from "tdesign-mobile-react"
import { useState, useRef, useMemo } from 'react'
import { ChevronRightIcon } from 'tdesign-icons-react';
import { useNavigate } from 'react-router-dom'
import { useSmsCode } from '@/hooks/smsCode'
import clsx from 'clsx'
import { Button, Form, Input, Radio, RadioGroup, Rate, Stepper, Textarea } from 'tdesign-mobile-react';
import './index.scss'
export default function Login() {
    const navigate = useNavigate()
    const { text, canSend, sendSuccess } = useSmsCode()
    const formRef = useRef(null)
    const rules = useMemo(
        () => ({
            account: [{required: true, message: '请输入账号' },{ min: 6, message: '账号长度最少6个字符' }],
            password: [{required:true, message: '请输入密码' },{ min: 6, message: '密码长度最少6个字符' }],
        }),
        [],
    );
    function onSubmit(values: any) {
        console.log('submit', values);
    }
    function onReset(values: any) {
        console.log('onReset', values);
    }

    return (
        <div className="login p-x-[28px]">
            <Navbar placeholder={true} title="" leftArrow={true} onLeftClick={() => navigate(-1)}></Navbar>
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
                onReset={onReset}
                onSubmit={onSubmit}
            >
                <Form.FormItem name="account">
                    <Input borderless placeholder="请输入手机号码" />
                </Form.FormItem>
                <Form.FormItem name="password">
                    <Input borderless type="password" placeholder="请输入手机验证码" />
                    <Button className="code-btn" shape="round" variant="text"  disabled={!canSend} onClick={sendSuccess} >
                        {text}
                    </Button>
                </Form.FormItem>
                <Button className="m-t-[25px] submit-btn" disabled={false} type="submit" shape="round" block>
                    登录
                </Button>
            </Form>
            <div className="register m-t-[20px] flex items-center justify-center" onClick={() => navigate('/register')}>
                新用户注册<ChevronRightIcon fillColor='currentColor' strokeColor='currentColor' strokeWidth={2}/>
            </div>
        </div>
    )
}