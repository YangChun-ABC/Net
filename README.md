# 🔗 Network Topology Editor

> 在线网络拓扑图编辑器 — 拖拽绘制、智能连线、自动布局、多格式导出

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📸 预览

```
┌──────────────────────────────────────────────────────────────┐
│  🔗 NetTopo          [工具栏：撤销/重做/保存/导出/布局/缩放]    │
├──────────┬────────────────────────────────────┬──────────────┤
│          │                                    │              │
│  📦 设备  │        🖥️ 画布区域                   │  📋 属性面板  │
│  面板     │                                    │              │
│          │      ┌─────┐    ┌─────┐             │  节点名称     │
│  Router  │      │  R1 ├───┤  S1 │             │  IP 地址     │
│  Switch  │      └──┬──┘    └──┬──┘             │  设备类型     │
│  Server  │         │          │               │  颜色        │
│  PC      │      ┌──┴──┐    ┌──┴──┐             │  连线样式     │
│  Firewall│      │  PC1│    │  PC2│             │              │
│  Cloud   │      └─────┘    └─────┘             │              │
│  ...     │                                    │              │
├──────────┴────────────────────────────────────┴──────────────┤
│  状态栏: 100% │ 节点: 5 │ 连线: 4 │ 项目: demo.topology       │
└──────────────────────────────────────────────────────────────┘
```

## ✨ 功能特性

### 🎨 表现层
- **左侧设备面板** — 10 种网络设备节点，拖拽即用
- **中间画布** — 基于 @antv/x6 的高性能图引擎，点阵网格背景
- **右侧属性面板** — 选中即显示，实时编辑节点/连线属性
- **右键菜单** — 复制、删除、前置/后置层级
- **深色主题** — 专业级暗色界面，长时间使用不疲劳

### 🖱️ 交互层
| 操作 | 方式 |
|------|------|
| 添加节点 | 从左侧面板拖拽到画布 |
| 连线 | 从节点端口拖到目标端口 |
| 选中 | 单击节点/连线 |
| 多选 | Shift + 拖拽框选 |
| 移动画布 | 鼠标中键拖拽 / 空格+拖拽 |
| 缩放 | 鼠标滚轮 / 工具栏按钮 |
| 撤销/重做 | `Ctrl+Z` / `Ctrl+Shift+Z` |
| 保存 | `Ctrl+S` |
| 删除 | `Delete` / `Backspace` |
| 复制粘贴 | `Ctrl+C` / `Ctrl+V` |
| 网格吸附 | 自动对齐网格 |
| 辅助对齐 | Snapline 智能对齐线 |

### 💾 数据层
- **图数据模型** — nodes + edges 结构化存储
- **撤销/重做栈** — 基于 @antv/x6-plugin-history，全操作级回退
- **自动保存** — 操作后自动持久化到 IndexedDB
- **多项目管理** — 创建 / 打开 / 删除 / 切换项目

