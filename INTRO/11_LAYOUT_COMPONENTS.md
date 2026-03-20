# 布局组件

## 文件位置
- `/src/components/layout/MainLayout.tsx` - 主布局
- `/src/components/layout/Header.tsx` - 头部
- `/src/components/layout/index.ts` - 导出

## 设计思路

### 响应式布局策略

```
Desktop (>1024px):
┌─────────┬─────────────────────┬───────────┐
│         │                     │           │
│ Sidebar │     3D Canvas       │ Properties│
│         │    + Toolbar        │   Panel   │
│         │                     │           │
└─────────┴─────────────────────┴───────────┘

Mobile (<768px):
┌─────────────────────────┐
│       Header            │
├─────────────────────────┤
│                         │
│      3D Canvas          │
│                         │
│   ┌─────────────┐       │
│   │   Toolbar   │       │
│   └─────────────┘       │
└─────────────────────────┘
```

### MainLayout - 主布局组件

```tsx
export function MainLayout() {
  useDeviceDetect()  // 自动检测设备类型
  const isMobile = useIsMobile()

  if (isMobile) {
    return <MobileLayout />
  }
  return <DesktopLayout />
}
```

**关键点**：
- 根据设备类型切换布局
- `useDeviceDetect()` 在组件初始化时执行检测

### DesktopLayout - 桌面端布局

```tsx
function DesktopLayout() {
  return (
    <div className="flex h-full">
      {/* 左侧边栏 - 可折叠 */}
      {sidebarOpen && <aside>...</aside>}

      {/* 中间画布 */}
      <div className="flex-1 relative">
        <FileDropZone>
          <EditorCanvas />
        </FileDropZone>

        {/* 浮动工具栏 */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <Toolbar />
        </div>
      </div>

      {/* 右侧属性面板 - 可折叠 */}
      {propertiesOpen && <aside>...</aside>}
    </div>
  )
}
```

**布局特点**：
1. 使用 Flexbox 实现三栏布局
2. 中间 `flex-1` 自适应宽度
3. 工具栏使用 `absolute` 定位，不影响布局流

### MobileLayout - 移动端布局

```tsx
function MobileLayout() {
  return (
    <div className="flex flex-col h-full">
      {/* 顶部栏 */}
      <header>...</header>

      {/* 画布 */}
      <div className="flex-1 relative">
        <EditorCanvas />

        {/* 底部浮动工具栏 */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <Toolbar />  {/* 圆形移动端工具栏 */}
        </div>
      </div>
    </div>
  )
}
```

**移动端优化**：
- 全屏画布，最大化 3D 视图
- 工具栏底部居中，方便拇指操作
- `safe-bottom` 处理 iPhone 底部安全区域

### SidebarContent - 侧边栏内容

```tsx
function SidebarContent() {
  const [activeTab, setActiveTab] = useState<'models' | 'lights'>('models')

  return (
    <div>
      {/* 标签页切换 */}
      <div className="flex">
        <button onClick={() => setActiveTab('models')}>模型</button>
        <button onClick={() => setActiveTab('lights')}>灯光</button>
      </div>

      {/* 内容区 */}
      {activeTab === 'models' && <ModelList />}
      {activeTab === 'lights' && <LightPanel />}

      {/* 底部上传按钮 */}
      <UploadButton />
    </div>
  )
}
```

### KeyboardShortcuts - 键盘快捷键

```tsx
function KeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 忽略输入框中的按键
      if (e.target instanceof HTMLInputElement) return

      switch (e.key.toLowerCase()) {
        case 'w': setMode('translate'); break
        case 'e': setMode('rotate'); break
        case 'r': setMode('scale'); break
        case 'g': toggleGrid(); break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return null
}
```

**快捷键设计**：
| 按键 | 功能 |
|------|------|
| W | 移动模式 |
| E | 旋转模式 |
| R | 缩放模式 |
| G | 切换网格 |

**注意**：需要在输入框中禁用快捷键，避免误触发。

### Header - 头部组件

```tsx
function Header() {
  return (
    <header className="h-12 flex items-center justify-between px-4 glass">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <LogoIcon />
        <span>3D Editor</span>
      </div>

      {/* 右侧操作 */}
      <div className="flex items-center gap-2">
        <HelpButton />
        <SettingsButton />
      </div>
    </header>
  )
}
```

## CSS 定位策略

| 元素 | 定位方式 | 原因 |
|------|----------|------|
| 侧边栏 | Flex 子元素 | 需要固定宽度 |
| 画布 | Flex-1 | 自适应剩余空间 |
| 工具栏 | Absolute | 浮动在画布上方 |
| 拖拽覆盖层 | Absolute inset-0 | 覆盖整个画布 |

## 响应式断点处理

```tsx
const isMobile = useIsMobile()

// 方式一：条件渲染
{isMobile ? <MobileLayout /> : <DesktopLayout />}

// 方式二：CSS 类切换
<div className={`${isMobile ? 'hidden' : 'block'}`}>

// 方式三：Tailwind 响应式类
<div className="hidden md:block">  // 移动端隐藏，平板及以上显示
```

## 注意事项

1. 移动端禁用双指缩放（已在 viewport 中设置）
2. 工具栏在移动端需要更大的点击区域
3. 侧边栏和属性面板默认关闭时移动端
4. 键盘快捷键需要在输入框中禁用
