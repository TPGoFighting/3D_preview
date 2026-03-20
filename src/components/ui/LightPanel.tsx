import { useState } from 'react'
import { useEditorStore, useLights } from '@/stores/useEditorStore'
import type { LightType, LightConfig } from '@/types'

// 灯光图标
const lightIcons: Record<LightType, React.ReactNode> = {
  ambient: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  ),
  directional: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
    </svg>
  ),
  point: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <circle cx="12" cy="12" r="6" />
    </svg>
  ),
  spot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <polygon points="12,2 22,22 2,22" />
    </svg>
  ),
  hemisphere: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  ),
}

// 灯光面板组件
export function LightPanel() {
  const lights = useLights()
  const addLight = useEditorStore((state) => state.addLight)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {/* 标题 */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">灯光</h3>
        <AddLightButton onAdd={addLight} />
      </div>

      {/* 灯光列表 */}
      <div className="space-y-2">
        {lights.map((light) => (
          <LightItem
            key={light.id}
            light={light}
            expanded={expandedId === light.id}
            onToggle={() => setExpandedId(expandedId === light.id ? null : light.id)}
          />
        ))}
      </div>
    </div>
  )
}

// 添加灯光按钮
function AddLightButton({ onAdd }: { onAdd: (type: LightType) => void }) {
  const [isOpen, setIsOpen] = useState(false)

  const lightTypes: { type: LightType; label: string }[] = [
    { type: 'ambient', label: '环境光' },
    { type: 'directional', label: '方向光' },
    { type: 'point', label: '点光源' },
    { type: 'spot', label: '聚光灯' },
    { type: 'hemisphere', label: '半球光' },
  ]

  return (
    <div className="relative">
      <button
        className="btn-ghost text-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        + 添加
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 bg-dark-800 border border-dark-600 rounded-lg shadow-lg z-10 min-w-[120px]">
          {lightTypes.map(({ type, label }) => (
            <button
              key={type}
              className="w-full px-3 py-2 text-left text-sm hover:bg-dark-700 flex items-center gap-2"
              onClick={() => {
                onAdd(type)
                setIsOpen(false)
              }}
            >
              {lightIcons[type]}
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// 灯光项
function LightItem({
  light,
  expanded,
  onToggle,
}: {
  light: LightConfig
  expanded: boolean
  onToggle: () => void
}) {
  const updateLight = useEditorStore((state) => state.updateLight)
  const removeLight = useEditorStore((state) => state.removeLight)

  return (
    <div className="bg-dark-800 rounded-lg overflow-hidden">
      {/* 头部 */}
      <div
        className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-dark-700"
        onClick={onToggle}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: light.color }}
          />
          <span className="text-sm text-white">{light.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-dark-400">{light.type}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`w-4 h-4 text-dark-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {/* 展开内容 */}
      {expanded && (
        <div className="px-3 py-2 border-t border-dark-700 space-y-3">
          {/* 颜色 */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-dark-400 w-16">颜色</label>
            <input
              type="color"
              value={light.color}
              onChange={(e) => updateLight(light.id, { color: e.target.value })}
              className="color-picker w-8 h-8"
            />
            <input
              type="text"
              value={light.color}
              onChange={(e) => updateLight(light.id, { color: e.target.value })}
              className="input text-xs py-1 flex-1"
            />
          </div>

          {/* 强度 */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-dark-400 w-16">强度</label>
            <input
              type="range"
              min={0}
              max={5}
              step={0.1}
              value={light.intensity}
              onChange={(e) => updateLight(light.id, { intensity: parseFloat(e.target.value) })}
              className="slider flex-1"
            />
            <span className="text-xs text-dark-300 w-8 text-right">{light.intensity.toFixed(1)}</span>
          </div>

          {/* 位置（对于有位置的灯光） */}
          {light.position && (
            <div className="space-y-1">
              <label className="text-xs text-dark-400">位置</label>
              <div className="flex gap-2">
                {['X', 'Y', 'Z'].map((axis, i) => (
                  <div key={axis} className="flex-1 flex items-center gap-1">
                    <span className="text-xs text-dark-400">{axis}</span>
                    <input
                      type="number"
                      value={light.position![i].toFixed(1)}
                      onChange={(e) => {
                        const newPos = [...light.position!] as [number, number, number]
                        newPos[i] = parseFloat(e.target.value) || 0
                        updateLight(light.id, { position: newPos })
                      }}
                      className="input text-xs py-1 px-2"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 阴影 */}
          {light.castShadow !== undefined && (
            <div className="flex items-center gap-2">
              <label className="text-xs text-dark-400 w-16">阴影</label>
              <button
                className={`w-10 h-5 rounded-full transition-colors ${light.castShadow ? 'bg-primary-500' : 'bg-dark-600'}`}
                onClick={() => updateLight(light.id, { castShadow: !light.castShadow })}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${light.castShadow ? 'translate-x-5' : 'translate-x-0.5'}`}
                />
              </button>
            </div>
          )}

          {/* 删除按钮 */}
          <button
            className="w-full btn-ghost text-red-400 hover:text-red-300 text-sm py-1"
            onClick={() => removeLight(light.id)}
          >
            删除灯光
          </button>
        </div>
      )}
    </div>
  )
}
