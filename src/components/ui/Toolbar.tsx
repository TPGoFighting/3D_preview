import { useEditorStore, useTransformControls } from '@/stores/useEditorStore'
import { TransformMode } from '@/types'
import { useIsMobile } from '@/hooks'

// 工具栏图标组件
const icons = {
  translate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
    </svg>
  ),
  rotate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M21 12a9 9 0 11-6.219-8.56" />
      <polyline points="21 3 21 9 15 9" />
    </svg>
  ),
  scale: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="15" y1="3" x2="15" y2="21" />
    </svg>
  ),
  snap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M21 3L3 21M21 21L3 3" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  upload: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
}

// 变换模式工具按钮
function TransformButton({ mode, icon }: { mode: TransformMode; icon: React.ReactNode }) {
  const currentMode = useTransformControls().mode
  const setMode = useEditorStore((state) => state.setTransformMode)
  const isActive = currentMode === mode

  return (
    <button
      className={`toolbar-item ${isActive ? 'active' : ''}`}
      onClick={() => setMode(mode)}
      title={mode === 'translate' ? '移动 (W)' : mode === 'rotate' ? '旋转 (E)' : '缩放 (R)'}
    >
      {icon}
    </button>
  )
}

// 工具栏组件
export function Toolbar() {
  const isMobile = useIsMobile()
  const { showGrid } = useEditorStore((state) => state.viewportConfig)
  const { snap } = useTransformControls()
  const toggleGrid = useEditorStore((state) => state.toggleGrid)
  const toggleSnap = useEditorStore((state) => state.toggleTransformSnap)

  if (isMobile) {
    return <MobileToolbar />
  }

  return (
    <div className="glass rounded-xl p-2 flex flex-col gap-1">
      {/* 变换工具 */}
      <div className="flex flex-col gap-1 pb-2 border-b border-dark-700">
        <TransformButton mode="translate" icon={icons.translate} />
        <TransformButton mode="rotate" icon={icons.rotate} />
        <TransformButton mode="scale" icon={icons.scale} />
      </div>

      {/* 显示选项 */}
      <div className="flex flex-col gap-1 pt-1">
        <button
          className={`toolbar-item ${showGrid ? 'active' : ''}`}
          onClick={toggleGrid}
          title="显示/隐藏网格"
        >
          {icons.grid}
        </button>
        <button
          className={`toolbar-item ${snap ? 'active' : ''}`}
          onClick={toggleSnap}
          title="吸附到网格"
        >
          {icons.snap}
        </button>
      </div>
    </div>
  )
}

// 移动端工具栏
function MobileToolbar() {
  const { showGrid } = useEditorStore((state) => state.viewportConfig)
  const currentMode = useTransformControls().mode
  const setMode = useEditorStore((state) => state.setTransformMode)
  const toggleGrid = useEditorStore((state) => state.toggleGrid)

  return (
    <div className="glass rounded-full px-4 py-2 flex items-center gap-4 safe-bottom">
      <button
        className={`toolbar-item ${currentMode === 'translate' ? 'active' : ''}`}
        onClick={() => setMode('translate')}
      >
        {icons.translate}
      </button>
      <button
        className={`toolbar-item ${currentMode === 'rotate' ? 'active' : ''}`}
        onClick={() => setMode('rotate')}
      >
        {icons.rotate}
      </button>
      <button
        className={`toolbar-item ${currentMode === 'scale' ? 'active' : ''}`}
        onClick={() => setMode('scale')}
      >
        {icons.scale}
      </button>
      <div className="w-px h-6 bg-dark-600" />
      <button
        className={`toolbar-item ${showGrid ? 'active' : ''}`}
        onClick={toggleGrid}
      >
        {icons.grid}
      </button>
    </div>
  )
}
