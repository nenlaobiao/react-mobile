// ==================== 公共基础类型定义 ====================

/** 商品参数项 */
export interface GoodsParam {
  /** 参数标题/名称 (如: "处理器") */
  title: string;
  /** 参数内容/值 (如: "i5") */
  content: string;
}

/** 服务保障项 */
export interface GoodsService {
  id: number;
  /** 服务名称 (如: "正品保障") */
  name: string;
  /** 服务图标 URL */
  image: string;
  /** 服务描述 */
  description: string;
  create_time: string;
  update_time: string;
}

/** SKU 维度规格选项 (如: 颜色 -> 白色/黑色) */
export interface GoodsSkuChild {
  id: number;
  name: string;
  image: string | null;
  parent_id: number;
  goods_id: number;
  weigh: number;
}

/** SKU 规格分类 */
export interface GoodsSku {
  id: number;
  /** 规格分类名称 (如: "颜色") */
  name: string;
  image: string | null;
  parent_id: number;
  goods_id: number;
  weigh: number;
  /** 该规格分类下的选项列表 */
  children: GoodsSkuChild[];
}

/** SKU 价格与库存组合配置 */
export interface GoodsSkuPrice {
  id: number;
  goods_id: number;
  /** SKU 组合名称数组 (如: ["MateBook D 14 2022款", "i5 16G 512G 皓月银"]) */
  goods_sku_text: string[];
  /** 绑定的规格项 ID 拼接字符串 (如: "30,32") */
  goods_sku_ids: string;
  /** SKU 对应图片 */
  image: string;
  /** 现有库存 */
  stock: number;
  /** 库存预警值 */
  stock_warning: number | null;
  /** 已售数量 */
  sales: number;
  /** 编号/条形码 */
  sn: string;
  /** 重量 */
  weight: string;
  /** 成本价 */
  cost_price: string;
  /** 原价 */
  original_price: string;
  /** 销售价 */
  price: string;
  /** 状态码 ('up' 上架等) */
  status: string;
  /** 状态显示文本 ('上架') */
  status_text: string;
  weigh: number;
  create_time: string;
  update_time: string;
}

/** 商品基础共有字段 */
export interface GoodsBase {
  id: number;
  /** 商品类型 ('normal' 等) */
  type: string;
  /** 商品类型文本 ('实体商品') */
  type_text: string;
  /** 商品标题 */
  title: string;
  /** 副标题 */
  subtitle: string;
  /** 商品状态 ('up' 上架等) */
  status: string;
  /** 商品状态文本 ('上架中') */
  status_text: string;
  /** 分类 ID 列表 (逗号分隔串) */
  category_ids: string;
  /** 主图 URL */
  image: string;
  image_wh: string | null;
  /** 轮播图 URL 数组 */
  images: string[];
  /** 商品参数列表 */
  params: GoodsParam[];
  /** 原价 */
  original_price: string;
  /** 价格区间或单价数组 */
  price: string[] | string;
  /** 是否有多规格 (1: 有, 0: 无) */
  is_sku: number;
  /** 限购类型 ('none' 等) */
  limit_type: string;
  /** 限购数量 */
  limit_num: number;
  /** 点赞数 */
  likes: number;
  /** 浏览量 */
  views: number;
  /** 总销量 */
  sales: number;
  sales_show_type: string;
  stock_show_type: string;
  show_sales: number;
  /** 关联的服务保障 ID 列表 */
  service_ids: number[];
  /** 配送类型 ('express' 等) */
  dispatch_type: string;
  /** 配送类型文本 ('快递物流') */
  dispatch_type_text: string;
  dispatch_id: number;
  /** 是否线下商品 */
  is_offline: number;
  weigh: number;
  /** 总库存 */
  stock: number;
  activity_type: string | null;
  activities: any[];
  promos: any[];
  create_time: string;
  update_time: string;
  delete_time: string | null;
}

// ==================== 目标类型定义 ====================

/**
 * 商品列表项类型
 */
export interface GoodsItem extends GoodsBase {
  /** 列表接口返回的 SKU 组合列表 */
  new_sku_prices?: GoodsSkuPrice[];
}

/**
 * 商品详情类型
 */
export interface GoodsDetail extends GoodsBase {
  /** 关联的服务保障详细列表 */
  service: GoodsService[];
  /** 规格维度定义列表 */
  skus: GoodsSku[];
  /** SKU 价格与库存组合列表 */
  sku_prices: GoodsSkuPrice[];
  /** 是否已收藏 (null / boolean / object) */
  favorite: boolean | null | any;
  /** 商品详情富文本 HTML 内容 */
  content: string;
}

/**
 * 商品详情 API 响应包裹结构
 */
export interface GoodsDetailResponse {
  code?: number;
  msg?: string;
  data: GoodsDetail;
}