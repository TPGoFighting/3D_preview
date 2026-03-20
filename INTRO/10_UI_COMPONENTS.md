# UI 组件库

## 文件位置
- `/src/components/ui/Toolbar.tsx` - 工具栏
- `/src/components/ui/PropertiesPanel.tsx` - 属性面板
- `/src/components/ui/FileDropZone.tsx` - 文件上传
- `/src/components/ui/LightPanel.tsx` - 灯光面板
- `/src/components/ui/index.ts` - 导出

## 设计思路

### 组件架构

```
UI 组件
├── Toolbar           - 左侧工具栏
│   ├── TransformButton  - 变换工具按钮
│   └── MobileToolbar    - 移动端工具栏
├── PropertiesPanel   - 右侧属性面板
│   ├── ModelProperties  - 模型属性
│   ├── TransformProps   - 变换属性
│   └── MaterialProps    - 材质属性
├── FileDropZone      - 文件拖放区域
│   └── UploadButton     - 上传按钮
└── LightPanel        - 灯光面板
    ├── AddLightButton   - 添加灯光
    └── LightItem        - 灯光项
```

### Toolbar - 工具栏

```tsx
function Toolbar() {
  return (
    <div className="glass rounded-xl p-2 flex flex-col gap-1">
      {/* 变换工具：移动、旋转、缩放 */}
      <TransformButton mode="translate" />
      <TransformButton mode="rotate" />
      <TransformButton mode="scale" />

      {/* 显示选项 */}
      <button onClick={toggleGrid}>网格</button>
      <button onClick={toggleSnap}>吸附</button>
    </div>
  )
}
```

**特点**：
- 使用 `glass` 类实现玻璃态效果
- SVG 图标，无需额外依赖
- 高亮当前激活状态

**移动端适配**：
```tsx
function MobileToolbar() {
  return (
    <div className="glass rounded-full px-4 py-2 flex items-center gap-4 safe-bottom">
      {/* 横向排列 */}
    </div>
  )
}
```

### PropertiesPanel - 属性面板

```tsx
function PropertiesPanel() {
  const selectedModel = useSelectedModel()

  return (
    <div className="panel w-72 h-full">
      {selectedModel ? (
        <ModelProperties model={selectedModel} />
      ) : (
        <div>选择一个模型查看属性</div>
      )}
    </div>
  )
}
```

**标签页切换**：
```tsx
const [activeTab, setActiveTab] = useState<'transform' | 'material'>('transform')

// 根据标签显示不同内容
{activeTab === 'transform' && <TransformProperties />}
{activeTab === 'material' && <MaterialProperties />}
```

**输入组件**：

1. **Vector3Input** - 三维向量输入
```tsx
<Vector3Input
  value={[x, y, z]}
  onChange={handleChange}
  suffix="°"  // 可选后缀
/>
```
- 三个输入框，带轴标签（红X、绿Y、蓝Z）
- 符合 3D 软件惯例

2. **SliderInput** - 滑块输入
```tsx
<SliderInput
  value={roughness}
  min={0}
  max={1}
  step={0.01}
  onChange={handleChange}
/>
```

3. **ColorInput** - 颜色选择器
```tsx
<ColorInput
  value={color}
  onChange={handleChange}
/>
```
- 原生颜色选择器 + 文本输入
- 实时预览

### FileDropZone - 文件拖放

```tsx
function FileDropZone({ children }) {
  const { isDragging, handleDrop } = useFileUpload()

  return (
    <div onDrop={handleDrop}>
      {children}

      {/* 拖拽覆盖层 */}
      {isDragging && (
        <div className="overlay">
          释放文件以上传
        </div>
      )}
    </div>
  )
}
```

**拖拽流程**：
```
拖拽进入 → isDragging=true → 显示覆盖层
    ↓
释放文件 → handleDrop → 处理文件
    ↓
isDragging=false → 隐藏覆盖层
```

### LightPanel - 灯光面板

```tsx
function LightPanel() {
  const lights = useLights()
  const addLight = useEditorStore((state) => state.addLight)

  return (
    <div>
      {/* 灯光列表 */}
      {lights.map((light) => (
        <LightItem light={light} />
      ))}

      {/* 添加按钮 */}
      <AddLightButton onAdd={addLight} />
    </div>
  )
}
```

**可折叠项**：
```tsx
function LightItem({ light, expanded }) {
  return (
    <div>
      {/* 头部 - 始终显示 */}
      <div onClick={onToggle}>
        <div className="color-dot" style={{ backgroundColor: light.color }} />
        <span>{light.name}</span>
      </div>

      {/* 展开内容 */}
      {expanded && (
        <div>
          {/* 颜色、强度、位置、阴影等 */}
        </div>
      )}
    </div>
  )
}
```

## 样式设计

### 玻璃态效果
```css
.glass {
  @apply bg-dark-900/80 backdrop-blur-md border border-dark-700/50;
}
```

### 按钮样式
```css
.btn-primary  /* 主要操作 - 蓝色背景 */
.btn-secondary /* 次要操作 - 灰色背景 */
.btn-ghost    /* 轻量操作 - 透明背景 */
```

### 工具栏项
```css
.toolbar-item {
  @apply w-10 h-10 rounded-lg hover:bg-dark-700 active:scale-95;
}

.toolbar-item.active {
  @apply text-primary-400 bg-primary-500/20;
}
```

## 响应式设计

| 断点 | 布局 |
|------|------|
| Desktop | 左侧工具栏 + 右侧属性面板 |
| Tablet | 右侧属性面板可收起 |
| Mobile | 底部工具栏 + 浮动属性按钮 |

## 注意事项

1. 使用 Zustand 选择器避免不必要的重渲染
2. 输入组件使用受控模式
3. 移动端增大点击区域（44px 最小）
4. 颜色值统一使用十六进制字符串
