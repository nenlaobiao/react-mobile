// src/pages/index/index.tsx
import { useRouter } from "@/hooks/useRouter"
import { Search, Navbar } from "tdesign-mobile-react"
import "./index.scss"
export default function Home() {
    const { go } = useRouter()
    function changeTheme(mode: 'light' | 'dark') {
        document.documentElement.setAttribute(
            'theme-mode',
            mode
        )

    }
    return (
        <div className="pages-bg-white">
            <Navbar
                placeholder
                leftArrow={false}
                title={
                    <div onClick={() => go('/goods/search')}>
                        <Search
                            shape="round"
                            placeholder="吃出美好生活"
                        />
                    </div>

                }
            />
            首页

        </div>
    )
}