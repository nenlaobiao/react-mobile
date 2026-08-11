// src/pages/goods/search.tsx
import { useState } from 'react'
import { Navbar, Search, Toast } from 'tdesign-mobile-react'
import { CloseIcon, DeleteIcon } from 'tdesign-icons-react'
import { useRouter } from '@/hooks/useRouter'
import { useSearchStore } from '@/store/search'
import './search.scss'

const hotWords = [
    '红富士苹果',
    '麒麟西瓜',
    '鲜鸡蛋',
    '车厘子',
    '有机蔬菜',
    '深海大虾',
    '安格斯牛排',
    '酸奶',
    '坚果礼盒',
    '稻花香大米',
]

export default function SearchPage() {
    const { back ,go} = useRouter()
    const history = useSearchStore(state => state.history)
    const addHistory = useSearchStore(state => state.addHistory)
    const removeHistory = useSearchStore(state => state.removeHistory)
    const clearHistory = useSearchStore(state => state.clearHistory)

    const [keyword, setKeyword] = useState('')
    const [deleteMode, setDeleteMode] = useState(false)

    function handleSearch(value: string) {
        const kw = value.trim()
        if (!kw) return
        addHistory(kw)
        setKeyword(kw)
        go('/goods/list',{keyword:kw})
    }

    function toggleDeleteMode() {
        setDeleteMode(prev => !prev)
    }

    return (
        <div className="search-page">
            <Navbar
                placeholder
                leftArrow
                onLeftClick={()=> back()}
                title={
                    <Search
                        shape="round"
                        placeholder="吃出美好生活"
                        value={keyword}
                        onChange={setKeyword}
                        onSearch={(context) => handleSearch(context?.value ?? '')}
                        onSubmit={({ value }) => handleSearch(value)}
                    />
                }
                right={
                    <span className="search-cancel" onClick={() => back()}>取消</span>
                }
            />

            {history.length > 0 && (
                <div className="search-section">
                    <div className="section-header">
                        <span className="section-title">搜索历史</span>
                        <span className="section-action" onClick={toggleDeleteMode}>
                            {deleteMode ? '完成' : <DeleteIcon style={{ fontSize: '18px', verticalAlign: 'middle' }} />}
                        </span>
                    </div>
                    <div className="history-list">
                        {history.map(item => (
                            <span
                                className="history-item"
                                key={item}
                                onClick={() => { if (!deleteMode) handleSearch(item) }}
                            >
                                {item}
                                {deleteMode && (
                                    <CloseIcon
                                        className="history-remove"
                                        style={{ fontSize: '14px', verticalAlign: 'middle' }}
                                        onClick={() => removeHistory(item)}
                                    />
                                )}
                            </span>
                        ))}
                    </div>
                    {deleteMode && (
                        <div className="clear-all" onClick={clearHistory}>清空搜索历史</div>
                    )}
                </div>
            )}

            <div className="search-section">
                <div className="section-header">
                    <span className="section-title">实时热搜</span>
                </div>
                <ul className="hot-list">
                    {hotWords.map((word, index) => (
                        <li
                            className="hot-item"
                            key={word}
                            onClick={() => handleSearch(word)}
                        >
                            <span className="hot-rank">{index + 1}</span>
                            <span className="hot-name">{word}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
