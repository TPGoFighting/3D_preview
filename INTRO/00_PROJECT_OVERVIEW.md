# 3D Model Editor - 项目总体介绍

## 项目概述

这是一个基于 **React + TypeScript + Three.js** 的 3D 模型在线预览编辑器，支持 PC 和移动端响应式布局。

## 核心功能

### 1. 模型加载
- 支持 GLTF/GLB 格式（主要格式）
- 支持 OBJ 格式
- 支持 FBX 格式
- 拖拽上传文件

### 2. 3D 场景交互
- OrbitControls 轨道控制器（旋转、缩放、平移）
- 触摸屏手势支持（移动端）
- 模型选择与高亮

### 3. 编辑功能
- 材质编辑（颜色、金属度、粗糙度、贴图）
- 灯光控制（环境光、方向光、点光源）
- 模型变换（位置、旋转、缩放）
- 网格显示/隐藏

### 4. 导出功能
- 导出为 GLTF/GLB
- 截图导出（PNG）

## 技术栈

| 技术 | 用途 |
|------|------|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite | 构建工具 |
| Three.js | 3D 渲染引擎 |
| React Three Fiber | React 的 Three.js 封装 |
| React Three Drei | 常用 3D 工具集 |
| Zustand | 状态管理 |
| TailwindCSS | 样式框架 |

## 项目结构

```
3D_pre/
├── INTRO/                    # 项目文档
├── src/
│   ├── components/           # React 组件
│   │   ├── canvas/          # 3D 画布相关组件
│   │   ├── ui/              # UI 组件
│   │   └── layout/          # 布局组件
│   ├── core/                 # Three.js 核心模块
│   │   ├── loaders/         # 模型加载器
│   │   ├── controls/        # 控制器
│   │   └── scene/           # 场景管理
│   ├── stores/               # Zustand 状态管理
│   ├── hooks/                # 自定义 Hooks
│   ├── utils/                # 工具函数
│   ├── types/                # TypeScript 类型定义
│   └── styles/               # 全局样式
├── public/                   # 静态资源
└── package.json
```

## 响应式设计策略

### PC 端
- 左侧工具栏 + 中间 3D 视口 + 右侧属性面板
- 鼠标交互（点击、拖拽、滚轮）

### 移动端
- 全屏 3D 视口 + 底部浮动工具栏
- 触摸手势（单指旋转、双指缩放、双指平移）
- 简化的属性面板（点击展开）

## 设计理念

1. **模块化**: 每个功能模块独立，便于维护和扩展
2. **类型安全**: 全面使用 TypeScript，减少运行时错误
3. **性能优先**: 使用 React.memo、useMemo、useCallback 优化渲染
4. **用户体验**: 流畅的动画、直观的操作、响应式布局

## 文件说明索引

| 文档 | 说明 |
|------|------|
| 01_PACKAGE_JSON.md | 项目依赖配置 |
| 02_VITE_CONFIG.md | Vite 构建配置 |
| 03_TS_CONFIG.md | TypeScript 配置 |
| 04_TAILWIND_CONFIG.md | TailwindCSS 配置 |
| 05_APP_ENTRY.md | 应用入口文件 |
| 06_THREE_CORE.md | Three.js 核心模块 |
| 07_MODEL_LOADER.md | 模型加载器 |
| 08_SCENE_CONTROLS.md | 场景控制器 |
| 09_UI_COMPONENTS.md | UI 组件库 |
| 10_STATE_MANAGEMENT.md | 状态管理 |
| 11_LAYOUT_COMPONENTS.md | 布局组件 |
| 12_MATERIAL_EDITOR.md | 材质编辑器 |
| 13_LIGHT_EDITOR.md | 灯光编辑器 |
| 14_EXPORTER.md | 导出功能 |

## 开发步骤

1. 初始化项目结构和配置文件
2. 搭建 Three.js 核心渲染模块
3. 实现模型加载功能
4. 添加场景交互控制
5. 构建 UI 组件库
6. 实现编辑功能（材质、灯光）
7. 添加导出功能
8. 响应式适配和优化

---

*开始时间: 2026-03-19*
