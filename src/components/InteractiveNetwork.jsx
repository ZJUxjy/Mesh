import React from 'react'
import { MESH_TONES_SPEC, MESH_TONES_QUIET, PRESET_TARGETS, getUser } from '../data/mesh-data'

export function computeLayout(kind, ids, w, h) {
  const n = ids.length
  if (kind === 'curve') {
    return ids.map((id, i) => {
      const x = 60 + (n === 1 ? 0 : i * ((w - 120) / (n - 1)))
      const y = h / 2 + Math.sin(i * 0.9) * (h * 0.18)
      return { id, x, y, r: i === 0 || i === n - 1 ? 28 : 20 }
    })
  }
  if (kind === 'radial') {
    const cx = w / 2, cy = h / 2
    return ids.map((id, i) => {
      const t = i / Math.max(1, n - 1)
      const radius = t * (Math.min(w, h) * 0.40)
      const angle = -Math.PI / 2 + t * Math.PI * 1.6
      return { id, x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle), r: i === 0 || i === n - 1 ? 26 : 18 }
    })
  }
  if (kind === 'orbital') {
    const cx = w / 2, cy = h / 2
    const angles = ids.map((_, i) => -Math.PI / 2 + i * 0.85)
    return ids.map((id, i) => {
      const radius = (i / Math.max(1, n - 1)) * (Math.min(w, h) * 0.42)
      return { id, x: cx + radius * Math.cos(angles[i]), y: cy + radius * Math.sin(angles[i]), r: i === 0 || i === n - 1 ? 26 : 18 }
    })
  }
  return ids.map((id, i) => {
    const x = 60 + (n === 1 ? 0 : i * ((w - 120) / (n - 1)))
    const y = h - 50 - (n === 1 ? 0 : i * ((h - 100) / (n - 1)))
    return { id, x, y, r: i === 0 || i === n - 1 ? 26 : 18 }
  })
}

function bezierPath(pts) {
  if (!pts.length) return ''
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p = pts[i], n = pts[i + 1]
    const cx1 = p.x + (n.x - p.x) * 0.5
    d += ` C ${cx1.toFixed(2)} ${p.y.toFixed(2)}, ${cx1.toFixed(2)} ${n.y.toFixed(2)}, ${n.x.toFixed(2)} ${n.y.toFixed(2)}`
  }
  return d
}

