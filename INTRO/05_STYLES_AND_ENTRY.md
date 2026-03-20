# 入口文件和全局样式

## 相关文件
- `/index.html` - HTML 入口
- `/src/main.tsx` - React 入口
- `/src/styles/index.css` - 全局样式

## index.html 设计思路

### viewport 配置
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
```
- `maximum-scale=1.0, user-scalable=no`: 禁止用户缩放
- 原因：3D 编辑器需要固定的比例，缩放会影响操作体验

### 字体预加载
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```
- **Inter**: 主要 UI 字体，清晰易读
- **JetBrains Mono**: 代码/数值显示，等宽字体

### 暗色主题预设
```html
<body class="bg-dark-950 text-white">
```
默认暗色主题，避免白屏闪烁。

## main.tsx 设计思路

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- `StrictMode`: 开发模式下检测潜在问题
- 使用 React 18 的 `createRoot` API

## 全局样式设计思路

### TailwindCSS 三层结构

```css
@layer base { /* 基础样式 */ }
@layer components { /* 组件样式 */ }
@layer utilities { /* 工具类 */ }
```

层级决定了 CSS 优先级，确保样式正确覆盖。

### 自定义滚动条

```css
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.3);
  border-radius: 3px;
}
```
细长、半透明的滚动条，符合暗色主题。

### 玻璃态效果 (Glassmorphism)

```css
.glass {
  @apply bg-dark-900/80 backdrop-blur-md border border-dark-700/50;
}
```

用于面板、工具栏，营造现代感：
- 半透明背景
- 模糊效果
- 微妙边框

### 按钮系统

```css
.btn-primary  /* 主要操作 */
.btn-secondary /* 次要操作 */
.btn-ghost    /* 轻量级操作 */
.btn-icon     /* 图标按钮 */
```

统一的设计语言，一致的用户体验。

### 移动端优化

```css
@media (pointer: coarse) {
  .toolbar-item {
    @apply w-12 h-12;
  }
}
```

`pointer: coarse` 媒体查询检测触摸设备：
- 增大点击区域（从 40px 到 48px）
- 符合 WCAG 触摸目标最小尺寸建议

### 安全区域适配 (iOS 刘海屏)

```css
.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
```

确保内容不被 Home Indicator 遮挡。

## 为什么这样组织样式？

| 方案 | 优点 |
|------|------|
| TailwindCSS 三层 | 清晰的样式分类和优先级 |
| 组件类 (.btn-*) | 复用性强，一致性高 |
| CSS 变量/主题色 | 统一配色，易于维护 |
| 移动端媒体查询 | 自动适配不同设备 |

## 注意事项

1. `user-scalable=no` 可能影响无障碍访问，需要权衡
2. 字体加载可能阻塞渲染，使用 `font-display: swap`
3. 过多的自定义样式类会增加维护成本
