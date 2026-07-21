// pages/login/register.tsx
import { Navbar } from "tdesign-mobile-react" 
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Register() {
    const navigate = useNavigate()
    const [loginType, setLoginType] = useState('login')

    return (
        <div className="login">
            <Navbar placeholder={true} title="" leftArrow={true} onLeftClick={() => navigate(-1)}></Navbar>
            <h1>手机号码注册</h1>
        </div>
    )
}