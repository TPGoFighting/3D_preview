import { useRef, useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  Grid,
  GizmoHelper,
  GizmoViewport,
  PerspectiveCamera,
} from '@react-three/drei'
import * as THREE from 'three'
import { useEditorStore, useSceneConfig, useViewportConfig } from '@/stores/useEditorStore'
import { Model } from './Model'
import { Lights } from './Lights'
import { useIsMobile } from '@/hooks'

// 场景背景组件
function SceneBackground() {
  const sceneConfig = useSceneConfig()
  const { scene } = useThree()

  useEffect(() => {
    const { background } = sceneConfig

    if (background.type === 'color' && background.color) {
      scene.background = new THREE.Color(background.color)
    } else if (background.type === 'gradient' && background.gradientColors) {
      // 渐变背景使用着色器
      const canvas = document.createElement('canvas')
      canvas.width = 2
      canvas.height = 512
      const ctx = canvas.getContext('2d')!
      const gradient = ctx.createLinearGradient(0, 0, 0, 512)
      gradient.addColorStop(0, background.gradientColors[0])
      gradient.addColorStop(1, background.gradientColors[1])
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 2, 512)

      const texture = new THREE.CanvasTexture(canvas)
      texture.mapping = THREE.EquirectangularReflectionMapping
      scene.background = texture
    }
  }, [sceneConfig, scene])

  return null
}

// 场景网格
function SceneGrid() {
  const gridConfig = useSceneConfig().grid
  const showGrid = useViewportConfig().showGrid

  if (!showGrid || !gridConfig.visible) return null

  return (
    <Grid
      args={[gridConfig.size, gridConfig.divisions]}
      cellSize={gridConfig.size / gridConfig.divisions}
      cellThickness={0.5}
      cellColor={gridConfig.color}
      sectionSize={gridConfig.size / 4}
      sectionThickness={1}
      sectionColor={gridConfig.centerLineColor}
      fadeDistance={50}
      fadeStrength={1}
      followCamera={false}
      infiniteGrid={true}
    />
  )
}

// 轨道控制器
function CameraControls() {
  const controlsRef = useRef<any>(null)
  const isMobile = useIsMobile()
  const cameraConfig = useEditorStore((state) => state.cameraConfig)

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        target={cameraConfig.target}
        enableDamping
        dampingFactor={0.05}
        minDistance={1}
        maxDistance={100}
        // 移动端优化
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        }}
        // 移动端禁用平移（由双指控制）
        enablePan={!isMobile}
        // 触摸灵敏度
        rotateSpeed={isMobile ? 0.5 : 1}
        zoomSpeed={isMobile ? 0.5 : 1}
      />
    </>
  )
}

// 主场景内容
function SceneContent() {
  const models = useEditorStore((state) => state.models)
  const viewportConfig = useViewportConfig()

  return (
    <>
      {/* 相机 */}
      <PerspectiveCamera makeDefault position={[5, 5, 5]} fov={50} />

      {/* 背景 */}
      <SceneBackground />

      {/* 灯光 */}
      <Lights />

      {/* 网格 */}
      <SceneGrid />

      {/* 模型 */}
      {models.map((model) => (
        <Model key={model.id} modelData={model} />
      ))}

      {/* 控制器 */}
      <CameraControls />

      {/* 坐标轴辅助 */}
      {viewportConfig.showAxes && (
        <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport labelColor="white" axisHeadScale={1} />
        </GizmoHelper>
      )}
    </>
  )
}

// 主画布组件
export function EditorCanvas() {
  const isLoading = useEditorStore((state) => state.isLoading)

  return (
    <div className="canvas-container w-full h-full">
      <Canvas
        shadows
        camera={{ position: [5, 5, 5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]} // 像素比，自适应高 DPI 屏幕
      >
        <SceneContent />
      </Canvas>

      {/* 加载遮罩 */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-950/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="loader" />
            <span className="text-dark-200">加载中...</span>
          </div>
        </div>
      )}
    </div>
  )
}
