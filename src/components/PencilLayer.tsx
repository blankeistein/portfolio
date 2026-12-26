import { useEffect, useRef, useState } from 'react'
import IconEraser from '../assets/icons/IconEraser'
import IconPencil from '../assets/icons/IconPencil'
import IconTrash from '../assets/icons/IconTrash'
import IconUndo from '../assets/icons/IconUndo'

type Point = [x: number, y: number]
/** Points are relative to the top centre of a section, so a doodle stays beside its content when the layout changes. */
type Stroke = { section: string; color: string; points: Point[] }
type Drawing = { strokes: Stroke[]; past: Stroke[][] }

const STORAGE_KEY = 'notebook-doodles'
const SECTIONS = ['hero', 'about', 'projects', 'skills', 'contact']
const MAX_STROKES = 400
const MAX_UNDO = 50
const MIN_POINT_GAP = 2
const ERASER_RADIUS = 14

const COLORS = [
  { value: '#3E3428', name: ['Graphite', 'Abu pensil'] },
  { value: '#C0392B', name: ['Red', 'Merah'] },
  { value: '#2F6FB5', name: ['Blue', 'Biru'] },
  { value: '#3F8F3A', name: ['Green', 'Hijau'] },
] as const

const PENCIL_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path d="M2 26l2-8L19 3a3 3 0 0 1 4 0l2 2a3 3 0 0 1 0 4L10 24z" fill="#FFE566" stroke="#1E1810" stroke-width="2" stroke-linejoin="round"/><path d="M2 26l1.2-4.5 3.3 3.3z" fill="#1E1810"/></svg>',
)}") 2 26, crosshair`
const ERASER_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12" fill="#FFB5CC" fill-opacity=".5" stroke="#1E1810" stroke-width="2"/></svg>',
)}") 14 14, crosshair`

function isStroke(value: unknown): value is Stroke {
  if (typeof value !== 'object' || value === null) return false
  const { section, color, points } = value as Partial<Stroke>
  return (
    SECTIONS.includes(section ?? '') &&
    COLORS.some((c) => c.value === color) &&
    Array.isArray(points) &&
    points.length > 0 &&
    points.every((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite))
  )
}

function loadDrawing(): Drawing {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return { strokes: Array.isArray(saved) ? saved.filter(isStroke).slice(-MAX_STROKES) : [], past: [] }
  } catch {
    return { strokes: [], past: [] }
  }
}

const change = (drawing: Drawing, strokes: Stroke[]): Drawing => ({
  strokes: strokes.slice(-MAX_STROKES),
  past: [...drawing.past, drawing.strokes].slice(-MAX_UNDO),
})

/** Smooths the raw points by curving through the midpoint of each pair. */
function toPath(points: Point[]) {
  const [first, ...rest] = points
  if (rest.length === 0) return `M${first[0]} ${first[1]}l.1 0`
  let d = `M${first[0]} ${first[1]}`
  for (let i = 0; i < rest.length - 1; i++) {
    const [x, y] = rest[i]
    const [nextX, nextY] = rest[i + 1]
    d += `Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`
  }
  const last = rest[rest.length - 1]
  return `${d}L${last[0]} ${last[1]}`
}

function distanceToSegment([x, y]: Point, [ax, ay]: Point, [bx, by]: Point) {
  const dx = bx - ax
  const dy = by - ay
  const length = dx * dx + dy * dy
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length))
  return Math.hypot(x - ax - t * dx, y - ay - t * dy)
}

const touches = (stroke: Stroke, point: Point) =>
  stroke.points.some((p, i) => distanceToSegment(point, stroke.points[Math.max(0, i - 1)], p) <= ERASER_RADIUS)

/** The section at a height on screen, or the closest one above it (the footer belongs to the last section). */
function sectionAt(clientY: number) {
  return SECTIONS.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= clientY) ?? SECTIONS[0]
}

