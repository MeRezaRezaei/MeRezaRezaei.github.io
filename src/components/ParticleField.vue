<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const LINK_DISTANCE = 120
let particles: Particle[] = []
let animationFrame = 0
let ctx: CanvasRenderingContext2D | null = null
let width = 0
let height = 0
const mouse = { x: -9999, y: -9999 }

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function resize(): void {
  const canvas = canvasRef.value
  if (!canvas || !ctx) return
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = rect.width
  height = rect.height
  canvas.width = Math.max(1, Math.round(width * dpr))
  canvas.height = Math.max(1, Math.round(height * dpr))
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  seedParticles()
}

function seedParticles(): void {
  const count = Math.min(90, Math.max(24, Math.floor((width * height) / 16000)))
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    radius: 1 + Math.random() * 1.8,
  }))
}

function draw(): void {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
  for (const particle of particles) {
    particle.x += particle.vx
    particle.y += particle.vy
    if (particle.x < 0 || particle.x > width) particle.vx *= -1
    if (particle.y < 0 || particle.y > height) particle.vy *= -1
  }
  ctx.strokeStyle = 'rgba(191, 219, 254, 0.16)'
  ctx.lineWidth = 1
  for (let i = 0; i < particles.length; i++) {
    const a = particles[i]
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.hypot(dx, dy)
      if (dist < LINK_DISTANCE) {
        ctx.globalAlpha = 1 - dist / LINK_DISTANCE
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
    const mouseDist = Math.hypot(a.x - mouse.x, a.y - mouse.y)
    if (mouseDist < LINK_DISTANCE * 1.4) {
      ctx.globalAlpha = Math.max(0, 1 - mouseDist / (LINK_DISTANCE * 1.4)) * 0.7
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(mouse.x, mouse.y)
      ctx.stroke()
    }
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = 'rgba(219, 234, 254, 0.85)'
  for (const particle of particles) {
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
    ctx.fill()
  }
}

function loop(): void {
  draw()
  animationFrame = requestAnimationFrame(loop)
}

function onPointerMove(event: PointerEvent): void {
  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  mouse.x = event.clientX - rect.left
  mouse.y = event.clientY - rect.top
}

function onPointerLeave(): void {
  mouse.x = -9999
  mouse.y = -9999
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || typeof canvas.getContext !== 'function') return
  ctx = canvas.getContext('2d')
  if (!ctx) return
  resize()
  if (prefersReducedMotion()) {
    draw()
    return
  }
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerleave', onPointerLeave)
  animationFrame = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerleave', onPointerLeave)
})
</script>

<template>
  <canvas ref="canvasRef" class="particle-field" aria-hidden="true" />
</template>

<style scoped>
.particle-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
