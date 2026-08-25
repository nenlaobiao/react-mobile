// src/pages/goods/list
import React, { useEffect, useState, useRef } from "react"
import { Toast, Popup, Navbar, Empty, Search, List, PullDownRefresh, Badge, BackTop } from 'tdesign-mobile-react';
import type { GoodsItem } from "@/types/goods";
import type { SheepList } from "@/types/request"
import clsx from "clsx"
import GoodsCard from "@/components/goods-card";
import { useRouter } from '@/hooks/useRouter'
import { CartIcon, FilterIcon, UnfoldMoreIcon, ChevronUpIcon, ChevronDownIcon, CheckIcon } from 'tdesign-icons-react';

import { cloneDeep, concat } from "lodash"
import API from "@/api"
import './list.scss'

interface TabItemList {
    label: string
    sort: string
    order: string
}
interface TabItem {
    name: string
    icon: React.ReactNode
    value: string,
    list?: TabItemList[]
}

export default function GoodsList() {
    const { back, query } = useRouter()
    const listRef = useRef<HTMLDivElement>(null);
    const [refreshing, setRefreshing] = useState(false);
    const pagination: SheepList<GoodsItem> = {
        data: [],
        current_page: 1,
        total: 1,
        last_page: 1,
    };
    const [state, setState] = useState({
        pagination: cloneDeep(pagination),
        currentSort: 'total_sales',
        currentOrder: 'desc',
        currentFilter: 0,
        currentTab: 1,
        curFilter: '' as string | number,
        showFilter: false,
        categoryId: 0,
        loadStatus: '',
        keyword: '',
        filterList: [] as TabItemList[],
        tabList: [
            {
                name: '价格',
                icon: <UnfoldMoreIcon />,
                value: 'price',
            },
            {
                name: '销量',
                icon: '',
                value: 'total_sales',
            },
            {
                name: '筛选',
                value: 'filter',
                icon: <FilterIcon />,
                list: [
                    { label: '综合推荐', sort: 'weigh', order: 'desc' },
                    { label: '新品优先', sort: 'create_time', order: 'desc' },
                ],
            },
        ] as TabItem[]
    })
    useEffect(() => {
        const keyword = query?.keyword || ''
        const categoryId = Number(query?.category_id) || 0
        setState((prev) => ({
            ...prev,
            keyword,
            categoryId,
        }))
        getGoodsList(state.currentSort, state.currentOrder, categoryId, keyword)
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
        setState((prev) => ({
            ...prev,
            keyword: e
        }))
    }
    function onRefresh(currentSort: string, currentOrder: string, categoryId: number, keyword: string) {
        setState((prev) => ({
            ...prev,
            pagination: cloneDeep(pagination)
        }))
        return getGoodsList(currentSort, currentOrder, categoryId, keyword)
    }
    function handleSearch(value: string) {
        const kw = value.trim()
        if (!kw) return
        setState((prev) => ({
            ...prev,
            keyword: kw
        }))
        onRefresh(state.currentSort, state.currentOrder, state.categoryId, kw)
    }

    function onScroll(bottomDistance: number) {
        if (bottomDistance < 50) {
            onLoadData();
        }
    };
    function handleVisibleChange(visible: boolean) {
        setState((prev) => ({
            ...prev,
            filterList: visible ? prev.filterList : [],
            showFilter: visible,
        }))
    }
    function onTab(tab: TabItem, index: number) {
        if (state.showFilter) setState((prev) => ({
            ...prev,
            showFilter: false,
        }))
        let currentTab = index
        let curFilter = ''
        let currentOrder = 'desc'
        let currentSort = state.currentSort
        if (!!tab?.list?.length) {
            setState((prev) => ({
                ...prev,
                currentFilter: currentTab,
                filterList: tab.list!,
                showFilter: true,
            }))
            return
        } else {
            if (index === state.currentTab) {
                if (tab.value === 'price') {
                    currentOrder = state.currentOrder == 'desc' ? 'asc' : 'desc'
                }
            } else {
                currentSort = tab.value
            }
        }
        setState((prev) => ({
            ...prev,
            currentTab,
            currentSort,
            curFilter,
            currentOrder
        }))
        onRefresh(currentSort, currentOrder, state.categoryId, state.keyword)
    }
    function tapFilter(item: TabItemList, index: number) {
        setState((prev) => ({
            ...prev,
            showFilter: false,
            curFilter: index,
            currentTab: prev.currentFilter,
            currentSort: item.sort,
            currentOrder: item.order
        }))
        onRefresh(item.sort, item.order, state.categoryId, state.keyword)
    }
    function tapGoodsCart(goods: GoodsItem) {
        Toast(`点击了购物车${goods.title}`)
    }

    return (
        <div className="goodslist">
            <Navbar
                placeholder
                leftArrow
                zIndex={10}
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
            <div className="tabBox" >
                <div className="tabBox-optbox pages-bg-white flex">
                    {state.tabList.map((item, index) => (
                        <div className={clsx('tabBox-item flex-1 flex items-center justify-center', { active: state.currentTab === index })} key={item.value} onClick={() => onTab(item, index)}>
                            {item.name} {item.icon && (item.value == "price" && state.currentSort == "price") ? (state.currentOrder == 'desc' ? <ChevronDownIcon /> : <ChevronUpIcon />) : item.icon}
                        </div>
                    ))}
                </div>
                <Popup
                    attach=".tabBox"
                    visible={state.showFilter}
                    placement="top"
                    style={{ padding: '10px' }}
                    onVisibleChange={handleVisibleChange}
                >
                    {state.filterList?.map((item, index) => (
                        <div className={clsx('filter-item flex items-center justify-between p-x-[15px]', { active: state.curFilter === index })} key={item.sort} onClick={() => tapFilter(item, index)}>
                            <div className="item-label">{item.label}</div>
                            {state.curFilter === index && <CheckIcon size={16} />}
                        </div>
                    ))}
                </Popup>
            </div>
            <PullDownRefresh value={refreshing} onChange={(val) => setRefreshing(val)} onRefresh={() => onRefresh(state.currentSort, state.currentOrder, state.categoryId, state.keyword)}>
                <div ref={listRef} className="list-box pages-bg-white p-[10px]">
                    <List asyncLoading={refreshing ? '' : state.loadStatus} onScroll={onScroll} onLoadMore={onLoadData}>
                        {state.pagination.data.map(item => (
                            <GoodsCard data={item} key={item.id} >
                                <div className="goodscart p-x-[10px]" onClick={() => tapGoodsCart(item)}>
                                    <Badge count="x2" offset={[2, 2]} className="badge-item">
                                        <div className="goodscart-box flex items-center justify-center">
                                            <CartIcon size={16} />
                                        </div>
                                    </Badge>
                                </div>
                            </GoodsCard>
                        ))}
                        {state.pagination.total == 0 && <Empty image="/src/assets/images/goods/goods-empty.png" description="抱歉，没有找到商品哦" />}
                    </List>
                    <BackTop theme="round" container={() => listRef.current!} />
                </div>
            </PullDownRefresh>
        </div>
    )
}