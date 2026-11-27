import * as React from "react"

export type MeadowMound = [number, number, number]

export type MeadowLayer = {
  base: number
  mounds: MeadowMound[]
  size: [number, number]
  density: number
  band: number
  haze: number
  straws: number
  wobble: number
  petals?: boolean
}

type MeadowColors = {
  flowers: string[]
  sky: string
  straw: string[]
}

type MeadowFloret = {
  t: 0
  x: number
  y: number
  r: number
  c: string
  h: string
  k: string
  p: boolean
  a: number
}

type MeadowStraw = {
  t: 1
  x: number
  y: number
  x2: number
  y2: number
  cx: number
  cy: number
  w: number
  c: string
  head: boolean
}

type MeadowItem = MeadowFloret | MeadowStraw

type MeadowPaint = {
  W: number
  H: number
  ridge: number[][]
  top: number
  fill: string[]
  items: MeadowItem[]
}

export const CAMPHOR_MEADOW: MeadowColors = {
  flowers: ["#2c080d", "#5e111b", "#9d1c2d", "#c63d4a", "#d6cfaf", "#e5e5ce"],
  sky: "#171719",
  straw: ["#e5e5ce", "#7c7b6a"],
}

export const CAMPHOR_MEADOW_LIGHT: MeadowColors = {
  flowers: ["#171719", "#4a0b13", "#9d1c2d", "#b83645", "#c8bea0", "#e5e5ce"],
  sky: "#e5e5ce",
  straw: ["#171719", "#6e6d5d"],
}

export const CAMPHOR_PANEL_MEADOW: MeadowColors = {
  flowers: ["#2c080d", "#5e111b", "#9d1c2d", "#c63d4a", "#d6cfaf", "#e5e5ce"],
  sky: "#1e1e21",
  straw: ["#e5e5ce", "#7c7b6a"],
}

export const CAMPHOR_PANEL_MEADOW_LIGHT: MeadowColors = {
  flowers: ["#171719", "#4a0b13", "#9d1c2d", "#b83645", "#c8bea0", "#e5e5ce"],
  sky: "#dadac2",
  straw: ["#171719", "#6e6d5d"],
}

export const HERO_LAYERS: MeadowLayer[] = [
  {
    base: 0.68,
    mounds: [
      [0.06, 0.16, 0.1],
      [0.3, 0.18, 0.065],
      [0.55, 0.2, 0.05],
      [0.78, 0.17, 0.09],
      [0.98, 0.14, 0.13],
    ],
    size: [1.3, 2.5],
    density: 1.15,
    band: 70,
    haze: 0.44,
    straws: 14,
    wobble: 0.012,
  },
  {
    base: 0.79,
    mounds: [
      [0.0, 0.2, 0.17],
      [0.2, 0.16, 0.13],
      [0.44, 0.15, 0.08],
      [0.64, 0.17, 0.12],
      [0.92, 0.2, 0.17],
    ],
    size: [1.9, 3.5],
    density: 1.2,
    band: 130,
    haze: 0.18,
    straws: 30,
    wobble: 0.016,
  },
  {
    base: 0.93,
    mounds: [
      [0.1, 0.15, 0.1],
      [0.31, 0.15, 0.24],
      [0.52, 0.12, 0.08],
      [0.7, 0.13, 0.13],
      [0.87, 0.15, 0.28],
    ],
    size: [2.2, 4.6],
    density: 1.35,
    band: 999,
    haze: 0,
    straws: 40,
    wobble: 0.02,
    petals: true,
  },
]

