'use client'

import { useEffect, useRef } from 'react'

type TrailPoint = {
  x: number
  y: number
  life: number
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  life: number
}

const MAX_TRAIL_POINTS = 20
const MAX_PARTICLES = 22

export default function CyanCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (coarsePointer.matches || reducedMotion.matches) {
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const trail: TrailPoint[] = []
    const particles: Particle[] = []
    let rafId: number | null = null
    let lastSpawn = 0
    let lastX = -1
    let lastY = -1

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.05
        if (trail[i].life <= 0) {
          trail.splice(i, 1)
        }
      }

      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1]
          const curr = trail[i]
          const alpha = Math.max(0, curr.life) * 0.52
          const lineWidth = Math.max(0.85, curr.life * 2.5)

          const gradient = ctx.createLinearGradient(prev.x, prev.y, curr.x, curr.y)
          gradient.addColorStop(0, `rgba(37, 99, 235, ${alpha * 0.65})`)
          gradient.addColorStop(1, `rgba(6, 182, 212, ${alpha})`)

          ctx.save()
          ctx.beginPath()
          ctx.moveTo(prev.x, prev.y)
          ctx.lineTo(curr.x, curr.y)
          ctx.strokeStyle = gradient
          ctx.lineWidth = lineWidth
          ctx.lineCap = 'round'
          ctx.shadowBlur = 8
          ctx.shadowColor = 'rgba(6, 182, 212, 0.35)'
          ctx.stroke()
          ctx.restore()
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.036

        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(6, 182, 212, ${p.life * 0.55})`
        ctx.shadowBlur = 6
        ctx.shadowColor = 'rgba(37, 99, 235, 0.28)'
        ctx.fill()
        ctx.restore()
      }

      if (trail.length > 0 || particles.length > 0) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(render)
      }
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (reducedMotion.matches) return

      const now = performance.now()
      const x = event.clientX
      const y = event.clientY

      const dx = lastX >= 0 ? x - lastX : 0
      const dy = lastY >= 0 ? y - lastY : 0
      const distance = Math.hypot(dx, dy)

      if (distance < 2) return

      lastX = x
      lastY = y

      trail.push({ x, y, life: 1 })
      if (trail.length > MAX_TRAIL_POINTS) {
        trail.shift()
      }

      if (now - lastSpawn > 24 && distance > 5) {
        lastSpawn = now
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.4 - dx * 0.014,
          vy: (Math.random() - 0.5) * 0.4 - dy * 0.014,
          radius: 1 + Math.random() * 1.4,
          life: 0.85,
        })
        if (particles.length > MAX_PARTICLES) {
          particles.shift()
        }
      }

      startLoop()
    }

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        trail.length = 0
        particles.length = 0
        ctx.clearRect(0, 0, width, height)
        if (rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    reducedMotion.addEventListener('change', handleMotionChange)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      reducedMotion.removeEventListener('change', handleMotionChange)
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40" />
}
