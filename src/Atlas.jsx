import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Plus, Minus, LocateFixed, Factory } from 'lucide-react'
import { point, createScene } from './scene'

const labels = [
  ['BALKAN', 55.67, 40.31],
  ['AHAL', 58.44, 38.94],
  ['DAŞOGUZ', 59.46, 41.11],
  ['MARY', 62.08, 38.47],
  ['LEBAP', 64.3, 38.44],
  ['GAZAGYSTAN', 55.82, 42.57],
  ['ÖZBEGISTAN', 63.9, 41.6],
  ['EÝRAN', 56.3, 37.05],
  ['OWGANYSTAN', 65.3, 36.4],
  ['Hazar deňzi', 51.14, 39.17],
  ['Aşgabat', 58.38, 37.96],
]
function place(lon, lat, v) {
  const [x, y] = point(lon, lat)
  return [v.x + x * v.scale, v.y + y * v.scale * v.pitch]
}
function groups(sites, v, small) {
  const pins = []
  const size = (small ? 0.84 : 1.2) * Math.min(1.7, Math.pow(v.zoom, 0.28))
  for (const site of sites) {
    const [x, y] = place(site.lon, site.lat, v)
    let pin = pins.find(
      (p) => Math.hypot((p.x - x) * (small ? 1.05 : 0.8), p.y - y) < size * 38,
    )
    if (pin) {
      pin.items.push(site)
      continue
    }
    pins.push({ x, y, id: site.id, type: site.sector, size, items: [site] })
  }
  return pins
}
const base = { dx: 0, dy: 0, zoom: 1, pitch: 0.94 }
const clip = (x, l, h) => Math.max(l, Math.min(x, h))
export default function Atlas({ sites, onPick, focus, reset, open, day }) {
  const texture = day ? './atlas-day.webp' : './atlas.webp'
  const canvas = useRef(),
    scene = useRef(),
    pointers = useRef(new Map()),
    anim = useRef()
  const [[w, h], resize] = useState([innerWidth, innerHeight])
  const [cam, move] = useState(base)
  const [fallback, setFallback] = useState(false)
  const [, update] = useState(0)
  const small = w < 800
  const cx = small ? w / 2 : w / 2 + Math.min(w * 0.08, 114),
    cy = h * 0.5
  const fit = Math.min(
    (w - (small ? 68 : 385)) / 2590,
    (h - (small ? 185 : 200)) / 1660,
  )
  const scale = fit * cam.zoom
  const view = { ...cam, scale, x: cx + cam.dx, y: cy + cam.dy }
  const pins = groups(focus ? [focus] : sites, view, small)
  if (focus) pins[0].size = Math.min(small ? 1.85 : 3.3, pins[0].size * 1.7)
  useLayoutEffect(() => {
    let active = true
    scene.current = createScene(
      canvas.current,
      () => active && update((x) => x + 1),
    )
    setFallback(!scene.current)
    const onResize = () => {
      resize([innerWidth, innerHeight])
      move(base)
    }
    window.addEventListener('resize', onResize)
    return () => {
      active = false
      cancelAnimationFrame(anim.current)
      window.removeEventListener('resize', onResize)
      scene.current?.destroy()
    }
  }, [])
  useLayoutEffect(() => {
    scene.current?.paint(w, h, view, pins, texture)
  })
  function fly(to) {
    cancelAnimationFrame(anim.current)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      move(to)
      return
    }
    const start = performance.now()
    const frame = (t) => {
      const f = Math.min(1, (t - start) / (focus ? 820 : 520))
      const result = {}
      for (const k in base)
        result[k] = cam[k] + (to[k] - cam[k]) * (1 - (1 - f) ** 3)
      move(result)
      if (f < 1) anim.current = requestAnimationFrame(frame)
    }
    anim.current = requestAnimationFrame(frame)
  }
  useEffect(() => {
    if (!focus) {
      fly(base)
      return
    }
    const [x, y] = point(focus.lon, focus.lat)
    const zoom = small ? 5.2 : 4.1
    fly({
      zoom,
      pitch: 0.8,
      dx: w / 2 - cx - x * fit * zoom,
      dy: 26 - y * fit * zoom * 0.8,
    })
  }, [focus, reset, w, h])
  function change(factor, x = cx, y = cy, dx = 0, dy = 0) {
    cancelAnimationFrame(anim.current)
    move((prev) => {
      const zoom = clip(prev.zoom * factor, 1, 7)
      const ratio = zoom / prev.zoom
      const bound = (pos, span) =>
        clip(pos, -span * (zoom - 1) * 0.52, span * (zoom - 1) * 0.52)
      return {
        ...prev,
        zoom,
        dx: bound((prev.dx + cx - x) * ratio + x - cx + dx, 2590 * fit),
        dy: bound((prev.dy + cy - y) * ratio + y - cy + dy, 1800 * fit),
      }
    })
  }
  function drag(e) {
    const pts = pointers.current
    const p = pts.get(e.pointerId)
    if (!p) return
    const x = e.clientX,
      y = e.clientY
    const other = [...pts.values()].find((a) => a !== p)
    if (other) {
      const dist = (a, b) => Math.max(1, Math.hypot(a - other.x, b - other.y))
      change(
        dist(x, y) / dist(p.x, p.y),
        (x + other.x) / 2,
        (y + other.y) / 2,
        (x - p.x) / 2,
        (y - p.y) / 2,
      )
    } else change(1, x, y, x - p.x, y - p.y)
    pts.set(e.pointerId, { x, y })
  }
  const km =
    [500, 200, 100, 50, 20, 10].find((d) => (d * scale) / 0.47 < 110) || 10
  return (
    <div
      className="atlas"
      onWheel={(e) =>
        change(Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY)
      }
    >
      <div
        className="surface"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
        }}
        onPointerMove={drag}
        onLostPointerCapture={(e) => pointers.current.delete(e.pointerId)}
        onDoubleClick={(e) => change(1.6, e.clientX, e.clientY)}
      >
        <canvas ref={canvas} />
        {fallback && (
          <img
            src={texture}
            style={{
              position: 'absolute',
              left: view.x - 2647 * scale,
              top: view.y - 1990 * scale * cam.pitch,
              width: 5120 * scale,
              height: 4352 * scale * cam.pitch,
            }}
          />
        )}
      </div>
      {labels.map(([text, lon, lat], i) => {
        const [left, top] = place(lon, lat, view)
        if (
          (i < 10 || small) &&
          pins.some(
            (p) =>
              Math.abs(p.x - left) < (small ? 42 : 55) &&
              Math.abs(p.y - top) < 40,
          )
        )
          return null
        return (
          <span
            key={text}
            className={
              'label ' +
              (i === 10 ? 'capital' : i === 9 ? 'sea' : i > 4 ? 'country' : '')
            }
            style={{ left, top }}
          >
            {text}
          </span>
        )
      })}
      {pins.map(({ x, y, items, id, size }) => {
        const city = items[0].city
        const crowdedBelow = pins.some(
          (p) =>
            p.y > y && p.y - y < 60 * size && Math.abs(p.x - x) < 70 * size,
        )
        const above =
          crowdedBelow &&
          !pins.some(
            (p) =>
              p.y < y && y - p.y < 70 * size && Math.abs(p.x - x) < 60 * size,
          )
        return (
          <button
            key={id}
            className={
              'pin ' +
              (above ? 'above ' : '') +
              (items.includes(focus) ? 'selected' : '')
            }
            style={{ left: x, top: y, '--s': size }}
            title={items.map((a) => a.name).join(' · ')}
            onClick={() => onPick(items)}
          >
            {fallback && <Factory />}
            <i />
            {items.length > 1 && <b>{items.length}</b>}
            <span>{city}</span>
          </button>
        )
      })}
      <div className="shade" />
      <div className="controls">
        <button
          aria-label="Başky görnüş"
          title="Başky görnüş"
          onClick={() => fly(base)}
        >
          <LocateFixed />
        </button>
        <div>
          <button aria-label="Ýakynlaşdyr" onClick={() => change(1.3)}>
            <Plus />
          </button>
          <button aria-label="Daşlaşdyr" onClick={() => change(1 / 1.3)}>
            <Minus />
          </button>
        </div>
        <button
          className="tilt"
          aria-label="Görnüşi üýtget"
          onClick={() => fly({ ...cam, pitch: cam.pitch < 1 ? 1 : 0.8 })}
        >
          {cam.pitch < 1 ? '2D' : '3D'}
        </button>
      </div>
      <div className="scale">
        <div style={{ width: (km * scale) / 0.47 }}>{km} km</div>
        <button onClick={open}>© NASA · Natural Earth · AWS</button>
      </div>
    </div>
  )
}
