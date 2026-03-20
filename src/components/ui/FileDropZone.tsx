import { useFileUpload } from '@/hooks'
import { useEditorStore } from '@/stores/useEditorStore'
import type { ModelFile } from '@/types'

// 文件拖放区域组件
export function FileDropZone({ children }: { children: React.ReactNode }) {
  const {
    isDragging,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    fileInputRef,
    handleFileChange,
  } = useFileUpload()

  const addModel = useEditorStore((state) => state.addModel)

  // 处理文件加载
  const handleFilesLoaded = async (files: ModelFile[]) => {
    for (const file of files) {
      // 这里应该调用模型加载器加载文件
      // 简化处理，直接添加模型信息
      addModel({
        name: file.name,
        type: 'model',
        visible: true,
        selected: false,
        locked: false,
        object3D: null as any, // 实际项目中会设置加载后的 Three.js 对象
        children: [],
        format: file.format,
        originalFile: file,
        meshes: [],
        animations: [],
        materials: [],
      })
    }
  }

  const onDrop = async (e: React.DragEvent) => {
    const files = await handleDrop(e)
    if (files && files.length > 0) {
      handleFilesLoaded(files)
    }
  }

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = await handleFileChange(e)
    if (files && files.length > 0) {
      handleFilesLoaded(files)
    }
  }

  return (
    <div
      className="relative w-full h-full"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={onDrop}
    >
      {children}

      {/* 拖拽覆盖层 */}
      {isDragging && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-primary-500/20 backdrop-blur-sm border-2 border-dashed border-primary-400 rounded-lg animate-fade-in">
          <div className="text-center">
            <div className="mb-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-16 h-16 mx-auto text-primary-400"
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="text-primary-400 text-lg font-medium">释放文件以上传模型</p>
            <p className="text-dark-400 text-sm mt-2">支持 GLTF, GLB, OBJ, FBX 格式</p>
            <p className="text-dark-500 text-xs mt-1">GLTF 文件请同时上传 .bin 和纹理文件</p>
          </div>
        </div>
      )}

      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".gltf,.glb,.obj,.fbx,.bin,.png,.jpg,.jpeg,.webp"
        multiple
        className="hidden"
        onChange={onFileChange}
      />
    </div>
  )
}

// 上传按钮组件
export function UploadButton() {
  const { handleClick, fileInputRef, handleFileChange } = useFileUpload()
  const addModel = useEditorStore((state) => state.addModel)

  const handleFilesLoaded = async (files: ModelFile[]) => {
    for (const file of files) {
      addModel({
        name: file.name,
        type: 'model',
        visible: true,
        selected: false,
        locked: false,
        object3D: null as any,
        children: [],
        format: file.format,
        originalFile: file,
        meshes: [],
        animations: [],
        materials: [],
      })
    }
  }

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = await handleFileChange(e)
    if (files && files.length > 0) {
      handleFilesLoaded(files)
    }
  }

  return (
    <>
      <button
        className="btn-primary flex items-center gap-2"
        onClick={handleClick}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <span>上传模型</span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".gltf,.glb,.obj,.fbx,.bin,.png,.jpg,.jpeg,.webp"
        multiple
        className="hidden"
        onChange={onFileChange}
      />
    </>
  )
}
