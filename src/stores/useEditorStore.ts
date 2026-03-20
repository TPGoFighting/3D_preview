import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { v4 as uuid } from 'uuid'
import type {
  AppState,
  ModelObject,
  LightConfig,
  LightType,
  TransformMode,
  Theme,
  DeviceType,
  BackgroundConfig,
  GridConfig,
  MaterialInfo,
} from '@/types'

// 初始状态
const initialState = {
  // 模型
  models: [] as ModelObject[],
  selectedObjectId: null as string | null,

  // 灯光 - 默认一个环境光和一个方向光
  lights: [
    {
      id: 'ambient-default',
      name: 'Ambient Light',
      type: 'ambient' as LightType,
      color: '#ffffff',
      intensity: 0.5,
    },
    {
      id: 'directional-default',
      name: 'Directional Light',
      type: 'directional' as LightType,
      color: '#ffffff',
      intensity: 1,
      position: [5, 5, 5] as [number, number, number],
      castShadow: true,
      shadowMapSize: 2048,
    },
  ] as LightConfig[],

  // 场景配置
  sceneConfig: {
    background: {
      type: 'color' as const,
      color: '#1a1a2e',
    },
    grid: {
      visible: true,
      size: 20,
      divisions: 20,
      color: '#444444',
      centerLineColor: '#888888',
    },
    fog: undefined,
  },

  // 相机配置
  cameraConfig: {
    position: [5, 5, 5] as [number, number, number],
    target: [0, 0, 0] as [number, number, number],
    fov: 50,
    near: 0.1,
    far: 1000,
  },

  // 视口配置
  viewportConfig: {
    showGrid: true,
    showAxes: true,
    showHelpers: false,
    wireframe: false,
    stats: false,
  },

  // 变换控制器
  transformControls: {
    enabled: true,
    mode: 'translate' as TransformMode,
    snap: false,
    snapValue: {
      translate: 0.5,
      rotate: 15,
      scale: 0.1,
    },
    showX: true,
    showY: true,
    showZ: true,
    space: 'world' as const,
  },

  // UI 状态
  theme: 'dark' as Theme,
  deviceType: 'desktop' as DeviceType,
  sidebarOpen: true,
  propertiesPanelOpen: true,

  // 加载状态
  isLoading: false,
  loadingMessage: '',
}

