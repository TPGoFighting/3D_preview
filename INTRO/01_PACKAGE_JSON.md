# package.json - 项目依赖配置

## 文件位置
`/package.json`

## 设计思路

这个配置文件定义了项目的所有依赖和脚本命令。选择这些依赖有以下几个考量：

### 核心依赖

| 包名 | 版本 | 用途 | 选择理由 |
|------|------|------|----------|
| `react` | ^18.3.1 | UI 框架 | 最新稳定版，支持 Concurrent Features |
| `react-dom` | ^18.3.1 | React DOM 渲染 | 与 React 版本配套 |
| `three` | ^0.160.0 | 3D 渲染引擎 | 选择较新稳定版，修复了很多 bug |
| `@react-three/fiber` | ^8.15.12 | React Three.js 封装 | 让 Three.js 可以声明式使用 |
| `@react-three/drei` | ^9.92.7 | R3F 工具集 | 提供常用的 3D 组件（OrbitControls、GLTFLoader 等） |
| `zustand` | ^4.4.7 | 状态管理 | 轻量级，无 boilerplate，支持中间件 |
| `immer` | ^10.0.3 | 不可变数据 | 配合 zustand 实现不可变更新 |
| `uuid` | ^9.0.1 | UUID 生成 | 为场景对象生成唯一标识 |

### 开发依赖

| 包名 | 用途 |
|------|------|
| `typescript` | 类型检查 |
| `vite` | 构建工具，快速 HMR |
| `tailwindcss` | 原子化 CSS |
| `eslint` | 代码检查 |
| `@types/*` | TypeScript 类型定义 |

## 脚本命令

```json
"dev": "vite"           // 启动开发服务器
"build": "tsc -b && vite build"  // 类型检查 + 构建
"lint": "eslint ."      // 代码检查
"preview": "vite preview"  // 预览构建结果
```

## 技术选择理由

### 为什么用 Vite 而不是 Webpack？
- **开发启动快**：Vite 使用原生 ES modules，无需打包即可启动
- **HMR 快**：模块热更新几乎是即时的
- **配置简单**：开箱即用，少配置

### 为什么用 Zustand 而不是 Redux？
- **代码量少**：不需要 action、reducer、dispatch 的 boilerplate
- **学习成本低**：API 简单直观
- **性能好**：支持选择性订阅，避免不必要的重渲染
- **体积小**：压缩后约 1KB

### 为什么用 React Three Fiber？
- **声明式 3D**：用 JSX 写 Three.js，更符合 React 习惯
- **响应式更新**：状态变化自动更新 3D 场景
- **生态系统**：drei 提供大量现成组件

## 注意事项

1. 版本号前的 `^` 表示兼容的 minor 版本更新
2. `@react-three/drei` 版本需要与 `@react-three/fiber` 版本匹配
3. Three.js 版本要与 `@types/three` 版本一致，避免类型错误
