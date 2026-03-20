# TailwindCSS 配置

## 文件位置
- `/tailwind.config.js`
- `/postcss.config.js`

## 设计思路

### 内容扫描
```javascript
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
]
```
告诉 TailwindCSS 哪些文件需要扫描，以生成最小化的 CSS。

### 自定义颜色主题

```javascript
colors: {
  primary: { /* 天蓝色系 */ },
  dark: { /* 暗灰色系 */ },
}
```

选择天蓝色 (`#0ea5e9`) 作为主色调，给人科技感和专业感。暗色系用于背景和文字。

### 自定义动画

```javascript
animation: {
  'fade-in': 'fadeIn 0.3s ease-out',
  'slide-up': 'slideUp 0.3s ease-out',
  'slide-down': 'slideDown 0.3s ease-out',
}
```

这些动画用于：
- 面板展开/收起
- 模态框出现
- 通知提示

### 暗色模式
```javascript
darkMode: 'class'
```

通过添加 `class="dark"` 到 `<html>` 元素来切换暗色模式。

使用方式：
```jsx
<div className="bg-white dark:bg-dark-900">
  <!-- 自动适配暗色模式 -->
</div>
```

### 自定义阴影

```javascript
boxShadow: {
  'glow': '0 0 20px rgba(14, 165, 233, 0.3)',
  'glow-lg': '0 0 30px rgba(14, 165, 233, 0.4)',
}
```

发光效果，用于选中状态和按钮高亮，增强 3D 编辑器的科技感。

### PostCSS 配置

```javascript
// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},  // 自动添加浏览器前缀
  },
}
```

## 为什么用 TailwindCSS？

| 优点 | 说明 |
|------|------|
| 快速开发 | 无需写单独的 CSS 文件 |
| 一致性 | 使用预定义的设计 token |
| 响应式 | 内置响应式前缀 (`md:`, `lg:`) |
| 暗色模式 | 轻松实现暗色主题 |
| 体积小 | 生产环境自动清除未使用的样式 |

## 响应式断点

TailwindCSS 默认断点：
| 断点 | 前缀 | 最小宽度 |
|------|------|----------|
| sm | `sm:` | 640px |
| md | `md:` | 768px |
| lg | `lg:` | 1024px |
| xl | `xl:` | 1280px |
| 2xl | `2xl:` | 1536px |

使用示例：
```jsx
<!-- 移动端隐藏，平板及以上显示 -->
<div className="hidden md:block">
  <!-- 内容 -->
</div>

<!-- 移动端全宽，PC 端固定宽度 -->
<div className="w-full lg:w-1/4">
  <!-- 内容 -->
</div>
```

## 注意事项

1. `content` 配置很重要，影响最终 CSS 体积
2. 自定义主题色要考虑 WCAG 对比度标准
3. 动画不要过多，影响性能
