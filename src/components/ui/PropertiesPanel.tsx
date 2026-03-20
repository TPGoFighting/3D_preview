import { useState } from 'react'
import { useEditorStore, useSelectedModel } from '@/stores/useEditorStore'
import type { MaterialInfo } from '@/types'

// 属性面板组件
export function PropertiesPanel() {
  const selectedModel = useSelectedModel()
  const sidebarOpen = useEditorStore((state) => state.propertiesPanelOpen)
  const toggleSidebar = useEditorStore((state) => state.togglePropertiesPanel)

  if (!sidebarOpen) {
    return (
      <button
        className="fixed right-4 top-4 glass rounded-lg p-2 z-10"
        onClick={toggleSidebar}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    )
  }

  return (
    <div className="panel w-72 h-full flex flex-col overflow-hidden">
      {/* 头部 */}
      <div className="flex items-center justify-between p-4 border-b border-dark-700">
        <h2 className="font-semibold text-white">属性</h2>
        <button
          className="toolbar-item w-8 h-8"
          onClick={toggleSidebar}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* 内容 */}
      <div className="flex-1 overflow-y-auto p-4">
        {selectedModel ? (
          <ModelProperties model={selectedModel} />
        ) : (
          <div className="text-dark-400 text-center py-8">
            选择一个模型查看属性
          </div>
        )}
      </div>
    </div>
  )
}

// 模型属性组件
function ModelProperties({ model }: { model: any }) {
  const [activeTab, setActiveTab] = useState<'transform' | 'material' | 'animation'>('transform')

  return (
    <div className="space-y-4">
      {/* 模型名称 */}
      <div>
        <label className="text-dark-400 text-sm mb-1 block">名称</label>
        <div className="text-white font-medium">{model.name}</div>
      </div>

      {/* 标签页 */}
      <div className="flex border-b border-dark-700">
        {(['transform', 'material'] as const).map((tab) => (
          <button
            key={tab}
            className={`flex-1 py-2 text-sm transition-colors ${
              activeTab === tab
                ? 'text-primary-400 border-b-2 border-primary-400'
                : 'text-dark-400 hover:text-white'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'transform' ? '变换' : '材质'}
          </button>
        ))}
      </div>

      {/* 标签内容 */}
      {activeTab === 'transform' && <TransformProperties />}
      {activeTab === 'material' && <MaterialProperties materials={model.materials || []} />}
    </div>
  )
}

// 变换属性
function TransformProperties() {
  return (
    <div className="space-y-4">
      {/* 位置 */}
      <PropertyGroup title="位置">
        <Vector3Input value={[0, 0, 0]} onChange={() => {}} />
      </PropertyGroup>

      {/* 旋转 */}
      <PropertyGroup title="旋转">
        <Vector3Input value={[0, 0, 0]} onChange={() => {}} suffix="°" />
      </PropertyGroup>

      {/* 缩放 */}
      <PropertyGroup title="缩放">
        <Vector3Input value={[1, 1, 1]} onChange={() => {}} />
      </PropertyGroup>
    </div>
  )
}

// 材质属性
function MaterialProperties({ materials }: { materials: MaterialInfo[] }) {
  const updateMaterial = useEditorStore((state) => state.updateMaterial)
  const selectedModel = useSelectedModel()

  if (materials.length === 0) {
    return <div className="text-dark-400 text-sm">无材质信息</div>
  }

  return (
    <div className="space-y-4">
      {materials.map((material) => (
        <div key={material.id} className="space-y-3 p-3 bg-dark-800 rounded-lg">
          <div className="text-sm font-medium text-white">{material.name}</div>

          {/* 颜色 */}
          {material.color !== undefined && (
            <PropertyGroup title="颜色">
              <ColorInput
                value={material.color}
                onChange={(color) => {
                  if (selectedModel) {
                    updateMaterial(selectedModel.id, material.id, { color })
                  }
                }}
              />
            </PropertyGroup>
          )}

          {/* 金属度 */}
          {material.metalness !== undefined && (
            <PropertyGroup title="金属度">
              <SliderInput
                value={material.metalness}
                min={0}
                max={1}
                step={0.01}
                onChange={(metalness) => {
                  if (selectedModel) {
                    updateMaterial(selectedModel.id, material.id, { metalness })
                  }
                }}
              />
            </PropertyGroup>
          )}

          {/* 粗糙度 */}
          {material.roughness !== undefined && (
            <PropertyGroup title="粗糙度">
              <SliderInput
                value={material.roughness}
                min={0}
                max={1}
                step={0.01}
                onChange={(roughness) => {
                  if (selectedModel) {
                    updateMaterial(selectedModel.id, material.id, { roughness })
                  }
                }}
              />
            </PropertyGroup>
          )}
        </div>
      ))}
    </div>
  )
}

// 属性组
function PropertyGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-dark-400 text-xs mb-1 block">{title}</label>
      {children}
    </div>
  )
}

// 向量输入
function Vector3Input({
  value,
  onChange,
  suffix = ''
}: {
  value: [number, number, number]
  onChange: (value: [number, number, number]) => void
  suffix?: string
}) {
  const axes = ['X', 'Y', 'Z'] as const
  const colors = ['text-red-400', 'text-green-400', 'text-blue-400']

  return (
    <div className="flex gap-2">
      {axes.map((axis, i) => (
        <div key={axis} className="flex-1 flex items-center gap-1">
          <span className={`text-xs ${colors[i]}`}>{axis}</span>
          <input
            type="number"
            value={value[i].toFixed(2)}
            onChange={(e) => {
              const newValue = [...value] as [number, number, number]
              newValue[i] = parseFloat(e.target.value) || 0
              onChange(newValue)
            }}
            className="input text-sm py-1 px-2"
          />
          {suffix && <span className="text-xs text-dark-400">{suffix}</span>}
        </div>
      ))}
    </div>
  )
}

// 滑块输入
function SliderInput({
  value,
  min,
  max,
  step,
  onChange,
}: {
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="slider flex-1"
      />
      <span className="text-sm text-dark-300 w-12 text-right">{value.toFixed(2)}</span>
    </div>
  )
}

// 颜色输入
function ColorInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="color-picker"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input text-sm py-1 px-2 flex-1"
        placeholder="#ffffff"
      />
    </div>
  )
}
