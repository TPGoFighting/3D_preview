import * as THREE from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { downloadFile } from '@/utils'
import type { ExportConfig } from '@/types'

/**
 * 导出器类
 * 负责将场景导出为各种格式
 */
export class ModelExporter {
  private exporter: GLTFExporter

  constructor() {
    this.exporter = new GLTFExporter()
  }

  /**
   * 导出为 GLTF/GLB
   */
  async exportGLTF(
    scene: THREE.Object3D,
    config: Partial<ExportConfig> = {}
  ): Promise<Blob> {
    const {
      binary = true,
      onlyVisible = true,
    } = config

    return new Promise((resolve, reject) => {
      const options = {
        binary,
        includeCustomExtensions: false,
      }

      // 过滤不可见对象
      const exportScene = onlyVisible
        ? this.cloneVisibleObjects(scene)
        : scene

      this.exporter.parse(
        exportScene,
        (result) => {
          if (result instanceof ArrayBuffer) {
            resolve(new Blob([result], { type: 'application/octet-stream' }))
          } else {
            const json = JSON.stringify(result, null, 2)
            resolve(new Blob([json], { type: 'application/json' }))
          }
        },
        (error) => {
          reject(error)
        },
        options
      )
    })
  }

  /**
   * 导出截图
   */
  captureScreenshot(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.Camera,
    width?: number,
    height?: number
  ): string {
    // 保存原始尺寸
    const originalSize = new THREE.Vector2()
    renderer.getSize(originalSize)

    // 设置导出尺寸
    if (width && height) {
      renderer.setSize(width, height)
    }

    // 渲染
    renderer.render(scene, camera)

    // 获取 Data URL
    const dataURL = renderer.domElement.toDataURL('image/png')

    // 恢复原始尺寸
    renderer.setSize(originalSize.x, originalSize.y)

    return dataURL
  }

  /**
   * 克隆可见对象
   */
  private cloneVisibleObjects(object: THREE.Object3D): THREE.Object3D {
    const clone = object.clone()

    clone.traverse((child) => {
      if (!child.visible) {
        child.parent?.remove(child)
      }
    })

    return clone
  }
}

/**
 * 导出模型
 */
export async function exportModel(
  scene: THREE.Object3D,
  filename: string,
  config?: Partial<ExportConfig>
): Promise<void> {
  const exporter = new ModelExporter()
  const blob = await exporter.exportGLTF(scene, config)
  downloadFile(blob, filename)
}

/**
 * 导出截图
 */
export function exportScreenshot(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  filename: string = 'screenshot.png'
): void {
  const exporter = new ModelExporter()
  const dataURL = exporter.captureScreenshot(renderer, scene, camera)

  const a = document.createElement('a')
  a.href = dataURL
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}
