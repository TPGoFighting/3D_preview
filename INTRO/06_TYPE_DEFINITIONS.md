# TypeScript 类型定义

## 文件位置
`/src/types/index.ts`

## 设计思路

### 类型分类

这个文件定义了整个应用的核心类型，分为以下几类：

```
类型结构
├── 模型相关
│   ├── ModelFormat    - 模型格式
│   ├── ModelFile      - 文件信息
│   ├── ModelObject    - 模型对象
│   ├── MeshInfo       - 网格信息
│   ├── AnimationInfo  - 动画信息
│   └── MaterialInfo   - 材质信息
├── 灯光相关
│   ├── LightType      - 灯光类型
│   └── LightConfig    - 灯光配置
├── 场景相关
│   ├── SceneObject    - 场景对象基类
│   ├── SceneConfig    - 场景配置
│   ├── BackgroundConfig - 背景
│   ├── GridConfig     - 网格
│   └── FogConfig      - 雾效
├── 控制器相关
│   ├── TransformMode   - 变换模式
│   ├── TransformControlsConfig - 变换控制器
│   └── ViewportConfig  - 视口配置
├── 导出相关
│   └── ExportConfig   - 导出配置
└── 应用状态
    ├── Theme          - 主题
    ├── DeviceType     - 设备类型
    └── AppState       - 应用状态接口
```

### 关键类型详解

#### ModelObject - 模型对象

```typescript
interface ModelObject extends SceneObject {
  type: 'model'
  format: ModelFormat
  originalFile?: ModelFile
  meshes: MeshInfo[]
  animations: AnimationInfo[]
  materials: MaterialInfo[]
}
```

模型对象继承自 `SceneObject`，包含：
- 网格列表：用于遍历和修改几何体
- 动画列表：用于动画播放控制
- 材质列表：用于材质编辑

#### LightConfig - 灯光配置

```typescript
interface LightConfig {
  id: string
  name: string
  type: LightType // ambient | directional | point | spot | hemisphere
  color: string
  intensity: number
  position?: [number, number, number]
  // ...更多可选属性
}
```

使用元组 `[number, number, number]` 而不是 `THREE.Vector3`：
- 可序列化（JSON 友好）
- 易于状态管理
- 与 Three.js 的 `set()` 方法兼容

#### TransformMode - 变换模式

```typescript
type TransformMode = 'translate' | 'rotate' | 'scale'
```

对应 Three.js 的 `TransformControls` 三种模式。

#### AppState - 应用状态

这是 Zustand store 的类型定义，包含：
- 模型数据
- 灯光配置
- 场景/相机/视口配置
- UI 状态
- 加载状态

### 类型与 Three.js 的关系

```typescript
interface SceneObject {
  object3D: THREE.Object3D  // 保留 Three.js 原生对象引用
}
```

**设计原则**：
1. 类型定义是可序列化的（用于状态管理）
2. Three.js 对象作为属性存储（用于渲染）
3. 通过 ID 关联类型和 Three.js 对象

### 为什么这样设计？

| 设计选择 | 理由 |
|---------|------|
| 元组代替 Vector3 | 可序列化，JSON 友好 |
| 可选属性 (?) | 不同灯光类型有不同属性 |
| 字符串颜色值 | 统一颜色格式，兼容 CSS |
| 接口继承 | 复用公共属性，类型安全 |

### 使用示例

```typescript
// 创建灯光
const light: LightConfig = {
  id: uuid(),
  name: 'Directional Light',
  type: 'directional',
  color: '#ffffff',
  intensity: 1,
  position: [5, 5, 5],
  castShadow: true,
}

// 更新材质
const updateMaterial = (material: MaterialInfo) => {
  material.color = '#ff0000'
  material.metalness = 0.8
}
```

## 注意事项

1. 避免直接使用 `THREE.*` 类型作为状态，它们不可序列化
2. 使用 TypeScript 的类型守卫进行类型收窄
3. 导出所有类型，方便其他模块导入使用
