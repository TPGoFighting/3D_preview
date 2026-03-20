import { useLights } from '@/stores/useEditorStore'
import type { LightConfig } from '@/types'

// 单个灯光组件
function Light({ config }: { config: LightConfig }) {
  switch (config.type) {
    case 'ambient':
      return (
        <ambientLight
          color={config.color}
          intensity={config.intensity}
        />
      )

    case 'directional':
      return (
        <directionalLight
          color={config.color}
          intensity={config.intensity}
          position={config.position ?? [0, 5, 0]}
          castShadow={config.castShadow}
          shadow-mapSize={[config.shadowMapSize ?? 1024, config.shadowMapSize ?? 1024]}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
      )

    case 'point':
      return (
        <pointLight
          color={config.color}
          intensity={config.intensity}
          position={config.position ?? [0, 5, 0]}
          distance={config.distance ?? 10}
          decay={config.decay ?? 2}
          castShadow={config.castShadow}
        />
      )

    case 'spot':
      return (
        <spotLight
          color={config.color}
          intensity={config.intensity}
          position={config.position ?? [0, 5, 5]}
          angle={config.angle ?? Math.PI / 6}
          penumbra={config.penumbra ?? 0.1}
          distance={config.distance ?? 20}
          decay={config.decay ?? 2}
          castShadow={config.castShadow}
          shadow-mapSize={[config.shadowMapSize ?? 1024, config.shadowMapSize ?? 1024]}
        />
      )

    case 'hemisphere':
      return (
        <hemisphereLight
          color={config.color}
          groundColor={config.groundColor ?? '#444444'}
          intensity={config.intensity}
        />
      )

    default:
      return null
  }
}

// 灯光集合组件
export function Lights() {
  const lights = useLights()

  return (
    <>
      {lights.map((light) => (
        <Light key={light.id} config={light} />
      ))}
    </>
  )
}