// src/pages/goods/list
import { useEffect, useState } from "react"
import API from "@/api"
import GoodsRow from "@/components/goods-row";
import _ from "lodash"
import type { GoodsItem } from "@/types/goods";
import type { SheepList } from "@/types/request"
import './list.scss'


export default function List() {

    const pagination: SheepList<GoodsItem> = {
        data: [],
        current_page: 1,
        total: 1,
        last_page: 1,
    };
    const [state, setState] = useState({
        pagination: _.cloneDeep(pagination),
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
    async function getGoodsList(Sort = '', Order = '', categoryId = 0, keyword = '', page = 1, list_rows = 6) {
        setState({
            ...state,
            loadStatus: 'loading'
        })
        let res = await API.goods.list({
            sort: Sort,
            order: Order,
            category_id: !keyword ? categoryId : '',
            keyword: keyword,
            page,
            list_rows,
        })
        if (res.error == 0) {
            let couponList = _.concat(state.pagination.data, res.data.data);
            setState({
                ...state,
                pagination: {
                    ...res.data,
                    data: couponList
                },
                loadStatus: res.data.current_page < res.data.last_page ? 'more' : 'noMore'
            })

        }

    }

    return (
        <div className="list pages-bg-white">
            { state.pagination.data.map(item=><GoodsRow data={item} key={item.id} >
                <div className="text">你好</div>
            </GoodsRow>) }
            
            <div>{state.loadStatus}</div>
        </div>
    )
}