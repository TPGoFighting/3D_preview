# Zustand 状态管理

## 文件位置
`/src/stores/useEditorStore.ts`

## 设计思路

### 为什么选择 Zustand？

| 特性 | Zustand | Redux | MobX |
|------|---------|-------|------|
| 代码量 | 极少 | 多 | 中等 |
| 学习曲线 | 低 | 高 | 中 |
| 性能 | 优秀 | 好 | 好 |
| TypeScript 支持 | 原生 | 需配置 | 好 |
| 体积 | ~1KB | ~7KB | ~16KB |

### 核心架构

```
useEditorStore
├── 状态 (State)
│   ├── models[]          - 模型列表
│   ├── selectedObjectId  - 当前选中
│   ├── lights[]          - 灯光列表
│   ├── sceneConfig       - 场景配置
│   ├── cameraConfig      - 相机配置
│   ├── viewportConfig    - 视口配置
│   ├── transformControls - 变换控制器
│   └── UI 状态
├── 操作 (Actions)
│   ├── 模型操作
│   ├── 灯光操作
│   ├── 场景配置
│   ├── 材质操作
│   └── UI 操作
└── 选择器 (Selectors)
    └── 优化的派生状态
```

### Immer 中间件

```typescript
import { immer } from 'zustand/middleware/immer'

export const useEditorStore = create<AppState & EditorActions>()(
  immer((set, get) => ({
    // ...
  }))
)
```

**为什么用 Immer？**

不用 Immer：
```typescript
set((state) => ({
  lights: state.lights.map((light) =>
    light.id === id ? { ...light, ...updates } : light
  ),
}))
```

用 Immer：
```typescript
set((state) => {
  const light = state.lights.find((l) => l.id === id)
  if (light) {
    Object.assign(light, updates)  // 直接修改！
  }
})
```

更直观，更易读。

### 初始状态设计

```typescript
const initialState = {
  // 默认灯光配置
  lights: [
    { type: 'ambient', intensity: 0.5 },  // 环境光
    { type: 'directional', position: [5,5,5], castShadow: true },  // 主光源
  ],

  // 变换控制器默认配置
  transformControls: {
    mode: 'translate',  // 默认平移模式
    snap: false,
    snapValue: {
      translate: 0.5,   // 0.5 单位
      rotate: 15,       // 15 度
      scale: 0.1,       // 0.1 倍
    },
  },
}
```

默认配置考虑了常见使用场景。

### 选择器优化

```typescript
// 不好的方式 - 返回新对象每次都触发重渲染
export const useUIState = () => useEditorStore((state) => ({
  theme: state.theme,
  deviceType: state.deviceType,
}))

// 更好的方式 - 使用 shallow 比较
import { shallow } from 'zustand/shallow'
export const useUIState = () => useEditorStore(
  (state) => ({ theme: state.theme, deviceType: state.deviceType }),
  shallow
)
```

**派生状态选择器**：
```typescript
export const useSelectedModel = () =>
  useEditorStore((state) => {
    if (!state.selectedObjectId) return null
    return state.models.find((m) => m.id === state.selectedObjectId) ?? null
  })
```

封装常用查询逻辑，组件直接使用。

### Actions 设计模式

```typescript
interface EditorActions {
  // 模型操作
  addModel: (model: Omit<ModelObject, 'id'>) => void
  removeModel: (id: string) => void
  selectObject: (id: string | null) => void
  // ...
}
```

**命名约定**：
- `add*` / `remove*` - 增删操作
- `update*` - 更新操作
- `toggle*` - 切换操作
- `set*` - 设置操作

**参数设计**：
- `id` 作为第一个参数，便于定位
- 使用 `Partial<T>` 接受部分更新

### 使用示例

```tsx
// 在组件中使用
function ModelList() {
  const models = useEditorStore((state) => state.models)
  const selectObject = useEditorStore((state) => state.selectObject)

  return (
    <ul>
      {models.map((model) => (
        <li key={model.id} onClick={() => selectObject(model.id)}>
          {model.name}
        </li>
      ))}
    </ul>
  )
}

// 使用选择器
function PropertiesPanel() {
  const selectedModel = useSelectedModel()

  if (!selectedModel) return <div>No selection</div>

  return <div>{selectedModel.name}</div>
}
```

## 状态更新流程

```
用户操作
    ↓
Action 调用 (set with immer)
    ↓
状态更新
    ↓
选择器计算派生状态
    ↓
组件重渲染
```

## 性能优化要点

1. **细粒度订阅**：只订阅需要的状态
2. **选择器缓存**：派生状态用 useMemo
3. **避免对象创建**：选择器返回基本类型或使用 shallow

## 注意事项

1. 不要在 store 中存储不可序列化的值（如函数、DOM 元素）
2. Three.js 对象存引用，不存数据
3. 复杂派生状态考虑用 `reselect` 库
