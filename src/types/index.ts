import * as THREE from 'three'

// 模型格式类型
export type ModelFormat = 'gltf' | 'glb' | 'obj' | 'fbx'

// 模型文件信息
export interface ModelFile {
  id: string
  name: string
  format: ModelFormat
  size: number
  file: File
  url: string // Object URL
  externalFiles?: Record<string, string> // 外部文件名 -> URL 映射（用于 gltf 的 bin 和纹理文件）
}

// 场景对象类型
export type SceneObjectType = 'model' | 'light' | 'helper' | 'group'

// 场景对象基础接口
export interface SceneObject {
  id: string
  name: string
  type: SceneObjectType
  visible: boolean
  selected: boolean
  locked: boolean
  object3D: THREE.Object3D
  children: SceneObject[]
}

// 模型对象
export interface ModelObject extends SceneObject {
  type: 'model'
  format: ModelFormat
  originalFile?: ModelFile
  meshes: MeshInfo[]
  animations: AnimationInfo[]
  materials: MaterialInfo[]
}

// 网格信息
export interface MeshInfo {
  id: string
  name: string
  geometry: THREE.BufferGeometry
  material: THREE.Material | THREE.Material[]
  visible: boolean
  castShadow: boolean
  receiveShadow: boolean
}

// 动画信息
export interface AnimationInfo {
  id: string
  name: string
  duration: number
  playing: boolean
  loop: boolean
}

// 材质信息
export interface MaterialInfo {
  id: string
  name: string
  type: string
  color?: string
  metalness?: number
  roughness?: number
  opacity?: number
  transparent?: boolean
  map?: string // 贴图 URL
  normalMap?: string
  roughnessMap?: string
  metalnessMap?: string
  aoMap?: string
  emissiveMap?: string
  emissive?: string
  emissiveIntensity?: number
}

// 灯光类型
export type LightType = 'ambient' | 'directional' | 'point' | 'spot' | 'hemisphere'

// 灯光配置
export interface LightConfig {
  id: string
  name: string
  type: LightType
  color: string
  intensity: number
  position?: [number, number, number]
  target?: [number, number, number]
  castShadow?: boolean
  shadowMapSize?: number
  // Point/Spot light
  distance?: number
  decay?: number
  // Spot light
  angle?: number
  penumbra?: number
  // Hemisphere light
  groundColor?: string
}

// 相机配置
export interface CameraConfig {
  position: [number, number, number]
  target: [number, number, number]
  fov: number
  near: number
  far: number
}

// 场景配置
export interface SceneConfig {
  background: BackgroundConfig
  grid: GridConfig
  fog?: FogConfig
}

// 背景配置
export type BackgroundType = 'color' | 'gradient' | 'image' | 'hdr'

export interface BackgroundConfig {
  type: BackgroundType
  color?: string
  gradientColors?: [string, string]
  image?: string
  hdr?: string
}

// 网格配置
export interface GridConfig {
  visible: boolean
  size: number
  divisions: number
  color: string
  centerLineColor: string
}

// 雾效配置
export interface FogConfig {
  type: 'linear' | 'exponential'
  color: string
  near?: number
  far?: number
  density?: number
}

// 变换模式
export type TransformMode = 'translate' | 'rotate' | 'scale'

// 变换控制器配置
export interface TransformControlsConfig {
  enabled: boolean
  mode: TransformMode
  snap: boolean
  snapValue: {
    translate: number
    rotate: number
    scale: number
  }
  showX: boolean
  showY: boolean
  showZ: boolean
  space: 'world' | 'local'
}

// 导出配置
export interface ExportConfig {
  format: 'gltf' | 'glb' | 'obj'
  binary: boolean
  includeAnimations: boolean
  includeCustomProperties: boolean
  onlyVisible: boolean
  maxTextureSize: number
}

// 视口配置
export interface ViewportConfig {
  showGrid: boolean
  showAxes: boolean
  showHelpers: boolean
  wireframe: boolean
  stats: boolean
}

// 应用主题
export type Theme = 'dark' | 'light'

// 设备类型
export type DeviceType = 'desktop' | 'tablet' | 'mobile'

// 应用状态
export interface AppState {
  // 模型相关
  models: ModelObject[]
  selectedObjectId: string | null

  // 灯光
  lights: LightConfig[]

  // 场景配置
  sceneConfig: SceneConfig
  cameraConfig: CameraConfig
  viewportConfig: ViewportConfig

  // 变换控制器
  transformControls: TransformControlsConfig

  // UI 状态
  theme: Theme
  deviceType: DeviceType
  sidebarOpen: boolean
  propertiesPanelOpen: boolean

  // 加载状态
  isLoading: boolean
  loadingMessage: string

  // 历史记录
  canUndo: boolean
  canRedo: boolean
}

// 操作类型（用于历史记录）
export interface HistoryAction {
  type: string
  payload: unknown
  timestamp: number
}

// 文件拖放事件
export interface DropEvent {
  files: File[]
  position: { x: number; y: number }
}
