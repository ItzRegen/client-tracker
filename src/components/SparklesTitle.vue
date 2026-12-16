<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  text: { type: String, default: 'Client Tracker' },
  particleCount: { type: Number, default: 140 },
  particleColor: { type: String, default: '#ffffff' },
})

const canvas = ref(null)
let animationId = 0
let particles = []

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.2 + 0.4,
    speed: Math.random() * 0.2 + 0.05,
    phase: Math.random() * Math.PI * 2,
  }
}

onMounted(() => {
  const el = canvas.value
  const ctx = el.getContext('2d')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function resize() {
    el.width = el.clientWidth
    el.height = el.clientHeight
    particles = Array.from({ length: props.particleCount }, () =>
      createParticle(el.width, el.height),
    )
  }

  function draw(time) {
    ctx.clearRect(0, 0, el.width, el.height)
    ctx.fillStyle = props.particleColor

    for (const p of particles) {
      p.y += p.speed
      if (p.y > el.height) p.y = 0

      ctx.globalAlpha = 0.5 + 0.5 * Math.sin(time / 600 + p.phase)
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }

    if (!reduceMotion) animationId = requestAnimationFrame(draw)
  }

  resize()
  draw(0)
  window.addEventListener('resize', resize)

  onBeforeUnmount(() => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', resize)
  })
})
</script>

<template>
  <div class="flex flex-col items-center">
    <span class="relative z-10 text-3xl font-bold md:text-4xl">{{ text }}</span>

    <div class="relative h-16 w-72 sm:w-96">
      <div class="absolute left-1/2 top-0 h-[2px] w-3/4 -translate-x-1/2 bg-linear-to-r from-transparent via-indigo-500 to-transparent blur-sm" />
      <div class="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-linear-to-r from-transparent via-indigo-500 to-transparent" />
      <div class="absolute left-1/2 top-0 h-[5px] w-1/4 -translate-x-1/2 bg-linear-to-r from-transparent via-sky-500 to-transparent blur-sm" />
      <div class="absolute left-1/2 top-0 h-px w-1/4 -translate-x-1/2 bg-linear-to-r from-transparent via-sky-500 to-transparent" />

      <canvas ref="canvas" class="sparkles size-full" />
    </div>
  </div>
</template>

<style scoped>
.sparkles {
  -webkit-mask-image: radial-gradient(150px 60px at top, black 20%, transparent);
  mask-image: radial-gradient(150px 60px at top, black 20%, transparent);
}
</style>