### 🗄️ 持久层
| 存储 | 用途 | 技术 |
|------|------|------|
| IndexedDB | 项目文件（图数据） | [dexie](https://dexie.org/) |
| LocalStorage | 用户偏好（网格大小、吸附等） | 原生 API |

### 📤 导出层
- **JSON 导出** — 完整图数据，可导入恢复
- **PNG 导出** — 2x 分辨率高清截图
- **JSON 导入** — 从文件恢复拓扑图
- **自动布局** — dagre 力导向布局（上→下 / 左→右）

---

## 🛠️ 技术架构

```
┌─────────────────────────────────────────────────────────┐
│                    表现层 (Presentation)                  │
│  Canvas · Toolbar · PropertyPanel · Palette · ContextMenu│
├─────────────────────────────────────────────────────────┤
│                   交互层 (Interaction)                    │
│  Drag & Drop · Connect · Zoom/Pan · Snap · Shortcuts    │
├─────────────────────────────────────────────────────────┤
│               状态与数据层 (State & Data)                 │
│  Graph Model · Undo/Redo · Auto-save · Project Manager  │
├─────────────────────────────────────────────────────────┤
│                持久层 (Browser Storage)                   │
│  IndexedDB (dexie) · LocalStorage (preferences)         │
├─────────────────────────────────────────────────────────┤
│                  导出层 (Export)                          │
│  JSON · PNG · Auto Layout (dagre)                       │
└─────────────────────────────────────────────────────────┘
```

### 技术栈

| 层级 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | React 18 + TypeScript | 组件化 + 类型安全 |
| 构建 | Vite 6 | 极速 HMR，ESM 原生 |
| 图引擎 | @antv/x6 + x6-react-shape | 企业级图可视化引擎 |
| 状态管理 | zustand + immer | 轻量 + 不可变更新 |
| 本地存储 | dexie (IndexedDB) | 结构化客户端数据库 |
| 布局 | dagre | 有向图自动布局 |
| 导出 | html-to-image | DOM → PNG 截图 |
| UI 组件 | Ant Design 5 | 成熟的企业级组件库 |
| 样式 | TailwindCSS 3 + CSS Variables | 原子化 + 主题定制 |
| PWA | vite-plugin-pwa | 离线可用，类原生体验 |

---

## 📁 项目结构

```
network-topology/
├── index.html                    # HTML 入口
├── package.json                  # 依赖与脚本
├── vite.config.ts                # Vite + PWA 配置
├── tailwind.config.js            # Tailwind 主题扩展
├── postcss.config.js             # PostCSS 插件
├── tsconfig.json                 # TypeScript 严格配置
├── tsconfig.node.json            # Node 环境 TS 配置
├── public/
│   └── favicon.svg               # SVG 图标
└── src/
    ├── main.tsx                  # React 入口
    ├── index.css                 # 全局样式 + Ant Design 主题覆写
    ├── App.tsx                   # 顶层布局 (Sider + Header + Content)
    ├── types/
    │   └── index.ts              # 类型定义 & 设备常量
    ├── store/
    │   └── index.ts              # zustand 状态管理
    ├── utils/
    │   ├── db.ts                 # Dexie IndexedDB 封装
    │   └── layout.ts             # dagre 自动布局算法
    └── components/
        ├── Icons.tsx             # 10 种网络设备 SVG 图标
        ├── NetworkNode.tsx       # 自定义 React 节点组件
        ├── Palette.tsx           # 左侧设备面板 (拖拽源)
        ├── Canvas.tsx            # 核心画布 (Graph 初始化 + 事件)
        ├── Toolbar.tsx           # 顶部工具栏
        ├── PropertyPanel.tsx     # 右侧属性编辑面板
        ├── ContextMenu.tsx       # 右键菜单
        └── ProjectModal.tsx      # 项目管理弹窗
```

---

## 🚀 快速开始

### 环境要求

- **Node.js** ≥ 18
- **npm** ≥ 9 (或 pnpm / yarn)

### 安装与运行

```bash
# 克隆项目
git clone <your-repo-url>
cd network-topology

# 安装依赖（使用 npm 镜像加速）
npm install --registry=https://registry.npmmirror.com

# 启动开发服务器
npm run dev
# → http://localhost:3000

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

### 开发脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 (HMR) |
| `npm run build` | TypeScript 检查 + 生产构建 |
| `npm run preview` | 预览构建产物 |

---

## 🖥️ 网络设备

内置 **11 种** 网络设备，每种都有独立 SVG 图标和标识色：

| 设备 | 图标 | 默认颜色 | 说明 |
|------|------|----------|------|
| Router | 📡 | `#4fc3f7` | 路由器 |
| Switch | 🔀 | `#81c784` | 交换机 |
| Server | 🖥️ | `#ffb74d` | 服务器 |
| PC | 🖥️ | `#9575cd` | 台式电脑 |
| Firewall | 🛡️ | `#e94560` | 防火墙 |
| Cloud | ☁️ | `#4dd0e1` | 云服务 |
| Database | 🗄️ | `#ff8a65` | 数据库 |
| WiFi AP | 📶 | `#ce93d8` | 无线接入点 |
| Laptop | 💻 | `#aed581` | 笔记本 |
| Phone | 📱 | `#f06292` | 手机/终端 |
| Printer | 🖨️ | `#bcaaa4` | 打印机 |

### 节点属性

每个节点可配置：
- **名称** — 设备名称标识
- **IP 地址** — 网络地址
- **设备类型** — 可切换设备种类
- **颜色** — 自定义颜色
- **描述** — 备注说明

### 连线属性

每条连线可配置：
- **标签** — 连线文字说明
- **带宽** — 如 "1Gbps"、"10Gbps"
- **线型** — 实线 / 虚线
- **颜色** — 自定义连线颜色

---

## ⌨️ 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl + Z` | 撤销 |
| `Ctrl + Shift + Z` | 重做 |
| `Ctrl + S` | 保存到 IndexedDB |
| `Ctrl + C` | 复制选中元素 |
| `Ctrl + V` | 粘贴 |
| `Delete` | 删除选中元素 |
| `Shift + 拖拽` | 多选 |

---

## 💡 使用指南

### 创建第一个拓扑图

1. **打开项目管理** — 点击工具栏 📁 图标
2. **创建项目** — 输入名称，点击 "Create"
3. **添加设备** — 从左侧面板拖拽设备到画布
4. **连接设备** — 从一个节点的端口拖拽到另一个节点
5. **编辑属性** — 选中节点/连线，右侧面板编辑
6. **保存** — `Ctrl+S` 或点击工具栏保存按钮

### 使用自动布局

1. 在画布上放置好节点并连接
2. 点击工具栏 📐 图标 (Auto Layout)
3. dagre 算法自动优化节点位置

### 导出与导入

- **导出 JSON** — 点击 ⬇️ 按钮，保存完整图数据
- **导入 JSON** — 点击 ⬆️ 按钮，从文件恢复
- **导出 PNG** — 点击 🖼️ 按钮，2x 高清截图

### PWA 安装

1. 使用 Chrome/Edge 打开应用
2. 地址栏会出现安装提示，点击安装
3. 之后可在桌面/开始菜单直接打开

---

## 🧩 核心 API 说明

### 图数据格式

```typescript
// 导出的 JSON 结构
{
  "cells": [
    {
      "id": "node-1",
      "shape": "react-shape",
      "x": 100, "y": 100,
      "width": 120, "height": 80,
      "data": {
        "deviceType": "router",
        "name": "Core Router",
        "ip": "10.0.0.1",
        "color": "#4fc3f7"
      },
      "ports": { ... }
    },
    {
      "id": "edge-1",
      "shape": "edge",
      "source": "node-1",
      "target": "node-2",
      "data": {
        "label": "10Gbps",
        "lineType": "solid",
        "color": "#e94560"
      }
    }
  ]
}
```

### 状态管理

```typescript
// store 为 zustand + immer
const {
  graph,                  // Graph 实例
  currentProject,         // 当前项目
  selectedNodeId,         // 选中节点 ID
  selectedEdgeId,         // 选中连线 ID
  preferences,            // 用户偏好
  saveCurrentProject,     // 保存项目
  createProject,          // 创建项目
  loadProjects,           // 加载项目列表
} = useAppStore();
```

### IndexedDB Schema

```typescript
// Dexie 表结构
interface ProjectData {
  id: string;            // UUID
  name: string;          // 项目名称
  graphData: string;     // JSON 序列化的图数据
  createdAt: number;     // 创建时间戳
  updatedAt: number;     // 更新时间戳
}
```

---

## 🔧 自定义扩展

### 添加新设备类型

1. 在 `src/types/index.ts` 添加类型：

```typescript
export type DeviceType = 'router' | 'switch' | ... | 'ap';

export const DEVICE_MAP = {
  // ... 现有设备
  ap: { type: 'ap', label: 'AP', color: '#ce93d8' },
};
```

2. 在 `src/components/Icons.tsx` 添加 SVG 图标：

```typescript
export const APIcon: React.FC<IconProps> = ({ size = 32, color }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    {/* SVG 路径 */}
  </svg>
);
```

3. 在 `iconMap` 中注册：

```typescript
const iconMap = {
  // ... 现有
  ap: APIcon,
};
```

### 修改主题颜色

编辑 `src/index.css` 中的 CSS 变量：

```css
:root {
  --bg-primary: #1a1a2e;    /* 画布背景 */
  --bg-panel: #16213e;      /* 面板背景 */
  --bg-border: #0f3460;     /* 边框颜色 */
  --accent: #e94560;        /* 强调色 */
  --bg-hover: #1f4068;      /* 悬浮背景 */
  --text-primary: #eaeaea;  /* 主文字 */
  --text-muted: #8892a0;    /* 次要文字 */
}
```

### 调整布局参数

编辑 `src/utils/layout.ts`：

```typescript
g.setGraph({
  rankdir: direction,  // 'TB'(上下) | 'LR'(左右)
  nodesep: 60,         // 同级节点间距
  ranksep: 80,         // 层级间距
  marginx: 40,         // 水平边距
  marginy: 40,         // 垂直边距
});
```

---

## 🌐 部署

### Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

### GitHub Pages

```bash
# 构建
npm run build

# 推送 dist 目录到 gh-pages 分支
# 或使用 GitHub Actions 自动部署
```

### Nginx 静态部署

```bash
npm run build

# 将 dist/ 目录内容复制到 Nginx 网站根目录
cp -r dist/* /var/www/topology/

# Nginx 配置
# location / {
#     try_files $uri $uri/ /index.html;
# }
```

---

## 📊 浏览器兼容性

| 浏览器 | 最低版本 |
|--------|----------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

> 需要支持 ES2020、Web Workers、IndexedDB、CSS Grid

---

## 📝 License

MIT License — 自由使用、修改和分发。

---

## 🙏 致谢

- [AntV X6](https://x6.antv.antgroup.com/) — 企业级图可视化引擎
- [Ant Design](https://ant.design/) — 企业级 UI 组件库
- [dagre](https://github.com/dagrejs/dagre) — 有向图布局算法
- [Zustand](https://zustand-demo.pmnd.rs/) — 轻量状态管理
- [Dexie.js](https://dexie.org/) — IndexedDB 封装库
- [Vite](https://vitejs.dev/) — 下一代前端构建工具
