# 导出功能

## 文件位置
`/src/core/exporter.ts`

## 设计思路

### 支持的导出格式

| 格式 | 说明 | 文件类型 |
|------|------|----------|
| GLTF | JSON 格式，可读 | application/json |
| GLB | 二进制格式，体积小 | application/octet-stream |
| PNG | 截图导出 | image/png |

### ModelExporter 类

```typescript
class ModelExporter {
  // 导出为 GLTF/GLB
  async exportGLTF(scene, config): Promise<Blob>

  // 截图
  captureScreenshot(renderer, scene, camera): string

  // 克隆可见对象（内部方法）
  private cloneVisibleObjects(object): Object3D
}
```

### 导出流程

```
用户点击导出
     ↓
选择导出格式
     ↓
配置导出选项
     ↓
调用 exportGLTF / captureScreenshot
     ↓
生成 Blob / DataURL
     ↓
触发浏览器下载
```

### GLTFExporter 配置

```typescript
const options = {
  binary: true,        // true = GLB, false = GLTF
  includeCustomExtensions: false,
}

exporter.parse(scene, (result) => {
  // result 是 ArrayBuffer（binary=true）
  // 或 JSON 对象（binary=false）
}, onError, options)
```

### 截图功能

```typescript
captureScreenshot(renderer, scene, camera, width, height) {
  // 保存原始尺寸
  const originalSize = new THREE.Vector2()
  renderer.getSize(originalSize)

  // 设置导出尺寸
  if (width && height) {
    renderer.setSize(width, height)
  }

  // 渲染一帧
  renderer.render(scene, camera)

  // 获取 Data URL
  const dataURL = renderer.domElement.toDataURL('image/png')

  // 恢复原始尺寸
  renderer.setSize(originalSize.x, originalSize.y)

  return dataURL
}
```

**关键点**：
- 导出前临时改变渲染器尺寸
- 导出后恢复原始尺寸
- 使用 `toDataURL` 获取图像数据

### 使用示例

```tsx
import { exportModel, exportScreenshot } from '@/core/exporter'

function ExportButton() {
  const handleExport = async () => {
    // 导出模型
    await exportModel(scene, 'my-model.glb', {
      binary: true,
      onlyVisible: true,
    })
  }

  const handleScreenshot = () => {
    // 导出截图
    exportScreenshot(renderer, scene, camera, 'preview.png')
  }

  return (
    <>
      <button onClick={handleExport}>导出模型</button>
      <button onClick={handleScreenshot}>保存截图</button>
    </>
  )
}
```

## 导出配置选项

```typescript
interface ExportConfig {
  format: 'gltf' | 'glb'
  binary: boolean           // 是否二进制格式
  includeAnimations: boolean // 是否包含动画
  onlyVisible: boolean      // 是否只导出可见对象
  maxTextureSize: number    // 最大贴图尺寸
}
```

## 注意事项

1. GLB 格式体积更小，推荐使用
2. 截图时注意保存和恢复渲染器尺寸
3. 大场景导出可能需要较长时间
4. 导出前应隐藏辅助对象（网格、坐标轴等）
