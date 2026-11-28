import * as React from "react"

export type SmokeVariant = "hero" | "card" | "panel" | "cta"

type PlumeSpec = {
  xFrac: number
  widthFrac: number
  heightFrac: number
  speed: number
  phase: number
  freq: number
  sway: number
  color: string
  alpha: number
  layers: number
}

function getPlumes(variant: SmokeVariant, theme: "dark" | "light"): PlumeSpec[] {
  const isLight = theme === "light"
  const cDeep = isLight ? "#171719" : "#2c080d"
  const cRed = "#9d1c2d"
  const cRedSoft = isLight ? "#7a1422" : "#b8293b"
  const cWisp = isLight ? "#36363a" : "#e5e5ce"

  if (variant === "card") {
    return [
      { xFrac: 0.72, widthFrac: 0.34, heightFrac: 0.72, speed: 0.22, phase: 0.4, freq: 2.1, sway: 22, color: cDeep, alpha: 0.45, layers: 3 },
      { xFrac: 0.82, widthFrac: 0.26, heightFrac: 0.84, speed: 0.28, phase: 1.9, freq: 2.6, sway: 18, color: cRed, alpha: 0.52, layers: 3 },
      { xFrac: 0.64, widthFrac: 0.18, heightFrac: 0.66, speed: 0.34, phase: 3.1, freq: 3.1, sway: 14, color: cWisp, alpha: 0.28, layers: 2 },
    ]
  }

  if (variant === "panel") {
    return [
      { xFrac: 0.28, widthFrac: 0.38, heightFrac: 0.58, speed: 0.2, phase: 0.7, freq: 2.0, sway: 18, color: cRed, alpha: 0.36, layers: 3 },
      { xFrac: 0.55, widthFrac: 0.42, heightFrac: 0.64, speed: 0.25, phase: 2.2, freq: 2.4, sway: 20, color: cDeep, alpha: 0.34, layers: 3 },
      { xFrac: 0.76, widthFrac: 0.32, heightFrac: 0.52, speed: 0.3, phase: 4.0, freq: 2.8, sway: 15, color: cWisp, alpha: 0.24, layers: 2 },
    ]
  }

  const scaleH = variant === "cta" ? 0.62 : 0.66
  return [
    { xFrac: 0.12, widthFrac: 0.28, heightFrac: scaleH * 0.9, speed: 0.18, phase: 0.2, freq: 2.0, sway: 28, color: cDeep, alpha: isLight ? 0.24 : 0.65, layers: 3 },
    { xFrac: 0.32, widthFrac: 0.32, heightFrac: scaleH * 1.05, speed: 0.22, phase: 1.5, freq: 2.3, sway: 32, color: cRed, alpha: 0.52, layers: 3 },
    { xFrac: 0.52, widthFrac: 0.36, heightFrac: scaleH * 0.88, speed: 0.16, phase: 2.8, freq: 1.8, sway: 24, color: cRedSoft, alpha: 0.38, layers: 3 },
    { xFrac: 0.74, widthFrac: 0.3, heightFrac: scaleH * 1.02, speed: 0.24, phase: 4.1, freq: 2.5, sway: 30, color: cRed, alpha: 0.48, layers: 3 },
    { xFrac: 0.9, widthFrac: 0.26, heightFrac: scaleH * 0.85, speed: 0.2, phase: 5.2, freq: 2.1, sway: 26, color: cDeep, alpha: isLight ? 0.28 : 0.6, layers: 3 },
    { xFrac: 0.22, widthFrac: 0.16, heightFrac: scaleH * 0.96, speed: 0.29, phase: 0.9, freq: 3.1, sway: 22, color: cWisp, alpha: isLight ? 0.22 : 0.26, layers: 2 },
    { xFrac: 0.63, widthFrac: 0.18, heightFrac: scaleH * 0.92, speed: 0.27, phase: 3.4, freq: 2.9, sway: 24, color: cWisp, alpha: isLight ? 0.2 : 0.24, layers: 2 },
    { xFrac: 0.43, widthFrac: 0.14, heightFrac: scaleH * 0.78, speed: 0.33, phase: 2.1, freq: 3.4, sway: 18, color: cWisp, alpha: isLight ? 0.18 : 0.2, layers: 2 },
  ]
}

