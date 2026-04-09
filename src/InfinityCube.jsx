import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function InfinityCube() {
  const mountRef = useRef(null)

  useEffect(() => {
    const host = mountRef.current

    if (!host) {
      return undefined
    }

    const scene = new THREE.Scene()
    scene.background = null
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cpuCores = navigator.hardwareConcurrency || 4
    const lowPowerMode = reducedMotion || cpuCores <= 4

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(6, 4, 8)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      stencil: false,
      powerPreference: 'low-power'
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPowerMode ? 0.9 : 1.1))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const outerGroup = new THREE.Group()
    scene.add(outerGroup)

    const shellGeometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(4, 4, 4))
    const shellMaterial = new THREE.LineBasicMaterial({
      color: 0xb06cff,
      transparent: true,
      opacity: 0.8
    })
    const shell = new THREE.LineSegments(shellGeometry, shellMaterial)
    outerGroup.add(shell)

    const resizeRenderer = () => {
      const width = Math.max(1, host.clientWidth)
      const height = Math.max(1, host.clientHeight)

      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    resizeRenderer()

    const resizeObserver = new ResizeObserver(() => {
      resizeRenderer()
    })
    resizeObserver.observe(host)

    let animationFrameId = 0
    const targetFps = lowPowerMode ? 20 : 30
    const frameInterval = 1000 / targetFps
    let lastFrameTime = 0
    let isVisible = true
    let isDragging = false
    let lastPointerX = 0
    let lastPointerY = 0
    let dragVelocityX = 0
    let dragVelocityY = 0
    let userRotationX = 0
    let userRotationY = 0

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        if (!entries[0]) {
          return
        }

        isVisible = entries[0].isIntersecting
      },
      { threshold: 0.08 },
    )
    visibilityObserver.observe(host)

    const handleVisibilityChange = () => {
      isVisible = !document.hidden
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    host.style.cursor = 'grab'
    host.style.touchAction = 'none'

    const handlePointerDown = (event) => {
      isDragging = true
      lastPointerX = event.clientX
      lastPointerY = event.clientY
      dragVelocityX = 0
      dragVelocityY = 0
      host.style.cursor = 'grabbing'
      if (host.setPointerCapture && event.pointerId !== undefined) {
        host.setPointerCapture(event.pointerId)
      }
    }

    const handlePointerMove = (event) => {
      if (!isDragging) {
        return
      }

      const deltaX = event.clientX - lastPointerX
      const deltaY = event.clientY - lastPointerY
      const sensitivity = 0.006

      userRotationY += deltaX * sensitivity
      userRotationX += deltaY * sensitivity
      userRotationX = Math.max(-1.25, Math.min(1.25, userRotationX))

      dragVelocityY = deltaX * sensitivity * 0.55
      dragVelocityX = deltaY * sensitivity * 0.55

      lastPointerX = event.clientX
      lastPointerY = event.clientY
    }

    const handlePointerUp = (event) => {
      isDragging = false
      host.style.cursor = 'grab'
      if (host.releasePointerCapture && event.pointerId !== undefined) {
        host.releasePointerCapture(event.pointerId)
      }
    }

    host.addEventListener('pointerdown', handlePointerDown)
    host.addEventListener('pointermove', handlePointerMove)
    host.addEventListener('pointerup', handlePointerUp)
    host.addEventListener('pointercancel', handlePointerUp)
    host.addEventListener('pointerleave', handlePointerUp)

    const animate = (now) => {
      animationFrameId = window.requestAnimationFrame(animate)

      if (!isVisible) {
        return
      }

      if (now - lastFrameTime < frameInterval) {
        return
      }

      lastFrameTime = now
      const elapsed = performance.now() * 0.001
      const speed = reducedMotion ? 0.35 : 1
      const inertialStep = reducedMotion ? 0.88 : 0.93

      if (!isDragging) {
        userRotationY += dragVelocityY
        userRotationX += dragVelocityX
        userRotationX = Math.max(-1.25, Math.min(1.25, userRotationX))
        dragVelocityX *= inertialStep
        dragVelocityY *= inertialStep
      }

      outerGroup.rotation.x = elapsed * 0.32 * speed + userRotationX
      outerGroup.rotation.y = elapsed * 0.26 * speed + userRotationY

      renderer.render(scene, camera)
    }

    animationFrameId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      host.removeEventListener('pointerdown', handlePointerDown)
      host.removeEventListener('pointermove', handlePointerMove)
      host.removeEventListener('pointerup', handlePointerUp)
      host.removeEventListener('pointercancel', handlePointerUp)
      host.removeEventListener('pointerleave', handlePointerUp)
      host.style.cursor = ''
      host.style.touchAction = ''

      shellGeometry.dispose()
      shellMaterial.dispose()

      renderer.dispose()

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div className="infinity-cube-canvas" ref={mountRef} aria-hidden="true" />
}

export default InfinityCube
