import { useState, useEffect, useCallback } from 'react'
import { useEditorStore } from '@/stores/useEditorStore'
import type { DeviceType } from '@/types'

// 设备检测断点
const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
}

/**
 * 设备类型检测 Hook
 * 根据窗口宽度判断设备类型，并自动同步到 store
 */
export function useDeviceDetect() {
  const setDeviceType = useEditorStore((state) => state.setDeviceType)
  const deviceType = useEditorStore((state) => state.deviceType)

  const getDeviceType = useCallback((width: number): DeviceType => {
    if (width < BREAKPOINTS.mobile) return 'mobile'
    if (width < BREAKPOINTS.tablet) return 'tablet'
    return 'desktop'
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const newDeviceType = getDeviceType(window.innerWidth)
      if (newDeviceType !== deviceType) {
        setDeviceType(newDeviceType)
      }
    }

    // 初始检测
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [deviceType, getDeviceType, setDeviceType])

  return deviceType
}

/**
 * 是否为移动设备
 */
export function useIsMobile() {
  const deviceType = useEditorStore((state) => state.deviceType)
  return deviceType === 'mobile'
}

/**
 * 是否为触摸设备
 */
export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const checkTouch = () => {
      setIsTouch(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
      )
    }

    checkTouch()
  }, [])

  return isTouch
}

/**
 * 获取窗口尺寸
 */
export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}
