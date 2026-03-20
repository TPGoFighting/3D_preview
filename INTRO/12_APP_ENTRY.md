# 应用入口和工具函数

## 文件位置
- `/src/App.tsx` - 应用入口
- `/src/utils/index.ts` - 工具函数

## App.tsx - 应用入口

```tsx
function App() {
  return (
    <div className="w-full h-full flex flex-col bg-dark-950">
      {/* 头部 */}
      <Header />

      {/* 主内容 */}
      <div className="flex-1 overflow-hidden">
        <MainLayout />
      </div>
    </div>
  )
}
```

**结构说明**：
- 使用 Flexbox 纵向布局
- Header 固定高度
- 主内容 `flex-1` 填满剩余空间

## 工具函数

### 文件处理

```typescript
// 格式化文件大小
formatFileSize(1024)      // "1 KB"
formatFileSize(1536)      // "1.5 KB"
formatFileSize(1048576)   // "1 MB"

// 下载文件
downloadFile(blob, 'model.glb')
downloadDataURL(dataURL, 'screenshot.png')
```

### 颜色转换

```typescript
// HEX 转 RGB
hexToRgb('#ff0000')  // { r: 255, g: 0, b: 0 }

// RGB 转 HEX
rgbToHex(255, 0, 0)  // "#ff0000"
```

### 数值计算

```typescript
// 角度/弧度转换
degToRad(180)  // 3.14159...
radToDeg(Math.PI)  // 180

// 线性插值
lerp(0, 100, 0.5)  // 50

// 范围限制
clamp(150, 0, 100)  // 100
clamp(-10, 0, 100)  // 0
```

### 函数工具

```typescript
// 防抖 - 延迟执行，重复调用会重置计时
const debouncedSearch = debounce(search, 300)
input.addEventListener('input', debouncedSearch)

// 节流 - 固定间隔执行，期间调用会被忽略
const throttledScroll = throttle(handleScroll, 100)
window.addEventListener('scroll', throttledScroll)
```

### WebGL 检测

```typescript
// 检查 WebGL 支持
if (!isWebGLAvailable()) {
  showError('您的浏览器不支持 WebGL')
}

// 检查 WebGL2 支持（更好的性能）
if (isWebGL2Available()) {
  // 使用 WebGL2 特性
}
```

## 工具函数设计原则

| 原则 | 说明 |
|------|------|
| 纯函数 | 无副作用，易于测试 |
| 类型安全 | 完整的 TypeScript 类型 |
| 单一职责 | 每个函数只做一件事 |
| 有返回值 | 避免修改参数 |

## 使用示例

```tsx
import { formatFileSize, downloadFile, clamp } from '@/utils'

function FileInfo({ file }: { file: File }) {
  return (
    <div>
      <span>{file.name}</span>
      <span>{formatFileSize(file.size)}</span>
    </div>
  )
}

function ExportButton() {
  const handleExport = async () => {
    const blob = await exportModel()
    downloadFile(blob, 'model.glb')
  }

  return <button onClick={handleExport}>导出</button>
}
```

## 注意事项

1. 工具函数应该是纯函数，不依赖外部状态
2. 复杂的工具函数应该有单元测试
3. 导出时统一从 index.ts 导出