function useAnimatedPoints(targetPoints, duration = 600) {
  const [pts, setPts] = React.useState(targetPoints)
  const startRef = React.useRef(null)
  const fromRef = React.useRef(targetPoints)
  const toRef = React.useRef(targetPoints)
  const rafRef = React.useRef(null)

  React.useEffect(() => {
    fromRef.current = pts
    toRef.current = targetPoints
    startRef.current = performance.now()
    cancelAnimationFrame(rafRef.current)
    const tick = (now) => {
      const t = Math.min(1, (now - startRef.current) / duration)
      const e = 1 - Math.pow(1 - t, 3)
      const from = fromRef.current, to = toRef.current
      if (from.length !== to.length) { setPts(to); return }
      const next = to.map((tp, i) => ({
        ...tp,
        x: from[i].x + (tp.x - from[i].x) * e,
        y: from[i].y + (tp.y - from[i].y) * e,
        r: from[i].r + (tp.r - from[i].r) * e,
      }))
      setPts(next)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
    // eslint-disable-next-line
  }, [JSON.stringify(targetPoints.map(p => [p.id, Math.round(p.x), Math.round(p.y)]))])

  return pts
}

function useDrawProgress(key, duration = 1400) {
  const [p, setP] = React.useState(0)
  React.useEffect(() => {
    let raf, start
    setP(0)
    const tick = (now) => {
      if (!start) start = now
      const t = Math.min(1, (now - start) / duration)
      setP(t)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key])
  return p
}

export default function InteractiveNetwork({
  width = 390,
  height = 460,
  layout = 'curve',
  target = 'trump',
  lang = 'en',
  theme = 'spec',
  onNodeTap,
}) {
  const preset = PRESET_TARGETS[target] || PRESET_TARGETS.trump
  const ids = preset.pathIds
  const targetPts = React.useMemo(
    () => computeLayout(layout, ids, width, height),
    [layout, target, width, height]
  )
  const pts = useAnimatedPoints(targetPts, 700)
  const draw = useDrawProgress(`${target}-${layout}`, 1500)

  const [tx, setTx] = React.useState(0)
  const [ty, setTy] = React.useState(0)
  const dragRef = React.useRef(null)

  const onPointerDown = (e) => {
    dragRef.current = { x: e.clientX, y: e.clientY, tx, ty }
    e.target.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!dragRef.current) return
    setTx(dragRef.current.tx + (e.clientX - dragRef.current.x))
    setTy(dragRef.current.ty + (e.clientY - dragRef.current.y))
  }
  const onPointerUp = (e) => {
    dragRef.current = null
    e.target.releasePointerCapture?.(e.pointerId)
  }

  const T = theme === 'quiet' ? {
    bg: '#f5f1e8', ink: '#1a1410', muted: 'rgba(26,20,16,0.55)', hair: 'rgba(26,20,16,0.10)',
    ring: 'rgba(26,20,16,0.07)', edge: '#b04a2e', accent: '#b04a2e',
    nodeStroke: '#1a1410', font: '"Geist", sans-serif',
    mono: '"Geist Mono", monospace', serif: '"Instrument Serif", Georgia, serif',
  } : {
    bg: '#fff', ink: '#0a0a0a', muted: 'rgba(10,10,10,0.55)', hair: 'rgba(10,10,10,0.10)',
    ring: 'rgba(10,10,10,0.05)', edge: '#0a0a0a', accent: '#0a0a0a',
    nodeStroke: '#0a0a0a', font: '"Geist", sans-serif',
    mono: '"Geist Mono", monospace', serif: null,
  }

  const tones = theme === 'quiet' ? MESH_TONES_QUIET : MESH_TONES_SPEC
  const pathD = bezierPath(pts)
  const totalLen = pts.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0) * 1.15

  return (
    <div style={{ position: 'absolute', inset: 0, background: T.bg, touchAction: 'none', cursor: dragRef.current ? 'grabbing' : 'grab' }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" style={{ display: 'block', userSelect: 'none' }}>
        <g transform={`translate(${tx} ${ty})`}>
          {(layout === 'radial' || layout === 'orbital') && [0.15, 0.27, 0.38].map((r, i) => (
            <circle key={i} cx={width/2} cy={height/2} r={Math.min(width, height) * r}
              fill="none" stroke={T.ring} strokeWidth="1" strokeDasharray={layout === 'orbital' ? '2 4' : 'none'}/>
          ))}
          {layout === 'stair' && pts.map((p, i) => (
            <g key={`grid-${i}`} opacity="0.5">
              <line x1={p.x} y1="0" x2={p.x} y2={height} stroke={T.ring} strokeWidth="0.5" strokeDasharray="2 4"/>
              <line x1="0" y1={p.y} x2={width} y2={p.y} stroke={T.ring} strokeWidth="0.5" strokeDasharray="2 4"/>
            </g>
          ))}

          <path d={pathD} fill="none" stroke={T.edge} strokeWidth={theme === 'quiet' ? 1.6 : 1.4} strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray={totalLen} strokeDashoffset={totalLen * (1 - draw)} opacity={draw > 0.02 ? 1 : 0}/>

          {pts.slice(0, -1).map((p, i) => {
            const n = pts[i + 1]
            const segP = Math.max(0, Math.min(1, (draw - i / (pts.length - 1)) * (pts.length - 1)))
            if (segP < 0.5) return null
            const mx = (p.x + n.x) / 2, my = (p.y + n.y) / 2
            const edge = preset.edges[i]
            const label = lang === 'zh' ? edge.zh : edge.en
            const offY = layout === 'stair' ? -10 : (i % 2 === 0 ? -14 : 18)
            return (
              <text key={`${p.id}-${n.id}`} x={mx} y={my + offY} textAnchor="middle"
                fontSize="9" letterSpacing="0.6" fill={T.muted}
                fontFamily={T.mono} style={{ textTransform: 'uppercase', opacity: (segP - 0.5) * 2 }}>
                {label}
              </text>
            )
          })}

          {pts.map((p, i) => {
            const u = getUser(p.id)
            const isEnd = i === 0 || i === pts.length - 1
            const tone = tones[u.tone % tones.length]
            const visible = draw >= i / pts.length * 0.85
            return (
              <g key={p.id} style={{ opacity: visible ? 1 : 0, transition: 'opacity .35s', cursor: 'pointer' }}
                onPointerDown={(e) => { e.stopPropagation() }}
                onClick={() => onNodeTap?.(p.id)}>
                {isEnd && <circle cx={p.x} cy={p.y} r={p.r + 7} fill="none" stroke={T.accent} strokeWidth="1" opacity="0.3"/>}
                <circle cx={p.x} cy={p.y} r={p.r + 12} fill="transparent"/>
                <circle cx={p.x} cy={p.y} r={p.r} fill={tone}/>
                <circle cx={p.x} cy={p.y} r={p.r} fill="none" stroke={T.nodeStroke} strokeWidth={isEnd ? 2 : 1}/>
                <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central"
                  fontSize={isEnd ? 14 : 10} fontWeight="600" fill="#fff" fontFamily={T.font}>
                  {u.initials}
                </text>
                {(() => {
                  let lx = p.x, ly, anchor = 'middle'
                  if (layout === 'curve' || layout === 'stair') {
                    ly = p.y + p.r + 18
                    if (i % 2 === 1 && layout === 'curve') ly = p.y - p.r - 12
                  } else if (layout === 'radial') {
                    ly = p.y + p.r + 18
                  } else {
                    const ang = Math.atan2(p.y - height/2, p.x - width/2)
                    lx = p.x + Math.cos(ang) * (p.r + 14)
                    ly = p.y + Math.sin(ang) * (p.r + 14) + 3
                    anchor = Math.cos(ang) > 0.3 ? 'start' : Math.cos(ang) < -0.3 ? 'end' : 'middle'
                  }
                  return (
                    <>
                      <text x={lx} y={ly} textAnchor={anchor}
                        fontSize="11" fontWeight="600" fill={T.ink}
                        fontFamily={T.serif || T.font}
                        style={T.serif ? { fontStyle: 'italic' } : {}}>
                        {lang === 'zh' ? u.zh : u.name}
                      </text>
                      <text x={lx} y={ly + 12} textAnchor={anchor}
                        fontSize="8" letterSpacing="0.8" fill={T.muted}
                        fontFamily={T.mono} style={{ textTransform: 'uppercase' }}>
                        {i === 0 ? (lang === 'zh' ? '你' : 'YOU') :
                         i === pts.length - 1 ? (lang === 'zh' ? '目标' : 'TARGET') :
                         `· ${i}°`}
                      </text>
                    </>
                  )
                })()}
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}
