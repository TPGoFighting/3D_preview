# Three.js 画布组件

## 文件位置
- `/src/components/canvas/Scene.tsx` - 主场景
- `/src/components/canvas/Lights.tsx` - 灯光
- `/src/components/canvas/Model.tsx` - 模型
- `/src/components/canvas/index.ts` - 导出

## 设计思路

### React Three Fiber (R3F) 架构

```
Canvas (R3F 画布)
├── PerspectiveCamera (透视相机)
├── SceneBackground (场景背景)
├── Lights (灯光系统)
│   ├── AmbientLight
│   ├── DirectionalLight
│   └── ...
├── SceneGrid (地面网格)
├── Model[] (模型列表)
│   └── primitive (Three.js 原生对象)
├── OrbitControls (轨道控制器)
├── TransformControls (变换控制器)
├── GizmoHelper (坐标轴辅助)
└── Environment (环境贴图)
```

### EditorCanvas - 主画布组件

```tsx
<Canvas
  shadows                    // 启用阴影
  camera={{ position: [5, 5, 5], fov: 50 }}
  gl={{
    antialias: true,         // 抗锯齿
    powerPreference: 'high-performance',  // GPU 性能模式
  }}
  dpr={[1, 2]}              // 像素比自适应
>
  <SceneContent />
</Canvas>
```

**关键配置**：
| 配置 | 说明 |
|------|------|
| `shadows` | 启用阴影渲染 |
| `antialias` | 抗锯齿，提升画面质量 |
| `dpr` | 像素比范围，平衡清晰度和性能 |

### Lights - 灯光系统

根据配置动态渲染不同类型灯光：

```tsx
function Light({ config }: { config: LightConfig }) {
  switch (config.type) {
    case 'ambient': return <AmbientLight ... />
    case 'directional': return <DirectionalLight ... />
    case 'point': return <PointLight ... />
    case 'spot': return <SpotLight ... />
    case 'hemisphere': return <HemisphereLight ... />
  }
}
```

**阴影配置**：
```tsx
<DirectionalLight
  castShadow
  shadow-mapSize={[2048, 2048]}  // 阴影贴图尺寸
  shadow-camera-far={50}
  shadow-camera-left={-10}
  // ...
/>
```

### SceneGrid - 地面网格

使用 `@react-three/drei` 的 Grid 组件：

```tsx
<Grid
  args={[size, divisions]}    // 尺寸和分割数
  cellColor="#444444"         // 单元格颜色
  sectionColor="#888888"      // 大区块颜色
  fadeDistance={50}           // 淡出距离
  infiniteGrid={true}         // 无限网格
/>
```

### CameraControls - 轨道控制器

```tsx
<OrbitControls
  enableDamping              // 启用阻尼
  dampingFactor={0.05}       // 阻尼系数
  minDistance={1}            // 最小距离
  maxDistance={100}          // 最大距离
  // 移动端触摸配置
  touches={{
    ONE: THREE.TOUCH.ROTATE,       // 单指旋转
    TWO: THREE.TOUCH.DOLLY_PAN,    // 双指缩放平移
  }}
/>
```

**移动端适配**：
- 单指旋转
- 双指缩放/平移
- 调整灵敏度

### TransformControls - 变换控制器

```tsx
<TransformControls
  mode="translate"           // translate | rotate | scale
  snapOn={true}              // 吸附开关
  snap={{ translate: 0.5 }}  // 吸附值
  space="world"              // world | local
/>
```

### SceneBackground - 场景背景

支持三种背景类型：

```tsx
// 纯色背景
scene.background = new THREE.Color(color)

// 渐变背景（使用 Canvas 生成纹理）
const canvas = document.createElement('canvas')
const gradient = ctx.createLinearGradient(...)
const texture = new THREE.CanvasTexture(canvas)
scene.background = texture
```

### Model - 模型组件

```tsx
function Model({ modelData }: ModelProps) {
  // 点击选择
  const handleClick = (e) => {
    e.stopPropagation()
    selectObject(modelData.id)
  }

  return (
    <group onClick={handleClick}>
      {/* 模型内容 */}
      {/* 选中高亮 */}
      {modelData.selected && (
        <meshBasicMaterial wireframe color="#0ea5e9" />
      )}
    </group>
  )
}
```

### useModelLoader - 模型加载 Hook

```tsx
export function useModelLoader(url: string, format: ModelFormat) {
  const loader = getLoader(format)  // 根据格式选择加载器

  loader.load(url, (result) => {
    setModel(result.scene || result)
  })

  return { model, error, loading }
}
```

**支持的加载器**：
| 格式 | 加载器 |
|------|--------|
| GLTF/GLB | GLTFLoader |
| OBJ | OBJLoader |
| FBX | FBXLoader |

## R3F vs 原生 Three.js

| 特性 | R3F | 原生 Three.js |
|------|-----|---------------|
| 代码风格 | 声明式 (JSX) | 命令式 |
| 状态管理 | React 状态 | 手动管理 |
| 性能优化 | 自动批处理 | 手动优化 |
| 生命周期 | useEffect | 手动管理 |

## 注意事项

1. `useGLTF` 会缓存加载的模型，避免重复加载
2. `primitive` 直接使用 Three.js 对象，不会被 R3F 管理
3. 阴影是性能杀手，移动端应降低 `shadow-mapSize`
4. `dispose` 三维对象避免内存泄漏
