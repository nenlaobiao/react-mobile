import { useEffect,useState } from 'react'
import { Loading } from 'tdesign-mobile-react'
import {useAppStore } from "@/store/app"
import './Startup.scss'
interface Props {
    children: React.ReactNode
}

export default function Startup({ children }: Props) {
    const { initDone, init } = useAppStore()
    const [state,setState] = useState({
        msg:'加载中...'
    })
    const isFirst = useAppStore(state => state.isFirst)
    useEffect(()=>{
        init().then(msg=>setState({msg}))
        
    },[])

    if(!initDone) return <Loading loading={true} text={state.msg} fullscreen />
    if (isFirst) {
        return (
            <div className="startup p-x-[30px] flex flex-col">
                <div className="title m-t-[80px] m-b-[15px]">
                    <h1 className="title">欢迎来到明明生鲜！</h1>
                    <p className="description m-t-[15px]">无论您身在何处，我们都会为您提供您喜爱的食物，以满足您的食物需求，这里是一些文字描述</p>
                </div>
                <button
                    className="start-button ss-hover-class"
                    onClick={() => {
                        useAppStore.setState({
                            isFirst: false
                        })
                    }}
                >
                    现在开始
                </button>
            </div>
        )
    }
    return children
}