export const CTA_LAYERS: MeadowLayer[] = [
  {
    base: 0.72,
    mounds: [
      [0.12, 0.2, 0.08],
      [0.45, 0.2, 0.05],
      [0.8, 0.22, 0.1],
    ],
    size: [1.3, 2.5],
    density: 1.1,
    band: 70,
    haze: 0.42,
    straws: 10,
    wobble: 0.012,
  },
  {
    base: 0.84,
    mounds: [
      [0.05, 0.18, 0.14],
      [0.3, 0.18, 0.09],
      [0.6, 0.15, 0.08],
      [0.9, 0.2, 0.15],
    ],
    size: [1.9, 3.5],
    density: 1.2,
    band: 130,
    haze: 0.16,
    straws: 24,
    wobble: 0.016,
  },
  {
    base: 0.96,
    mounds: [
      [0.16, 0.16, 0.14],
      [0.42, 0.14, 0.07],
      [0.74, 0.14, 0.2],
      [0.98, 0.14, 0.12],
    ],
    size: [2.6, 5.2],
    density: 1.25,
    band: 999,
    haze: 0,
    straws: 30,
    wobble: 0.02,
    petals: true,
  },
]

export const CARD_LAYER: MeadowLayer = {
  base: 1.06,
  mounds: [
    [0.7, 0.2, 0.78],
    [0.94, 0.16, 0.66],
    [0.5, 0.1, 0.36],
  ],
  size: [2.2, 4.4],
  density: 1.25,
  band: 999,
  haze: 0,
  straws: 16,
  wobble: 0.03,
  petals: true,
}

export const ART_LAYER: MeadowLayer = {
  base: 0.62,
  mounds: [
    [0.08, 0.2, 0.36],
    [0.36, 0.2, 0.12],
    [0.66, 0.2, 0.2],
    [0.95, 0.2, 0.42],
  ],
  size: [2.2, 4.2],
  density: 1.25,
  band: 999,
  haze: 0,
  straws: 22,
  wobble: 0.03,
  petals: true,
}

