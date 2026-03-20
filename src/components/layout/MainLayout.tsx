import { useEffect, useState } from 'react'
import { useDeviceDetect, useIsMobile } from '@/hooks'
import { useEditorStore } from '@/stores/useEditorStore'
import { EditorCanvas } from '@/components/canvas'
import { Toolbar, PropertiesPanel, FileDropZone, LightPanel, UploadButton } from '@/components/ui'

// 主布局组件
export function MainLayout() {
  // 设备检测
  useDeviceDetect()
  const isMobile = useIsMobile()

  if (isMobile) {
    return <MobileLayout />
  }

  return <DesktopLayout />
}

// 桌面端布局
function DesktopLayout() {
  const sidebarOpen = useEditorStore((state) => state.sidebarOpen)
  const propertiesOpen = useEditorStore((state) => state.propertiesPanelOpen)

  return (
    <div className="flex h-full">
      {/* 左侧边栏 */}
      {sidebarOpen && (
        <aside className="w-64 border-r border-dark-700 flex flex-col bg-dark-900/50">
          <SidebarContent />
        </aside>
      )}

      {/* 中间区域 */}
      <div className="flex-1 relative">
        {/* 3D 画布 */}
        <FileDropZone>
          <EditorCanvas />
        </FileDropZone>

        {/* 左侧工具栏 */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <Toolbar />
        </div>
      </div>

      {/* 右侧属性面板 */}
      {propertiesOpen && (
        <aside className="w-72 border-l border-dark-700 bg-dark-900/50">
          <PropertiesPanel />
        </aside>
      )}

      {/* 快捷键提示 */}
      <KeyboardShortcuts />
    </div>
  )
}

// 移动端布局
function MobileLayout() {
  return (
    <div className="flex flex-col h-full">
      {/* 顶部栏 */}
      <header className="flex items-center justify-between px-4 py-2 glass border-b border-dark-700">
        <h1 className="text-lg font-semibold">3D Editor</h1>
        <MobileMenuButton />
      </header>

      {/* 3D 画布 */}
      <div className="flex-1 relative">
        <FileDropZone>
          <EditorCanvas />
        </FileDropZone>

        {/* 底部工具栏 */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <Toolbar />
        </div>
      </div>
    </div>
  )
}

// 侧边栏内容
function SidebarContent() {
  const [activeTab, setActiveTab] = useState<'models' | 'lights'>('models')
  const models = useEditorStore((state) => state.models)

  return (
    <div className="flex flex-col h-full">
      {/* 标签页 */}
      <div className="flex border-b border-dark-700">
        <button
          className={`flex-1 py-3 text-sm ${activeTab === 'models' ? 'text-primary-400 border-b-2 border-primary-400' : 'text-dark-400'}`}
          onClick={() => setActiveTab('models')}
        >
          模型
        </button>
        <button
          className={`flex-1 py-3 text-sm ${activeTab === 'lights' ? 'text-primary-400 border-b-2 border-primary-400' : 'text-dark-400'}`}
          onClick={() => setActiveTab('lights')}
        >
          灯光
        </button>
      </div>

      {/* 内容 */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'models' && <ModelList models={models} />}
        {activeTab === 'lights' && <LightPanel />}
      </div>

      {/* 底部上传按钮 */}
      <div className="p-4 border-t border-dark-700">
        <UploadButton />
      </div>
    </div>
  )
}

// 模型列表
function ModelList({ models }: { models: any[] }) {
  const selectObject = useEditorStore((state) => state.selectObject)
  const selectedId = useEditorStore((state) => state.selectedObjectId)

  if (models.length === 0) {
    return (
      <div className="text-center py-8 text-dark-400">
        <p>还没有模型</p>
        <p className="text-sm mt-2">拖拽文件或点击上传</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {models.map((model) => (
        <div
          key={model.id}
          className={`p-3 rounded-lg cursor-pointer transition-colors ${
            selectedId === model.id
              ? 'bg-primary-500/20 border border-primary-500/50'
              : 'bg-dark-800 hover:bg-dark-700'
          }`}
          onClick={() => selectObject(model.id)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-dark-700 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-dark-300">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{model.name}</p>
              <p className="text-xs text-dark-400">{model.format.toUpperCase()}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// 移动端菜单按钮
function MobileMenuButton() {
  const toggleSidebar = useEditorStore((state) => state.toggleSidebar)

  return (
    <button className="btn-icon" onClick={toggleSidebar}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  )
}

// 键盘快捷键
function KeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 忽略输入框中的按键
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      const setMode = useEditorStore.getState().setTransformMode
      const toggleGrid = useEditorStore.getState().toggleGrid

      switch (e.key.toLowerCase()) {
        case 'w':
          setMode('translate')
          break
        case 'e':
          setMode('rotate')
          break
        case 'r':
          setMode('scale')
          break
        case 'g':
          toggleGrid()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return null
}