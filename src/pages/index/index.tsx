// src/pages/index/index.tsx
export default function Home() {
    
    function changeTheme(mode: 'light' | 'dark') {
        document.documentElement.setAttribute(
            'theme-mode',
            mode
        )

    }
    return <div >首页</div>
}