import { useEffect, useRef } from 'react'
import tileFloorConfig from '../data/tileFloorConfig.js'

const frac = (value) => value - Math.floor(value)
export default function HeroTileFloor({ sectionRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const section = sectionRef?.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!section || !canvas || !ctx || !tileFloorConfig.enabled) return undefined

    const config = tileFloorConfig
    const { cell, half, camera, hover } = config
    const { D, F, CH, HY, tilt } = camera
    const palette = config.palettes[config.palette]
    const count = (half * 2) ** 2
    const heights = new Float32Array(count)
    const hoverHeights = new Float32Array(count)
    const randoms = new Float32Array(count)
    const idleHeights = new Float32Array(count)
    const colorIndexes = new Uint8Array(count)
    const rotatedCells = new Array(count)
    const sortedCells = []
    const cos = Math.cos(tilt)
    const sin = Math.sin(tilt)
    const dpr = () => Math.min(window.devicePixelRatio || 1, 2)
    const coarseQuery = window.matchMedia('(pointer: coarse)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const staticMode = () => coarseQuery.matches || motionQuery.matches
    let width = 0
    let height = 0
    let visible = true
    let frame = 0
    let previousPointer = null
    let isDisposed = false

    for (let cj = 0; cj < half * 2; cj += 1) {
      for (let ci = 0; ci < half * 2; ci += 1) {
        const idx = cj * half * 2 + ci
        const rnd = frac(Math.sin(idx * 12.9898) * 43758.5453)
        const colorIndex = Math.floor(frac(Math.sin(idx * 3.7) * 999) * 5.99) % palette.tiles.length
        const idle = frac(Math.sin(idx * 78.233) * 12345.678) > (1 - config.idleTileChance) ? config.idleTileHeight : 0
        const wx = (ci - half + 0.5) * cell
        const wy = (cj - half + 0.5) * cell
        const xr = wx * cos - wy * sin
        const yr = wx * sin + wy * cos
        randoms[idx] = rnd
        colorIndexes[idx] = colorIndex
        idleHeights[idx] = idle
        rotatedCells[idx] = { idx, ci, cj, wx, wy, xr, yr }
        sortedCells.push(rotatedCells[idx])
      }
    }
    sortedCells.sort((a, b) => b.yr - a.yr)

    const project = (xr, yr, z) => {
      const distance = yr + D
      if (distance < 150) return null
      return { x: width / 2 + xr * F / distance, y: HY + (CH - z) * F / distance }
    }
    const rotate = (x, y) => ({ x: x * cos - y * sin, y: x * sin + y * cos })
    const colorString = (rgb, shade = 1) => `rgb(${rgb.map((channel) => Math.round(channel * shade)).join(' ')})`

    const drawGrid = () => {
      ctx.beginPath()
      const worldMin = -half * cell
      const worldMax = half * cell
      const addClippedLine = (ax, ay, bx, by) => {
        const a = rotate(ax, ay)
        const b = rotate(bx, by)
        let aD = a.y + D
        let bD = b.y + D
        if (aD < 150 && bD < 150) return
        let start = a
        let end = b
        if (aD < 150 || bD < 150) {
          const t = (150 - aD) / (bD - aD)
          const intersection = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
          if (aD < 150) start = intersection
          else end = intersection
        }
        const p1 = project(start.x, start.y, 0)
        const p2 = project(end.x, end.y, 0)
        if (!p1 || !p2) return
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
      }
      for (let i = 0; i <= half * 2; i += 1) {
        const pos = worldMin + i * cell
        addClippedLine(pos, worldMin, pos, worldMax)
        addClippedLine(worldMin, pos, worldMax, pos)
      }
      ctx.strokeStyle = palette.line
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const drawTile = (tile, tileHeight) => {
      const { wx, wy } = tile
      const size = cell / 2 - 1.5
      const localCorners = [[-size, -size], [size, -size], [size, size], [-size, size]]
      const worldCorners = localCorners.map(([x, y]) => rotate(wx + x, wy + y))
      const base = palette.tiles[colorIndexes[tile.idx]]
      const normals = [[0, -1], [1, 0], [0, 1], [-1, 0]]
      const shades = [0.62, 0.8, 0.7, 0.9]

      normals.forEach(([nx, ny], faceIndex) => {
        const normal = rotate(nx, ny)
        const edgeA = worldCorners[faceIndex]
        const edgeB = worldCorners[(faceIndex + 1) % 4]
        const faceCentre = { x: (edgeA.x + edgeB.x) / 2, y: (edgeA.y + edgeB.y) / 2 }
        if (normal.x * (0 - faceCentre.x) + normal.y * (-D - faceCentre.y) <= 0) return
        const bottomA = project(edgeA.x, edgeA.y, 0)
        const bottomB = project(edgeB.x, edgeB.y, 0)
        const topB = project(edgeB.x, edgeB.y, tileHeight)
        const topA = project(edgeA.x, edgeA.y, tileHeight)
        if (!bottomA || !bottomB || !topA || !topB) return
        ctx.beginPath()
        ctx.moveTo(bottomA.x, bottomA.y)
        ctx.lineTo(bottomB.x, bottomB.y)
        ctx.lineTo(topB.x, topB.y)
        ctx.lineTo(topA.x, topA.y)
        ctx.closePath()
        ctx.fillStyle = colorString(base, shades[faceIndex])
        ctx.fill()
      })

      const top = worldCorners.map(({ x, y }) => project(x, y, tileHeight))
      if (top.some((point) => !point)) return
      ctx.beginPath()
      ctx.moveTo(top[0].x, top[0].y)
      top.slice(1).forEach((point) => ctx.lineTo(point.x, point.y))
      ctx.closePath()
      ctx.fillStyle = colorString(base)
      ctx.fill()
    }

    const draw = () => {
      if (!width || !height || isDisposed) return
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = palette.background
      ctx.fillRect(0, 0, width, height)
      drawGrid()
      sortedCells.forEach((tile) => {
        if (heights[tile.idx] > 0.4) {
          const depth = tile.yr + D
          const cappedHeight = Math.min(heights[tile.idx], 80 * depth / F)
          drawTile(tile, cappedHeight)
        }
      })
    }

    const hasMotion = () => sortedCells.some(({ idx }) => {
      const target = Math.max(hoverHeights[idx], idleHeights[idx])
      return Math.abs(target - heights[idx]) > 0.15 || hoverHeights[idx] > 0.3
    })
    const stopLoop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
    const tick = () => {
      frame = 0
      if (!visible || staticMode() || isDisposed) return
      for (let idx = 0; idx < count; idx += 1) {
        hoverHeights[idx] *= hover.decay
        if (hoverHeights[idx] < 0.3) hoverHeights[idx] = 0
        const target = Math.max(hoverHeights[idx], idleHeights[idx])
        heights[idx] += (target - heights[idx]) * (target > heights[idx] ? hover.riseLerp : hover.fallLerp)
      }
      draw()
      if (hasMotion()) frame = requestAnimationFrame(tick)
    }
    const startLoop = () => {
      if (!visible || staticMode() || frame || isDisposed) return
      frame = requestAnimationFrame(tick)
    }
    const raiseAt = (point) => {
      if (point.y <= HY) return
      const distance = CH * F / (point.y - HY)
      const xr = (point.x - width / 2) * distance / F
      const yr = distance - D
      const wx = xr * cos + yr * sin
      const wy = -xr * sin + yr * cos
      const gx = wx / cell + half - 0.5
      const gy = wy / cell + half - 0.5
      const minX = Math.max(0, Math.floor(gx - hover.radius - 1))
      const maxX = Math.min(half * 2 - 1, Math.ceil(gx + hover.radius + 1))
      const minY = Math.max(0, Math.floor(gy - hover.radius - 1))
      const maxY = Math.min(half * 2 - 1, Math.ceil(gy + hover.radius + 1))
      for (let cj = minY; cj <= maxY; cj += 1) {
        for (let ci = minX; ci <= maxX; ci += 1) {
          const dx = ci - gx
          const dy = cj - gy
          const dist = Math.hypot(dx, dy)
          if (dist >= hover.radius) continue
          const idx = cj * half * 2 + ci
          const value = hover.maxHeight * (0.3 + 0.7 * randoms[idx]) * (1 - dist / hover.radius) ** 1.1
          hoverHeights[idx] = Math.max(hoverHeights[idx], value)
        }
      }
    }
    const onPointerMove = (event) => {
      if (staticMode()) return
      const bounds = section.getBoundingClientRect()
      const current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      if (previousPointer) {
        const dx = current.x - previousPointer.x
        const dy = current.y - previousPointer.y
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 14))
        for (let step = 1; step <= steps; step += 1) {
          const t = step / steps
          raiseAt({ x: previousPointer.x + dx * t, y: previousPointer.y + dy * t })
        }
      } else raiseAt(current)
      previousPointer = current
      startLoop()
    }
    const onPointerLeave = () => { previousPointer = null }

    const drawStatic = () => {
      heights.fill(0)
      hoverHeights.fill(0)
      const chosen = new Set()
      let seed = 173
      while (chosen.size < 12 && chosen.size < count) {
        seed = (seed * 48271) % 2147483647
        chosen.add(seed % count)
      }
      chosen.forEach((idx) => { heights[idx] = Math.max(config.idleTileHeight, 30 + randoms[idx] * 25) })
      idleHeights.forEach((value, idx) => { heights[idx] = Math.max(heights[idx], value) })
      draw()
    }
    const resize = () => {
      const bounds = section.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const ratio = dpr()
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (staticMode()) drawStatic()
      else {
        draw()
        startLoop()
      }
    }
    const onModeChange = () => {
      stopLoop()
      previousPointer = null
      if (staticMode()) drawStatic()
      else { draw(); startLoop() }
    }
    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) stopLoop()
      else if (staticMode()) drawStatic()
      else startLoop()
    })
    resizeObserver.observe(section)
    intersectionObserver.observe(section)
    section.addEventListener('pointermove', onPointerMove, { passive: true })
    section.addEventListener('pointerleave', onPointerLeave, { passive: true })
    coarseQuery.addEventListener('change', onModeChange)
    motionQuery.addEventListener('change', onModeChange)
    resize()

    return () => {
      isDisposed = true
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      section.removeEventListener('pointermove', onPointerMove)
      section.removeEventListener('pointerleave', onPointerLeave)
      coarseQuery.removeEventListener('change', onModeChange)
      motionQuery.removeEventListener('change', onModeChange)
    }
  }, [sectionRef])

  if (!tileFloorConfig.enabled) return null
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full tile-floor-canvas" />
}
