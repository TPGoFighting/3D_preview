# 自定义 Hooks

## 文件位置
- `/src/hooks/useDeviceDetect.ts`
- `/src/hooks/useFileUpload.ts`
- `/src/hooks/index.ts`

## 设计思路

### Hooks 分类

```
hooks/
├── useDeviceDetect.ts  - 设备检测
│   ├── useDeviceDetect()   - 获取设备类型
│   ├── useIsMobile()       - 是否移动端
│   ├── useIsTouchDevice()  - 是否触摸设备
│   └── useWindowSize()     - 窗口尺寸
├── useFileUpload.ts    - 文件上传
│   └── useFileUpload()     - 拖拽/点击上传
└── index.ts            - 统一导出
```

### useDeviceDetect - 设备检测

```typescript
const BREAKPOINTS = {
  mobile: 768,   // < 768px 为移动端
  tablet: 1024,  // < 1024px 为平板
}

export function useDeviceDetect() {
  // 自动检测并同步到 store
}
```

**特点**：
1. 监听 `resize` 事件
2. 自动同步到 Zustand store
3. 返回当前设备类型

**使用场景**：
```tsx
function ResponsiveLayout() {
  const deviceType = useDeviceDetect()

  if (deviceType === 'mobile') {
    return <MobileLayout />
  }
  return <DesktopLayout />
}
```

### useIsTouchDevice - 触摸检测

```typescript
export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    )
  }, [])

  return isTouch
}
```

**为什么需要这个 Hook？**
- 有些设备是触摸屏笔记本（需要同时支持鼠标和触摸）
- 根据输入方式调整交互方式

### useFileUpload - 文件上传

```typescript
export function useFileUpload() {
  return {
    isDragging,          // 是否正在拖拽
    error,               // 错误信息
    fileInputRef,        // input ref
    handleDragOver,      // 拖拽进入
    handleDragLeave,     // 拖拽离开
    handleDrop,          // 放下文件
    handleClick,         // 点击上传
    handleFileChange,    // input change
  }
}
```

**支持的格式**：
```typescript
const SUPPORTED_FORMATS = {
  gltf: ['.gltf'],
  glb: ['.glb'],
  obj: ['.obj'],
  fbx: ['.fbx'],
}
```

**文件处理流程**：
```
用户拖拽/选择文件
       ↓
验证文件格式
       ↓
创建 Object URL
       ↓
生成 ModelFile 对象
       ↓
返回给调用者处理
```

**使用示例**：
```tsx
function DropZone() {
  const {
    isDragging,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleClick,
  } = useFileUpload()

  const handleModelsLoaded = async (files: ModelFile[]) => {
    // 加载模型到场景
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={async (e) => {
        const files = await handleDrop(e)
        handleModelsLoaded(files)
      }}
      onClick={handleClick}
      className={isDragging ? 'border-primary' : ''}
    >
      拖拽文件或点击上传
    </div>
  )
}
```

### 统一导出

```typescript
// hooks/index.ts
export { useDeviceDetect, useIsMobile } from './useDeviceDetect'
export { useFileUpload } from './useFileUpload'
```

好处：
- 统一入口，便于管理
- 简化导入路径

```typescript
// 使用
import { useDeviceDetect, useFileUpload } from '@/hooks'
```

## Hook 设计原则

| 原则 | 说明 |
|------|------|
| 单一职责 | 每个 Hook 只做一件事 |
| 可复用 | 与具体组件解耦 |
| 可测试 | 纯函数逻辑易于测试 |
| TypeScript | 完整类型支持 |

## 注意事项

1. `useEffect` 中的依赖数组要完整
2. 事件监听器记得清理（返回 cleanup 函数）
3. 避免在循环/条件中调用 Hooks
