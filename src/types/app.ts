/**
 * 协议/信息页面关联基础信息
 */
export interface Protocol {
  /** 页面/协议标题 */
  title?: string;
  /** 页面/协议对应的 ID */
  id?: string;
}

/**
 * 应用基础配置项
 */
export interface AppConfig {
  /** 应用名称 */
  name: string;
  /** 应用 Logo 的相对路径 */
  logo: string;
  /** CDN 资源访问域名 */
  cdnurl: string;
  /** 文件存储系统类型 (如: 腾讯云对象存储 qcloud) */
  filesystem: string;
  /** 应用版本号 */
  version: string;
  /** 用户协议配置 */
  user_protocol: Protocol;
  /** 隐私协议配置 */
  privacy_protocol: Protocol;
  /** 关于我们页面配置 */
  about_us: Protocol;
  /** 版权归属文本 */
  copyright: string;
  /** 版权时间范围文本 */
  copytime: string;
}

/**
 * 根配置结构
 */
export interface RootConfig {
  /** 应用核心配置对象 */
  app: AppConfig;
}