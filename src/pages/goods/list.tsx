// src/pages/goods/list
import { useEffect, useState } from "react"
import { Toast, Navbar, Search, List, PullDownRefresh, Badge } from 'tdesign-mobile-react';
import type { GoodsItem } from "@/types/goods";
import type { SheepList } from "@/types/request"
import GoodsRow from "@/components/goods-row";
import { useRouter } from '@/hooks/useRouter'
import { CartIcon } from 'tdesign-icons-react';

import { cloneDeep, concat } from "lodash"
import API from "@/api"
import './list.scss'


export default function GoodsList() {
    const { back } = useRouter()

    const [refreshing, setRefreshing] = useState(false);
    const pagination: SheepList<GoodsItem> = {
        data: [],
        current_page: 1,
        total: 1,
        last_page: 1,
    };
    const [state, setState] = useState({
        pagination: cloneDeep(pagination),
        currentSort: 'price',
        currentOrder: 'desc',
        currentTab: 0,
        filterParams: {},
        curFilter: 0,
        showFilter: false,
        iconStatus: false,
        categoryId: 0,
        tabList: [
            {
                name: '综合推荐',
                value: 'weigh',
                list: [
                    { label: '综合推荐', sort: 'weigh', order: 'desc' },
                    { label: '价格升序', sort: 'price', order: 'asc' },
                    { label: '价格降序', sort: 'price', order: 'desc' },
                ],
            },
            {
                name: '销量',
                value: 'total_sales',
            },
            {
                name: '新品优先',
                value: 'create_time',
            },
        ],
        loadStatus: '',
        keyword: '',
        leftGoodsList: [],
        rightGoodsList: [],
    })
    useEffect(() => {
        getGoodsList(state.currentSort, state.currentOrder, state.categoryId, state.keyword)
    }, [])
    async function getGoodsList(Sort = '', Order = '', categoryId = 0, keyword = '', page = 1, list_rows = 10) {
        setState((prev) => ({
            ...prev,
            loadStatus: 'loading'
        }))
        let res = await API.goods.list({
            sort: Sort,
            order: Order,
            category_id: !keyword ? categoryId : '',
            keyword: keyword,
            page,
            list_rows,
        })
        if (res.error == 0) {
            setState((prev) => ({
                ...prev,
                pagination: {
                    ...res.data,
                    data: page === 1 ? res.data.data : concat(prev.pagination.data, res.data.data)
                },
                loadStatus: res.data.current_page < res.data.last_page ? 'load-more' : 'noMore'
            }))

        }

    }
    function onLoadData() {
        if (state.loadStatus !== 'noMore' && state.loadStatus !== 'loading') {
            getGoodsList(
                state.currentSort,
                state.currentOrder,
                state.categoryId,
                state.keyword,
                state.pagination.current_page + 1,
            );
        }
    }
    function setKeyword(e: string) {
        console.log('setKeyword', e)
        setState((prev) => ({
            ...prev,
            keyword: e
        }))
    }
    function onRefresh() {
        setState((prev) => ({
            ...prev,
            pagination: cloneDeep(pagination)
        }))
        return getGoodsList(state.currentSort, state.currentOrder, state.categoryId, state.keyword)
    }
    function handleSearch(value: string) {
        const kw = value.trim()
        if (!kw) return
        Toast.success(`搜索：${kw}`)
    }

    function onScroll(bottomDistance: number) {
        if (bottomDistance < 50) {
            onLoadData();
        }
    };
    return (
        <div className="goodslist">
            <Navbar
                placeholder
                leftArrow
                onLeftClick={() => back()}
                title={
                    <Search
                        shape="round"
                        placeholder="吃出美好生活"
                        value={state.keyword}
                        onChange={setKeyword}
                        onSearch={(context) => handleSearch(context?.value ?? '')}
                        onSubmit={({ value }) => handleSearch(value)}
                    />
                }
                right={
                    <Badge count="2" offset={[2, 2]} className="badge-item">
                        <CartIcon size={20} />
                    </Badge>
                }
            />
            <PullDownRefresh value={refreshing} onChange={(val) => setRefreshing(val)} onRefresh={onRefresh}>
                <div className="list-box pages-bg-white p-[10px]">
                    <List asyncLoading={refreshing ? '' : state.loadStatus} onScroll={onScroll} onLoadMore={onLoadData}>
                        {state.pagination.data.map(item => (
                            <GoodsRow data={item} key={item.id} >
                                <div className="text">你好</div>
                            </GoodsRow>
                        ))}
                    </List>
                </div>
            </PullDownRefresh>
        </div>
    )
}