function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v))
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hexToRgb(hex: string): number[] {
  let h = hex.trim().replace(/^#/, "")
  if (h.length === 3) h = h.split("").map((c) => c + c).join("")
  const n = parseInt(h, 16)
  if (h.length !== 6 || Number.isNaN(n)) return [0, 0, 0]
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function rgbToHex(rgb: number[]): string {
  return "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("")
}

function mix(a: string, b: string, t: number): string {
  const x = hexToRgb(a)
  const y = hexToRgb(b)
  const k = clamp(t, 0, 1)
  return rgbToHex([
    x[0] + (y[0] - x[0]) * k,
    x[1] + (y[1] - x[1]) * k,
    x[2] + (y[2] - x[2]) * k,
  ])
}

function ramp(stops: string[], t: number): string {
  if (!stops.length) return "#171719"
  if (stops.length === 1) return stops[0]
  const f = clamp(t, 0, 1) * (stops.length - 1)
  const i = Math.min(stops.length - 2, Math.floor(f))
  return mix(stops[i], stops[i + 1], f - i)
}

function ridgeAt(x: number, W: number, H: number, L: MeadowLayer, phase: number, s: number): number {
  const base = L.base * H
  let top = base
  for (const m of L.mounds) {
    const u = (x - m[0] * W) / Math.max(1, m[1] * W)
    if (u <= -1 || u >= 1) continue
    top = Math.min(top, base - m[2] * H * Math.pow(1 - u * u, 0.7))
  }
  const q = x / s
  const n =
    Math.sin(q * 0.031 + phase) * 0.5 +
    Math.sin(q * 0.077 + phase * 2.3) * 0.3 +
    Math.sin(q * 0.19 + phase * 4.1) * 0.2
  return top + n * L.wobble * H
}

function buildMeadow(
  L: MeadowLayer,
  W: number,
  H: number,
  seed: number,
  colors: MeadowColors
): MeadowPaint {
  const rnd = mulberry32(seed)
  const s = clamp(W / 1200, 0.6, 1.4)
  const phase = rnd() * 100
  const ridge = (x: number) => ridgeAt(x, W, H, L, phase, s)
  const haze = (c: string, d: number) =>
    L.haze > 0 ? mix(c, colors.sky, L.haze * (1 - d * 0.35)) : c

  const LEVELS = 48
  const shades: string[] = []
  const lights: string[] = []
  const darks: string[] = []
  for (let i = 0; i < LEVELS; i++) {
    const c = ramp(colors.flowers, i / (LEVELS - 1))
    shades.push(c)
    lights.push(mix(c, "#e5e5ce", 0.28))
    darks.push(mix(c, colors.flowers[0], 0.35))
  }

  const ridgePts: number[][] = []
  let top = H
  for (let x = -12; x <= W + 12; x += 6) {
    const y = ridge(x)
    ridgePts.push([x, y])
    top = Math.min(top, y)
  }

  const r0 = L.size[0] * s
  const r1 = L.size[1] * s
  const rm = (r0 + r1) / 2
  const band = L.band * s
  let area = 0
  for (const p of ridgePts) area += Math.max(0, Math.min(band, H - p[1]) + r1 * 1.4) * 6
  const n = Math.min(42000, Math.round((L.density * area) / (Math.PI * rm * rm)))
  const items: MeadowItem[] = []
  const grow = L.petals ? 1.5 : 1
  const cr0 = 24 * s * grow
  const cr1 = 62 * s * grow
  const clumps: number[][] = []
  const kc = Math.min(900, Math.round((area / (Math.PI * Math.pow((cr0 + cr1) / 2, 2))) * 2.4))

  for (let i = 0; i < kc; i++) {
    const x = rnd() * (W + 60) - 30
    const rg = ridge(x)
    clumps.push([
      x,
      rg + rnd() * (Math.max(0, Math.min(band, H - rg)) + 10 * s),
      cr0 + (cr1 - cr0) * rnd(),
    ])
  }

  let guard = n * 8
  let count = 0
  while (count < n && guard-- > 0) {
    const x = rnd() * (W + 24) - 12
    const rg = ridge(x)
    const depth = Math.max(0, Math.min(band, H - rg))
    const y = rg - r1 * 1.4 + rnd() * (depth + r1 * 1.4)
    const d = clamp((y - rg) / Math.max(40 * s, Math.min(H - rg, band) * 0.95), 0, 1)
    const r = (r0 + (r1 - r0) * Math.pow(rnd(), 1.7)) * (1 + d * (L.petals ? 0.45 : 0.2))
    if (y < rg - r * (0.3 + rnd() * 0.9)) continue
    const slope = (ridge(x - 8 * s) - ridge(x + 8 * s)) / (16 * s)
    let dome = 0
    let lit = 0
    for (const c of clumps) {
      const dx = x - c[0]
      const dy = y - c[1]
      if (dx > c[2] || dx < -c[2] || dy > c[2] || dy < -c[2]) continue
      const q = (dx * dx + dy * dy) / (c[2] * c[2])
      if (q >= 1) continue
      const hh = Math.sqrt(1 - q)
      if (hh > dome) {
        dome = hh
        lit = clamp((-0.55 * dx - 0.83 * dy) / c[2], -1, 1)
      }
    }
    const lum = dome * (0.45 + (lit * 0.5 + 0.5) * 0.55)
    const glow = Math.exp(-Math.max(0, y - rg) / (22 * s))
    let b =
      0.22 +
      lum * 0.72 +
      glow * 0.2 -
      d * 0.16 +
      clamp(slope, -1, 1) * 0.12 +
      (rnd() - 0.5) * 0.2
    if (lum > 0.55 && rnd() < 0.035) b += 0.22
    const idx = Math.round(clamp(b, 0, 1) * (LEVELS - 1))
    items.push({
      t: 0,
      x,
      y,
      r,
      c: haze(shades[idx], d),
      h: haze(lights[idx], d),
      k: haze(darks[idx], d),
      p: !!L.petals && r > 2.2,
      a: rnd() * Math.PI,
    })
    count++
  }

  for (let i = 0; i < L.straws; i++) {
    const x = rnd() * W
    if (ridge(x) > H - 6 * s) continue
    const y = ridge(x) + (3 + rnd() * 16) * s
    const len = (14 + rnd() * 38) * s * (L.petals ? 1.3 : 1)
    const lean = (rnd() - 0.5) * 0.9
    const x2 = x + Math.sin(lean) * len
    const y2 = y - Math.cos(lean) * len
    const bow = (rnd() - 0.5) * len * 0.35
    items.push({
      t: 1,
      x,
      y,
      x2,
      y2,
      cx: (x + x2) / 2 + bow,
      cy: (y + y2) / 2,
      w: (0.5 + rnd() * 0.9) * s * (L.petals ? 1.3 : 1),
      c: haze(mix(colors.straw[0], colors.straw[1], rnd()), 0),
      head: rnd() < 0.4,
    })
  }

  items.sort((p, q) => p.y - q.y)
  return {
    W,
    H,
    ridge: ridgePts,
    top,
    fill: [haze(ramp(colors.flowers, 0.32), 0), haze(ramp(colors.flowers, 0.1), 1)],
    items,
  }
}

function paintMeadow(ctx: CanvasRenderingContext2D, m: MeadowPaint) {
  const g = ctx.createLinearGradient(0, m.top, 0, m.H)
  g.addColorStop(0, m.fill[0])
  g.addColorStop(1, m.fill[1])
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(m.ridge[0][0], m.H + 2)
  for (const p of m.ridge) ctx.lineTo(p[0], p[1] + 3)
  ctx.lineTo(m.ridge[m.ridge.length - 1][0], m.H + 2)
  ctx.closePath()
  ctx.fill()
  ctx.lineCap = "round"
  const TAU = Math.PI * 2
  for (const it of m.items) {
    if (it.t === 1) {
      ctx.strokeStyle = it.c
      ctx.lineWidth = it.w
      ctx.beginPath()
      ctx.moveTo(it.x, it.y)
      ctx.quadraticCurveTo(it.cx, it.cy, it.x2, it.y2)
      ctx.stroke()
      if (it.head) {
        ctx.fillStyle = it.c
        ctx.beginPath()
        ctx.ellipse(
          it.x2,
          it.y2,
          it.w * 1.3,
          it.w * 3.4,
          Math.atan2(it.y2 - it.cy, it.x2 - it.cx) + Math.PI / 2,
          0,
          TAU
        )
        ctx.fill()
      }
      continue
    }
    const { x, y, r } = it
    if (it.p) {
      ctx.fillStyle = it.k
      ctx.beginPath()
      ctx.arc(x + r * 0.15, y + r * 0.35, r * 0.95, 0, TAU)
      ctx.fill()
      ctx.fillStyle = it.c
      ctx.beginPath()
      for (let j = 0; j < 5; j++) {
        const a = it.a + (j * TAU) / 5
        const px = x + Math.cos(a) * r * 0.52
        const py = y + Math.sin(a) * r * 0.46
        ctx.moveTo(px + r * 0.47, py)
        ctx.arc(px, py, r * 0.47, 0, TAU)
      }
      ctx.fill()
      ctx.fillStyle = it.h
      ctx.beginPath()
      ctx.arc(x - r * 0.1, y - r * 0.12, r * 0.24, 0, TAU)
      ctx.fill()
    } else {
      ctx.fillStyle = it.c
      ctx.beginPath()
      ctx.arc(x, y, r, 0, TAU)
      ctx.fill()
      if (r > 1.6) {
        ctx.fillStyle = it.h
        ctx.beginPath()
        ctx.arc(x - r * 0.3, y - r * 0.35, r * 0.34, 0, TAU)
        ctx.fill()
      }
    }
  }
}

export function MeadowCanvas({
  layer,
  seed,
  colors = CAMPHOR_MEADOW,
  className = "",
}: {
  layer: MeadowLayer
  seed: number
  colors?: MeadowColors
  className?: string
}) {
  const ref = React.useRef<HTMLCanvasElement | null>(null)
  const [drawn, setDrawn] = React.useState(false)
  const key = colors.flowers.join("") + colors.sky + colors.straw.join("")
  const latest = React.useRef(colors)
  latest.current = colors

  React.useEffect(() => {
    const cv = ref.current
    if (!cv) return
    let last = ""
    let timer = 0
    const draw = () => {
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (!w || !h) return
      const sig = w + "x" + h + key
      if (sig === last) return
      last = sig
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      const ctx = cv.getContext("2d")
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      paintMeadow(ctx, buildMeadow(layer, w, h, seed, latest.current))
      setDrawn(true)
    }
    draw()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(draw, last ? 140 : 0)
    })
    ro.observe(cv)
    return () => {
      ro.disconnect()
      window.clearTimeout(timer)
    }
  }, [key, layer, seed])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={"cm-canvas " + className}
      data-drawn={drawn ? "true" : "false"}
    />
  )
}

