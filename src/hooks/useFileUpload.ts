import { useState, useCallback, useRef } from 'react'
import { useEditorStore } from '@/stores/useEditorStore'
import type { ModelFormat, ModelFile } from '@/types'
import { v4 as uuid } from 'uuid'

// 支持的文件格式
const SUPPORTED_FORMATS: Record<ModelFormat, string[]> = {
  gltf: ['.gltf'],
  glb: ['.glb'],
  obj: ['.obj'],
  fbx: ['.fbx'],
}

// 支持的资源文件扩展名
const RESOURCE_EXTENSIONS = ['.bin', '.png', '.jpg', '.jpeg', '.webp', '.hdr', '.basis', '.ktx2']

/**
 * 文件上传 Hook
 * 处理拖拽上传和点击上传
 * 支持 GLTF 多文件上传（.gltf + .bin + 纹理）
 */
export function useFileUpload() {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const setLoading = useEditorStore((state) => state.setLoading)

  // 获取文件格式
  const getFileFormat = useCallback((filename: string): ModelFormat | null => {
    const ext = '.' + filename.split('.').pop()?.toLowerCase()
    for (const [format, extensions] of Object.entries(SUPPORTED_FORMATS)) {
      if (extensions.includes(ext)) {
        return format as ModelFormat
      }
    }
    return null
  }, [])

  // 检查是否为资源文件
  const isResourceFile = useCallback((filename: string): boolean => {
    const ext = '.' + filename.split('.').pop()?.toLowerCase()
    return RESOURCE_EXTENSIONS.includes(ext)
  }, [])

  // 处理多文件上传
  const processFiles = useCallback(async (files: FileList | File[]): Promise<ModelFile[]> => {
    const fileArray = Array.from(files)
    const validFiles: ModelFile[] = []

    // 分类文件：主模型文件和资源文件
    const modelFiles: File[] = []
    const resourceFiles: File[] = []

    for (const file of fileArray) {
      const format = getFileFormat(file.name)
      if (format) {
        modelFiles.push(file)
      } else if (isResourceFile(file.name)) {
        resourceFiles.push(file)
      } else {
        console.warn('Ignoring unsupported file:', file.name)
      }
    }

    // 处理每个模型文件
    for (const file of modelFiles) {
      const format = getFileFormat(file.name)!
      
      const modelFile: ModelFile = {
        id: uuid(),
        name: file.name,
        format,
        size: file.size,
        file,
        url: URL.createObjectURL(file),
      }

      // 如果是 GLTF 格式，关联资源文件
      if (format === 'gltf' && resourceFiles.length > 0) {
        const externalFiles: Record<string, string> = {}
        
        for (const resourceFile of resourceFiles) {
          // 使用文件名作为 key
          const fileName = resourceFile.name
          // 使用相对路径作为 key（支持不同目录结构）
          externalFiles[fileName] = URL.createObjectURL(resourceFile)
          console.log('Associated resource:', fileName, '->', externalFiles[fileName])
        }
        
        modelFile.externalFiles = externalFiles
        modelFile.size += resourceFiles.reduce((sum, f) => sum + f.size, 0)
      }

      validFiles.push(modelFile)
    }

    // 如果没有主模型文件，但有资源文件，显示错误
    if (modelFiles.length === 0 && resourceFiles.length > 0) {
      setError('请上传主模型文件 (.gltf, .glb, .obj, .fbx)')
    }

    return validFiles
  }, [getFileFormat, isResourceFile])

  // 拖拽处理
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    setError(null)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      setLoading(true, '正在加载模型...')
      try {
        const modelFiles = await processFiles(files)
        return modelFiles
      } finally {
        setLoading(false)
      }
    }
    return []
  }, [processFiles, setLoading])

  // 点击上传
  const handleClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const files = e.target.files
    if (files && files.length > 0) {
      setLoading(true, '正在加载模型...')
      try {
        const modelFiles = await processFiles(files)
        // 重置 input
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
        return modelFiles
      } finally {
        setLoading(false)
      }
    }
    return []
  }, [processFiles, setLoading])

  return {
    isDragging,
    error,
    fileInputRef,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleClick,
    handleFileChange,
    processFiles,
    clearError: () => setError(null),
  }
}