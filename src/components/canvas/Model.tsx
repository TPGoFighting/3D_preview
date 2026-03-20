import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js'
import { useEditorStore } from '@/stores/useEditorStore'
import type { ModelObject, ModelFormat } from '@/types'

interface ModelProps {
  modelData: ModelObject
}

// 模型组件
export function Model({ modelData }: ModelProps) {
  const meshRef = useRef<THREE.Group>(null)
  const selectObject = useEditorStore((state) => state.selectObject)
  const [loadedModel, setLoadedModel] = useState<THREE.Object3D | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 获取模型 URL 和格式
  const modelUrl = modelData.originalFile?.url
  const modelFormat = modelData.format
  const externalFiles = modelData.originalFile?.externalFiles

  // 调试信息
  useEffect(() => {
    console.log('Model data:', {
      name: modelData.name,
      format: modelFormat,
      url: modelUrl,
      externalFiles: externalFiles ? Object.keys(externalFiles) : 'none',
    })
  }, [modelData, modelFormat, modelUrl, externalFiles])

  // 加载模型
  useEffect(() => {
    if (!modelUrl || !modelFormat) {
      console.log('No model URL or format, skipping load')
      return
    }

    console.log('Loading model:', modelUrl, 'format:', modelFormat)
    setLoading(true)
    setError(null)

    const loader = getLoader(modelFormat)

    // 对于 GLTF 格式，设置资源管理器以处理外部文件
    if ((modelFormat === 'gltf' || modelFormat === 'glb') && externalFiles) {
      const manager = new THREE.LoadingManager()
      
      // 创建文件名到 URL 的映射
      manager.setURLModifier((url: string) => {
        // 解码 URL 获取原始文件名
        const decodedUrl = decodeURIComponent(url)
        console.log('URL Modifier called for:', decodedUrl)
        
        // 检查是否在 externalFiles 中
        if (externalFiles[decodedUrl]) {
          console.log('Found external file:', decodedUrl)
          return externalFiles[decodedUrl]
        }
        
        // 尝试匹配文件名（去掉路径）
        const fileName = decodedUrl.split('/').pop() || decodedUrl
        if (externalFiles[fileName]) {
          console.log('Found external file by name:', fileName)
          return externalFiles[fileName]
        }
        
        console.log('External file not found:', decodedUrl)
        return url
      })
      
      ;(loader as GLTFLoader).manager = manager
    }

    loader.load(
      modelUrl,
      (result) => {
        console.log('Model loaded successfully:', result)
        // GLTF/GLB 返回 { scene, ... }，其他返回 Object3D
        const scene = modelFormat === 'gltf' || modelFormat === 'glb'
          ? (result as { scene: THREE.Group }).scene
          : result as THREE.Object3D

        // 居中模型并缩放到合适大小
        const box = new THREE.Box3().setFromObject(scene)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())

        // 计算缩放比例，使模型适合视图
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = maxDim > 10 ? 10 / maxDim : 1
        scene.scale.multiplyScalar(scale)

        // 居中
        scene.position.sub(center.multiplyScalar(scale))

        console.log('Model processed, size:', size, 'scale:', scale)
        setLoadedModel(scene)
        setLoading(false)
      },
      (progress) => {
        if (progress.lengthComputable) {
          console.log('Loading progress:', Math.round((progress.loaded / progress.total) * 100) + '%')
        }
      },
      (err) => {
        console.error('Model load failed:', err)
        setError('模型加载失败: ' + (err instanceof Error ? err.message : String(err)))
        setLoading(false)
      }
    )
  }, [modelUrl, modelFormat, externalFiles])

  // 点击选择
  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    selectObject(modelData.id)
  }

  return (
    <group
      ref={meshRef}
      onClick={handleClick}
      visible={modelData.visible}
    >
      {/* 渲染加载的模型 */}
      {loadedModel && <primitive object={loadedModel} />}

      {/* 加载中提示 */}
      {loading && (
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial color="#ffaa00" wireframe />
        </mesh>
      )}

      {/* 加载错误提示 */}
      {error && (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#ff4444" wireframe />
        </mesh>
      )}
    </group>
  )
}

// 获取对应格式的加载器
function getLoader(format: ModelFormat) {
  switch (format) {
    case 'gltf':
    case 'glb':
      return new GLTFLoader()
    case 'obj':
      return new OBJLoader()
    case 'fbx':
      return new FBXLoader()
    default:
      throw new Error(`Unsupported format: ${format}`)
  }
}