function drawPlumeRibbon(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  p: PlumeSpec,
  t: number,
  subIdx: number,
  bgHex: string
) {
  const steps = 36
  const maxRise = h * p.heightFrac
  const baseW = w * p.widthFrac * (1 - subIdx * 0.22)
  const cxBase = w * p.xFrac + (subIdx - 1) * (baseW * 0.18)
  const localPhase = p.phase + subIdx * 1.35
  const localSpeed = p.speed * (1 + subIdx * 0.14)

  const leftPts: [number, number][] = []
  const rightPts: [number, number][] = []

  for (let i = 0; i <= steps; i++) {
    const u = i / steps // 0 at bottom, 1 at top
    const y = h + 10 - u * maxRise
    const drift =
      Math.sin(u * p.freq * Math.PI - t * localSpeed + localPhase) * p.sway * (0.35 + u * 0.95) +
      Math.cos(u * (p.freq * 1.6) * Math.PI - t * localSpeed * 0.7 + localPhase * 1.7) * (p.sway * 0.35) * u

    // Pinch and flare organically as vapor rises
    const envelope = Math.sin(Math.min(1, u * 1.05) * Math.PI * 0.85 + 0.15)
    const taper = (1 - u * 0.68) * (0.65 + 0.35 * envelope)
    const halfW = Math.max(2, (baseW * 0.5) * taper)

    const cx = cxBase + drift
    leftPts.push([cx - halfW, y])
    rightPts.push([cx + halfW, y])
  }

  const grad = ctx.createLinearGradient(0, h, 0, h - maxRise)
  grad.addColorStop(0, p.color)
  grad.addColorStop(0.62, p.color)
  grad.addColorStop(1, bgHex)

  ctx.save()
  ctx.globalAlpha = p.alpha * (1 - subIdx * 0.18)
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.moveTo(leftPts[0][0], leftPts[0][1])
  for (let i = 1; i < leftPts.length; i++) {
    const prev = leftPts[i - 1]
    const curr = leftPts[i]
    ctx.quadraticCurveTo(prev[0], prev[1], (prev[0] + curr[0]) * 0.5, (prev[1] + curr[1]) * 0.5)
  }
  const topL = leftPts[leftPts.length - 1]
  const topR = rightPts[rightPts.length - 1]
  ctx.lineTo((topL[0] + topR[0]) * 0.5, topL[1] - 6)
  for (let i = rightPts.length - 1; i >= 1; i--) {
    const prev = rightPts[i]
    const curr = rightPts[i - 1]
    ctx.quadraticCurveTo(prev[0], prev[1], (prev[0] + curr[0]) * 0.5, (prev[1] + curr[1]) * 0.5)
  }
  ctx.lineTo(rightPts[0][0], rightPts[0][1])
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function SmokeCanvas({
  variant,
  theme = "dark",
  className = "",
}: {
  variant: SmokeVariant
  theme?: "dark" | "light"
  className?: string
}) {
  const ref = React.useRef<HTMLCanvasElement | null>(null)
  const [drawn, setDrawn] = React.useState(false)

  React.useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    const plumes = getPlumes(variant, theme)
    const bgHex =
      variant === "panel"
        ? theme === "light"
          ? "#dadac2"
          : "#1e1e21"
        : theme === "light"
          ? "#e5e5ce"
          : "#171719"

    let w = 0
    let h = 0
    let raf = 0

    const resize = () => {
      const cw = cv.clientWidth
      const ch = cv.clientHeight
      if (!cw || !ch) return
      w = cw
      h = ch
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(cw * dpr)
      cv.height = Math.round(ch * dpr)
      const ctx = cv.getContext("2d")
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const renderFrame = (timeSec: number) => {
      if (!w || !h) return
      const ctx = cv.getContext("2d")
      if (!ctx) return
      ctx.clearRect(0, 0, w, h)

      // Subtle grounded band along the very bottom edge
      const baseGrad = ctx.createLinearGradient(0, h - h * 0.22, 0, h)
      baseGrad.addColorStop(0, "rgba(157, 28, 45, 0)")
      baseGrad.addColorStop(1, theme === "light" ? "rgba(157, 28, 45, 0.22)" : "rgba(157, 28, 45, 0.32)")
      ctx.fillStyle = baseGrad
      ctx.fillRect(0, h - h * 0.22, w, h * 0.22)

      for (const p of plumes) {
        for (let s = 0; s < p.layers; s++) {
          drawPlumeRibbon(ctx, w, h, p, timeSec, s, bgHex)
        }
      }
      setDrawn(true)
    }

    resize()
    renderFrame(0)

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            resize()
            if (reduced) renderFrame(0)
          })
        : null
    ro?.observe(cv)

    if (!reduced) {
      const start = performance.now()
      const loop = (now: number) => {
        renderFrame((now - start) / 1000)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    return () => {
      ro?.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [variant, theme])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={"cm-canvas " + className}
      data-drawn={drawn ? "true" : "false"}
    />
  )
}

export function CamphorPlume({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light"
  className?: string
}) {
  const id = "cp" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const wisp = theme === "light" ? "#171719" : "#e5e5ce"
  return (
    <svg viewBox="0 0 220 360" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id + "a"} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9d1c2d" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#9d1c2d" stopOpacity="0.35" />
          <stop offset="1" stopColor="#9d1c2d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + "b"} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={wisp} stopOpacity="0.55" />
          <stop offset="0.7" stopColor={wisp} stopOpacity="0.18" />
          <stop offset="1" stopColor={wisp} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M115 360C110 295 82 260 98 205C114 150 144 125 126 70C118 44 104 26 112 8C128 32 146 58 140 94C132 142 98 168 112 222C124 270 142 305 135 360Z"
        fill={"url(#" + id + "a)"}
      />
      <path
        d="M84 360C80 306 108 268 92 218C78 174 62 142 78 96C88 68 102 52 96 30C78 58 62 88 68 124C74 166 102 192 86 244C74 282 64 316 68 360Z"
        fill={"url(#" + id + "b)"}
      />
    </svg>
  )
}
