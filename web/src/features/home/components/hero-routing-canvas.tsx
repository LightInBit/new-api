/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useEffect, useRef } from 'react'

import { useTheme } from '@/context/theme-provider'
import { cn } from '@/lib/utils'

interface HeroRoutingCanvasProps {
  activeLane: number
  className?: string
}

const LANE_TARGETS = [
  { yRatio: 0.16, colorVar: '--primary' },
  { yRatio: 0.39, colorVar: '--info' },
  { yRatio: 0.63, colorVar: '--brand-gold' },
  { yRatio: 0.84, colorVar: '--success' },
] as const

const FALLBACK_COLORS = ['#3b82f6', '#06b6d4', '#eab308', '#10b981'] as const

function cubicPoint(
  t: number,
  x0: number,
  y0: number,
  cx1: number,
  cy1: number,
  cx2: number,
  cy2: number,
  x1: number,
  y1: number
): { x: number; y: number } {
  const mt = 1 - t
  const mt2 = mt * mt
  const t2 = t * t
  return {
    x: mt2 * mt * x0 + 3 * mt2 * t * cx1 + 3 * mt * t2 * cx2 + t2 * t * x1,
    y: mt2 * mt * y0 + 3 * mt2 * t * cy1 + 3 * mt * t2 * cy2 + t2 * t * y1,
  }
}

export function HeroRoutingCanvas(props: HeroRoutingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeLaneRef = useRef(props.activeLane)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    activeLaneRef.current = props.activeLane
  }, [props.activeLane])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let rafId = 0

    const resolveLaneColors = (): string[] => {
      const styles = getComputedStyle(document.documentElement)
      return LANE_TARGETS.map((lane, index) => {
        const value = styles.getPropertyValue(lane.colorVar).trim()
        return value || FALLBACK_COLORS[index]
      })
    }

    let laneColors = resolveLaneColors()

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (width === 0 || height === 0) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      laneColors = resolveLaneColors()
    }

    const draw = (time: number) => {
      if (width === 0 || height === 0) return
      ctx.clearRect(0, 0, width, height)

      const isDark = resolvedTheme === 'dark'
      const startX = width * 0.44
      const hubX = width * 0.67
      const hubY = height * 0.47
      const endX = width * 0.96

      // Incoming trunk line into gateway hub
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(startX, hubY)
      ctx.lineTo(hubX, hubY)
      ctx.strokeStyle = isDark
        ? 'rgba(148, 163, 184, 0.22)'
        : 'rgba(100, 116, 139, 0.2)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.restore()

      const activeLane = activeLaneRef.current

      LANE_TARGETS.forEach((lane, index) => {
        const targetY = height * lane.yRatio
        const cx1 = hubX + (endX - hubX) * 0.42
        const cy1 = hubY
        const cx2 = hubX + (endX - hubX) * 0.58
        const cy2 = targetY
        const isActive = index === activeLane
        const color = laneColors[index] ?? FALLBACK_COLORS[index]

        ctx.save()
        ctx.beginPath()
        ctx.moveTo(hubX, hubY)
        ctx.bezierCurveTo(cx1, cy1, cx2, cy2, endX, targetY)
        let strokeAlpha = 0.18
        if (isActive) {
          strokeAlpha = isDark ? 0.65 : 0.55
        } else if (isDark) {
          strokeAlpha = 0.22
        }
        ctx.strokeStyle = color
        ctx.globalAlpha = strokeAlpha
        ctx.lineWidth = isActive ? 2 : 1.25
        ctx.stroke()

        if (!reducedMotion) {
          const speed = isActive ? 0.00042 : 0.00024
          const phase = (time * speed + index * 0.27) % 1
          const pos = cubicPoint(
            phase,
            hubX,
            hubY,
            cx1,
            cy1,
            cx2,
            cy2,
            endX,
            targetY
          )
          ctx.beginPath()
          ctx.arc(pos.x, pos.y, isActive ? 3.5 : 2.2, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.globalAlpha = isActive ? 0.95 : 0.55
          ctx.fill()
        }
        ctx.restore()
      })
    }

    resize()

    let observer: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        resize()
        if (reducedMotion) {
          draw(0)
        }
      })
      observer.observe(canvas)
    }

    if (reducedMotion) {
      draw(0)
    } else {
      const tick = (time: number) => {
        draw(time)
        rafId = window.requestAnimationFrame(tick)
      }
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
      observer?.disconnect()
    }
  }, [resolvedTheme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className={cn('h-full w-full', props.className)}
    />
  )
}