export function Coneflower({ className = "" }: { className?: string }) {
  const id = "cf" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const cx = 104
  const cy = 108
  const petals: { d: string; front: boolean; o: number }[] = []
  const N = 15
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2 + 0.2
    const ca = Math.cos(t)
    const sa = Math.sin(t)
    const bx = cx + ca * 20
    const by = cy + sa * 7
    const len = 52 + (i % 3) * 5
    const tx = bx + ca * len * 0.92
    const ty = by + 34 + sa * 12 + Math.abs(ca) * 6
    const nx = -(ty - by)
    const ny = tx - bx
    const nl = Math.hypot(nx, ny) || 1
    const w = 7.5
    const ox = (nx / nl) * w
    const oy = (ny / nl) * w
    const mx = (bx + tx) / 2 - ca * 2
    const my = (by + ty) / 2 - 10
    const d =
      "M" +
      (bx - ox * 0.35).toFixed(1) +
      " " +
      (by - oy * 0.35).toFixed(1) +
      "Q" +
      (mx - ox).toFixed(1) +
      " " +
      (my - oy).toFixed(1) +
      " " +
      (tx - ox * 0.3).toFixed(1) +
      " " +
      (ty - oy * 0.3).toFixed(1) +
      "L" +
      tx.toFixed(1) +
      " " +
      (ty + 2).toFixed(1) +
      "L" +
      (tx + ox * 0.3).toFixed(1) +
      " " +
      (ty + oy * 0.3).toFixed(1) +
      "Q" +
      (mx + ox).toFixed(1) +
      " " +
      (my + oy).toFixed(1) +
      " " +
      (bx + ox * 0.35).toFixed(1) +
      " " +
      (by + oy * 0.35).toFixed(1) +
      "Z"
    petals.push({ d, front: sa > -0.15, o: 0.85 + ((i * 7) % 5) * 0.035 })
  }

  const seeds: React.ReactNode[] = []
  for (let i = 0; i < 65; i++) {
    const a = i * 2.39996
    const rr = Math.sqrt(i / 65)
    const x = cx + Math.cos(a) * rr * 22
    const y = cy - 6 + Math.sin(a) * rr * 13 - (1 - rr) * 6
    seeds.push(
      <path
        key={i}
        d={
          "M" +
          (x - 1.6).toFixed(1) +
          " " +
          (y + 1).toFixed(1) +
          "L" +
          x.toFixed(1) +
          " " +
          (y - 2.6).toFixed(1) +
          "L" +
          (x + 1.6).toFixed(1) +
          " " +
          (y + 1).toFixed(1) +
          "Z"
        }
        fill={i % 4 ? "#e5e5ce" : "#9d1c2d"}
        opacity={0.65 + rr * 0.35}
      />
    )
  }

  return (
    <svg viewBox="0 0 210 380" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id + "p"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9d1c2d" />
          <stop offset="0.6" stopColor="#c43848" />
          <stop offset="1" stopColor="#e5e5ce" />
        </linearGradient>
        <linearGradient id={id + "s"} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a9a86" />
          <stop offset="1" stopColor="#56564b" />
        </linearGradient>
        <radialGradient id={id + "c"} cx="0.42" cy="0.32" r="0.7">
          <stop offset="0" stopColor="#e5e5ce" />
          <stop offset="0.55" stopColor="#9d1c2d" />
          <stop offset="1" stopColor="#2c080d" />
        </radialGradient>
      </defs>
      <path
        d="M100 380C98 300 112 230 106 120"
        fill="none"
        stroke={"url(#" + id + "s)"}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M103 268C82 252 62 254 50 262C68 270 86 272 103 268Z"
        fill={"url(#" + id + "s)"}
        opacity="0.9"
      />
      {petals
        .filter((p) => !p.front)
        .map((p, i) => (
          <path key={"b" + i} d={p.d} fill={"url(#" + id + "p)"} opacity={p.o * 0.78} />
        ))}
      <ellipse cx={cx} cy={cy - 2} rx={24} ry={17} fill={"url(#" + id + "c)"} />
      {seeds}
      {petals
        .filter((p) => p.front)
        .map((p, i) => (
          <path key={"f" + i} d={p.d} fill={"url(#" + id + "p)"} opacity={p.o} />
        ))}
    </svg>
  )
}