// 创建 store
export const useEditorStore = create<AppState & EditorActions>()(
  immer((set) => ({
    ...initialState,

    // ==================== 模型操作 ====================

    addModel: (model: Omit<ModelObject, 'id'>) => {
      set((state) => {
        const newModel: ModelObject = {
          ...model,
          id: uuid(),
        }
        state.models.push(newModel)
        state.selectedObjectId = newModel.id
      })
    },

    removeModel: (id: string) => {
      set((state) => {
        state.models = state.models.filter((m) => m.id !== id)
        if (state.selectedObjectId === id) {
          state.selectedObjectId = null
        }
      })
    },

    selectObject: (id: string | null) => {
      set((state) => {
        // 取消之前选中
        if (state.selectedObjectId) {
          const prevModel = state.models.find((m) => m.id === state.selectedObjectId)
          if (prevModel) prevModel.selected = false
        }
        // 选中新对象
        if (id) {
          const newModel = state.models.find((m) => m.id === id)
          if (newModel) newModel.selected = true
        }
        state.selectedObjectId = id
      })
    },

    // ==================== 灯光操作 ====================

    addLight: (type: LightType) => {
      set((state) => {
        const defaultConfigs: Record<LightType, Partial<LightConfig>> = {
          ambient: { color: '#ffffff', intensity: 0.5 },
          directional: {
            color: '#ffffff',
            intensity: 1,
            position: [5, 5, 5],
            castShadow: true,
          },
          point: {
            color: '#ffffff',
            intensity: 1,
            position: [0, 5, 0],
            distance: 10,
            decay: 2,
          },
          spot: {
            color: '#ffffff',
            intensity: 1,
            position: [0, 5, 5],
            angle: Math.PI / 6,
            penumbra: 0.1,
            castShadow: true,
          },
          hemisphere: {
            color: '#ffffff',
            groundColor: '#444444',
            intensity: 1,
          },
        }

        const light: LightConfig = {
          id: uuid(),
          name: `${type.charAt(0).toUpperCase() + type.slice(1)} Light`,
          type,
          ...defaultConfigs[type],
        } as LightConfig

        state.lights.push(light)
      })
    },

    updateLight: (id: string, updates: Partial<LightConfig>) => {
      set((state) => {
        const light = state.lights.find((l) => l.id === id)
        if (light) {
          Object.assign(light, updates)
        }
      })
    },

    removeLight: (id: string) => {
      set((state) => {
        state.lights = state.lights.filter((l) => l.id !== id)
      })
    },

    // ==================== 场景配置 ====================

    updateBackground: (config: Partial<BackgroundConfig>) => {
      set((state) => {
        Object.assign(state.sceneConfig.background, config)
      })
    },

    updateGrid: (config: Partial<GridConfig>) => {
      set((state) => {
        Object.assign(state.sceneConfig.grid, config)
      })
    },

    toggleGrid: () => {
      set((state) => {
        state.viewportConfig.showGrid = !state.viewportConfig.showGrid
        state.sceneConfig.grid.visible = !state.sceneConfig.grid.visible
      })
    },

    // ==================== 变换控制器 ====================

    setTransformMode: (mode: TransformMode) => {
      set((state) => {
        state.transformControls.mode = mode
      })
    },

    toggleTransformSnap: () => {
      set((state) => {
        state.transformControls.snap = !state.transformControls.snap
      })
    },

    // ==================== 材质操作 ====================

    updateMaterial: (modelId: string, materialId: string, updates: Partial<MaterialInfo>) => {
      set((state) => {
        const model = state.models.find((m) => m.id === modelId)
        if (model) {
          const material = model.materials.find((m) => m.id === materialId)
          if (material) {
            Object.assign(material, updates)
          }
        }
      })
    },

    // ==================== UI 操作 ====================

    setTheme: (theme: Theme) => {
      set((state) => {
        state.theme = theme
      })
    },

    setDeviceType: (deviceType: DeviceType) => {
      set((state) => {
        state.deviceType = deviceType
        // 移动端默认关闭侧边栏
        if (deviceType === 'mobile') {
          state.sidebarOpen = false
          state.propertiesPanelOpen = false
        }
      })
    },

    toggleSidebar: () => {
      set((state) => {
        state.sidebarOpen = !state.sidebarOpen
      })
    },

    togglePropertiesPanel: () => {
      set((state) => {
        state.propertiesPanelOpen = !state.propertiesPanelOpen
      })
    },

    // ==================== 加载状态 ====================

    setLoading: (isLoading: boolean, message = '') => {
      set((state) => {
        state.isLoading = isLoading
        state.loadingMessage = message
      })
    },

    // ==================== 历史记录 ====================

    canUndo: false,
    canRedo: false,
  }))
)

// Editor Actions 接口
interface EditorActions {
  // 模型操作
  addModel: (model: Omit<ModelObject, 'id'>) => void
  removeModel: (id: string) => void
  selectObject: (id: string | null) => void

  // 灯光操作
  addLight: (type: LightType) => void
  updateLight: (id: string, updates: Partial<LightConfig>) => void
  removeLight: (id: string) => void

  // 场景配置
  updateBackground: (config: Partial<BackgroundConfig>) => void
  updateGrid: (config: Partial<GridConfig>) => void
  toggleGrid: () => void

  // 变换控制器
  setTransformMode: (mode: TransformMode) => void
  toggleTransformSnap: () => void

  // 材质操作
  updateMaterial: (modelId: string, materialId: string, updates: Partial<MaterialInfo>) => void

  // UI 操作
  setTheme: (theme: Theme) => void
  setDeviceType: (deviceType: DeviceType) => void
  toggleSidebar: () => void
  togglePropertiesPanel: () => void

  // 加载状态
  setLoading: (isLoading: boolean, message?: string) => void
}

// 选择器 hooks - 优化性能
export const useSelectedModel = () =>
  useEditorStore((state) => {
    if (!state.selectedObjectId) return null
    return state.models.find((m) => m.id === state.selectedObjectId) ?? null
  })

export const useLights = () => useEditorStore((state) => state.lights)

export const useSceneConfig = () => useEditorStore((state) => state.sceneConfig)

export const useViewportConfig = () => useEditorStore((state) => state.viewportConfig)

export const useTransformControls = () => useEditorStore((state) => state.transformControls)

export const useUIState = () =>
  useEditorStore((state) => ({
    theme: state.theme,
    deviceType: state.deviceType,
    sidebarOpen: state.sidebarOpen,
    propertiesPanelOpen: state.propertiesPanelOpen,
  }))
