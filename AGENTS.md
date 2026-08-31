# Project Overview

这是一个 React19 + TypeScript 移动端项目。

技术栈：

- React
- TypeScript
- Vite
- Zustand
- React Router
- TDesign Mobile React
- UnoCSS

# Directory Structure

src/
- api:
  所有接口请求

- components:
  公共组件

- hooks:
  可复用业务逻辑

- store:
  Zustand状态管理

- router:
  路由配置

- pages:
  页面

- scss:
  全局样式，主题色变量定义在 theme.scss

- types:
  类型定义

- utils:
  工具函数

- config:
  环境变量配置

# Commands

```bash
pnpm dev       # 启动开发服务器
pnpm build     # 类型检查 + 构建 (tsc -b && vite build)
pnpm lint      # oxlint 代码检查
pnpm preview   # 预览构建产物
```

# Architecture Rules

1. 页面禁止直接调用 axios
2. 所有接口必须经过 api 层
3. 状态统一使用 Zustand
4. 公共逻辑优先封装 hook

# Coding Rules

修改代码前：
- 先分析现有结构
- 不要大范围重构

修改后：
- 检查 TypeScript 类型
- 保持现有代码风格

样式：
- 布局类样式优先使用 UnoCSS 原子类（如 flex、grid、padding、margin、gap、rounded、尺寸等布局类），避免额外写自定义 SCSS
- 文本行数截断可使用 UnoCSS 原子类 `line-clamp-[n]`（如 `line-clamp-2`），无需写自定义 SCSS
- 项目 html 根字号为 37.5px，UnoCSS 间距/尺寸一律使用 `-[px]` 任意值（如 `px-[10px]`、`gap-[8px]`、`rounded-[6px]`），不要使用 `m-1`/`m-2` 等基于 rem 的 scale 类
- 主题色变量统一定义在 src/scss/theme.scss
- 页面样式一律使用 var(--td-*) 变量，保证黑白主题兼容