export function ModuleIllustration({
  kind,
  theme = "dark",
}: {
  kind: "cash" | "inventory" | "sales" | "data"
  theme?: "dark" | "light"
}) {
  const c =
    theme === "light"
      ? ["#171719", "#4a4a44", "#701420", "#9d1c2d"]
      : ["#e5e5ce", "#b7b7a1", "#6b222c", "#9d1c2d"]
  const line = theme === "light" ? "#e5e5ce" : "#171719"

  if (kind === "inventory") {
    const cube = (x: number, y: number, s: number, key: string) => {
      const h = s * 0.5
      return (
        <g key={key}>
          <path d={"M" + x + " " + y + "l" + s + " " + -h + "l" + s + " " + h + "l" + -s + " " + h + "Z"} fill={c[0]} />
          <path d={"M" + x + " " + y + "l" + s + " " + h + "v" + s + "l" + -s + " " + -h + "Z"} fill={c[1]} />
          <path d={"M" + (x + s) + " " + (y + h) + "l" + s + " " + -h + "v" + s + "l" + -s + " " + h + "Z"} fill={c[2]} />
        </g>
      )
    }
    return (
      <svg viewBox="0 0 360 250" className="cm-art" aria-hidden="true">
        {cube(90, 108, 84, "a")}
        {cube(264, 144, 52, "b")}
        {cube(134, 64, 42, "c")}
      </svg>
    )
  }

  if (kind === "sales") {
    return (
      <svg viewBox="0 0 360 250" className="cm-art" aria-hidden="true">
        <rect x="74" y="42" width="136" height="170" rx="14" fill={c[1]} />
        <rect x="114" y="28" width="136" height="170" rx="14" fill={c[0]} />
        <rect x="134" y="50" width="96" height="68" rx="8" fill={c[3]} />
        <rect x="134" y="132" width="76" height="10" rx="5" fill={line} opacity="0.55" />
        <rect x="134" y="152" width="54" height="10" rx="5" fill={line} opacity="0.35" />
      </svg>
    )
  }

  if (kind === "data") {
    return (
      <svg viewBox="0 0 360 250" className="cm-art" aria-hidden="true">
        <rect x="64" y="140" width="44" height="80" rx="6" fill={c[1]} />
        <rect x="124" y="102" width="44" height="118" rx="6" fill={c[0]} />
        <rect x="184" y="72" width="44" height="148" rx="6" fill={c[3]} />
        <rect x="244" y="42" width="44" height="178" rx="6" fill={c[0]} />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 360 250" className="cm-art" aria-hidden="true">
      <rect x="66" y="186" width="228" height="22" rx="4" fill={c[0]} />
      <rect x="86" y="162" width="188" height="20" rx="4" fill={c[1]} />
      <rect x="98" y="88" width="22" height="70" fill={c[0]} />
      <rect x="148" y="88" width="22" height="70" fill={c[1]} />
      <rect x="194" y="88" width="22" height="70" fill={c[0]} />
      <rect x="240" y="88" width="22" height="70" fill={c[1]} />
      <path d="M74 84L180 34L286 84Z" fill={c[3]} />
    </svg>
  )
}