function toSectionPoint(section: string, clientX: number, clientY: number): Point {
  const rect = document.getElementById(section)?.getBoundingClientRect()
  if (!rect) return [clientX, clientY]
  const round = (n: number) => Math.round(n * 10) / 10
  return [round(clientX - rect.left - rect.width / 2), round(clientY - rect.top)]
}

function StrokePath({ stroke }: { stroke: Stroke }) {
  const d = toPath(stroke.points)
  // A second, thinner line slightly off the first gives the uneven edge of a real pencil.
  return (
    <g stroke={stroke.color} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} strokeWidth="2.6" opacity="0.75" />
      <path d={d} strokeWidth="1.2" opacity="0.45" transform="translate(1.1 -0.9)" />
    </g>
  )
}

export default function PencilLayer({ indonesian }: { indonesian: boolean }) {
  const text = (english: string, indonesianText: string) => (indonesian ? indonesianText : english)
  const [active, setActive] = useState(false)
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil')
  const [color, setColor] = useState<string>(COLORS[0].value)
  const [drawing, setDrawing] = useState(loadDrawing)
  const [live, setLive] = useState<Stroke | null>(null)
  const [origins, setOrigins] = useState<Record<string, Point>>({})
  const layerRef = useRef<HTMLDivElement>(null)
  const strokeRef = useRef<Stroke | null>(null)
  const erasingRef = useRef(false)

  // Follow the sections when the page reflows (window resize, fonts, images).
  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    const observer = new ResizeObserver(() => {
      const base = layer.getBoundingClientRect()
      const next: Record<string, Point> = {}
      for (const id of SECTIONS) {
        const rect = document.getElementById(id)?.getBoundingClientRect()
        if (rect) next[id] = [rect.left + rect.width / 2 - base.left, rect.top - base.top]
      }
      setOrigins(next)
    })
    observer.observe(layer)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(drawing.strokes))
    } catch {
      // Storage is full or blocked: the doodle still works until the page is closed.
    }
  }, [drawing.strokes])

  const undo = () => setDrawing((d) => (d.past.length ? { strokes: d.past[d.past.length - 1], past: d.past.slice(0, -1) } : d))

  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(false)
      if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === 'z') {
        event.preventDefault()
        undo()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])

  const eraseAt = (clientX: number, clientY: number) =>
    setDrawing((d) => {
      const kept = d.strokes.filter((s) => !touches(s, toSectionPoint(s.section, clientX, clientY)))
      return kept.length === d.strokes.length ? d : change(d, kept)
    })

  const cancelStroke = () => {
    strokeRef.current = null
    erasingRef.current = false
    setLive(null)
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // A second finger means the visitor is scrolling, not drawing.
    if (!event.isPrimary) return cancelStroke()
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    if (tool === 'eraser') {
      erasingRef.current = true
      eraseAt(event.clientX, event.clientY)
      return
    }
    const section = sectionAt(event.clientY)
    strokeRef.current = { section, color, points: [toSectionPoint(section, event.clientX, event.clientY)] }
    setLive(strokeRef.current)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return
    if (erasingRef.current) return eraseAt(event.clientX, event.clientY)
    const stroke = strokeRef.current
    if (!stroke) return
    const points = [...stroke.points]
    const coalesced = event.nativeEvent.getCoalescedEvents?.() ?? []
    for (const e of coalesced.length ? coalesced : [event.nativeEvent]) {
      const point = toSectionPoint(stroke.section, e.clientX, e.clientY)
      const last = points[points.length - 1]
      if (Math.hypot(point[0] - last[0], point[1] - last[1]) >= MIN_POINT_GAP) points.push(point)
    }
    strokeRef.current = { ...stroke, points }
    setLive(strokeRef.current)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return
    const stroke = strokeRef.current
    if (stroke) setDrawing((d) => change(d, [...d.strokes, stroke]))
    cancelStroke()
  }

  const toolButton = 'w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-xl border-2 border-[#1E1810] rounded-[6px_9px_7px_8px] cursor-pointer text-[#1E1810] disabled:opacity-35 disabled:cursor-default'

  return (
    <>
      <div
        ref={layerRef}
        className={`absolute inset-0 z-20 overflow-hidden ${active ? 'select-none' : 'pointer-events-none'}`}
        // One finger draws; two fingers still scroll and zoom the page.
        style={active ? { touchAction: 'pinch-zoom', cursor: tool === 'eraser' ? ERASER_CURSOR : PENCIL_CURSOR } : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={cancelStroke}
      >
        <svg className="w-full h-full overflow-visible" aria-hidden="true">
          {SECTIONS.map((id) => {
            const origin = origins[id]
            return origin && (
              <g key={id} transform={`translate(${origin[0]} ${origin[1]})`}>
                {drawing.strokes.map((s, i) => s.section === id && <StrokePath key={i} stroke={s} />)}
                {live?.section === id && <StrokePath stroke={live} />}
              </g>
            )
          })}
        </svg>
      </div>

      {active ? (
        <div role="toolbar" aria-label={text('Pencil tools', 'Alat pensil')} className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:right-6 sm:bottom-6 z-90 max-w-[400px] mx-auto p-2 sm:p-3 bg-[#FFF8E1] border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_12px] shadow-[4px_4px_0_#1E1810]">
          <div className="flex items-center justify-between sm:gap-2">
            {COLORS.map((c) => {
              const selected = tool === 'pencil' && color === c.value
              return (
                <button
                  key={c.value}
                  type="button"
                  aria-label={c.name[indonesian ? 1 : 0]}
                  aria-pressed={selected}
                  onClick={() => { setTool('pencil'); setColor(c.value) }}
                  className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border-2 rounded-full cursor-pointer ${selected ? 'border-[#1E1810] bg-[#FFE566]' : 'border-transparent'}`}
                >
                  <span className="w-6 h-6 rounded-full border-2 border-[#1E1810]" style={{ backgroundColor: c.value }} />
                </button>
              )
            })}
            <button type="button" aria-label={text('Eraser', 'Penghapus')} title={text('Eraser', 'Penghapus')} aria-pressed={tool === 'eraser'} onClick={() => setTool('eraser')} className={`${toolButton} ${tool === 'eraser' ? 'bg-[#FFE566]' : 'bg-[#FFFCF0]'}`}><IconEraser /></button>
            <button type="button" aria-label={text('Undo', 'Urungkan')} title={text('Undo', 'Urungkan')} disabled={drawing.past.length === 0} onClick={undo} className={`${toolButton} bg-[#FFFCF0]`}><IconUndo /></button>
            <button type="button" aria-label={text('Clear all', 'Hapus semua')} title={text('Clear all', 'Hapus semua')} disabled={drawing.strokes.length === 0} onClick={() => setDrawing((d) => change(d, []))} className={`${toolButton} bg-[#FFFCF0]`}><IconTrash /></button>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-[13px] leading-snug text-[#5C4F3D]">
              {text('Only you can see your doodles.', 'Hanya kamu yang melihat coretanmu.')}
              <span className="hidden pointer-coarse:inline"> {text('Scroll with two fingers.', 'Geser dengan dua jari.')}</span>
            </p>
            <button type="button" onClick={() => setActive(false)} className="shrink-0 h-9 px-4 font-caveat text-xl font-bold bg-[#1E1810] text-[#FFFCF0] border-2 border-[#1E1810] rounded-[6px_9px_7px_8px] cursor-pointer">{text('Done', 'Selesai')}</button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="fixed bottom-4 right-4 sm:right-6 sm:bottom-6 z-90 h-12 px-4 flex items-center gap-2 font-caveat text-xl font-bold text-[#1E1810] bg-[#FFE566] border-[2.5px] border-[#1E1810] rounded-[8px_14px_10px_12px] shadow-[3px_3px_0_#1E1810] cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 hover:-rotate-2"
        >
          <IconPencil className="w-5 h-5" /> {text('Doodle here', 'Coret di sini')}
        </button>
      )}
    </>
  )
}
