import React, { useRef, useState, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Download,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import Equipment, { Finishes } from './Equipment'
import { flows } from './flows'
import './diagram.css'

const colors = ['#bc570b', '#1665af', '#bd3159', '#087762', '#774dbe']
const chemicals = {
  'CH₄': '#47576b',
  'H₂O': '#119adb',
  CO: '#e99510',
  'CO₂': '#946133',
  'H₂': '#099678',
  'N₂': '#255bd8',
  'NH₃': '#d72565',
  'CO(NH₂)₂': '#087762',
}
const pitch = 150,
  height = 362,
  mid = 199
const at = (i) => pitch * (i + 0.5)
function Pipe({ d }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke="#597185" strokeWidth="8" />
      <path d={d} stroke="#dce9f3" strokeWidth="5" />
      <path d={d} stroke="#fff" strokeWidth="1.6" />
    </g>
  )
}
function Arrow({ x, y = mid, angle = 0 }) {
  return (
    <path
      d="M-6 -7L6 0L-6 7Z"
      fill="#214968"
      transform={`translate(${x} ${y}) rotate(${angle})`}
    />
  )
}
// [pipe path, flow arrow x, y, rotation] in equipment order.
const ammoniaPipes = [
  ['M111 287H150V199H200', 150, 241, -90],
  ['M225 277V288H300V100H375V120', 300, 166, -90],
  ['M375 277V288H450V226H510', 450, 254, -90],
  ['M544 147H600V100H675V120', 600, 124, -90],
  ['M675 278V288H740V199H775', 740, 242, -90],
  ['M858 199H900V105H975V120', 900, 155, -90],
  ['M975 276V288H1050V168H1090', 1050, 229, -90],
  ['M1160 230H1200V199H1275', 1190, 230, 0],
  ['M1275 250V288H1425V230', 1350, 288, 0],
]
function AmmoniaLines() {
  return (
    <>
      <Pipe d="M75 91V133M225 91V118M525 120V91" />
      <Arrow x={75} y={111} angle={90} />
      <Arrow x={225} y={102} angle={90} />
      <Arrow x={525} y={103} angle={-90} />
      <text x="75" y="80">
        CH₄ + H₂O
      </text>
      <text x="225" y="80">
        Howa
      </text>
      <text x="525" y="80" fill={chemicals['CO₂']}>
        CO₂
      </text>
      <Pipe d="M1275 117V87H939V105" />
      <Arrow x={1200} y={87} angle={180} />

      <text x="1090" y="74" fill="#334962">
        N₂ + H₂ · Gaýtadan aýlanyş
      </text>
      <text x="375" y="88">
        CO + H₂O
      </text>
      <text x="825" y="87">
        N₂ : H₂ = 1 : 3
      </text>
      <text x="675" y="88">
        H₂ + N₂
      </text>
      <text x="1425" y="143" fill={chemicals['NH₃']}>
        Suwuk NH₃
      </text>
    </>
  )
}
function Layout({ flow, nodes, selected, choose, svg }) {
  const width = nodes.length * pitch
  const chemical = flow.legend
  let offset = 0
  return (
    <svg
      ref={svg}
      className="machines"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="group"
      aria-label={flow.title}
      fontFamily="Arial, sans-serif"
      fontSize="16"
      fontWeight="bold"
      textAnchor="middle"
      fill="#273f56"
    >
      <title>{flow.title}</title>
      <Finishes />
      <rect width={width} height={height} fill="#f8fafc" />
      <rect width={width} height={height} fill="url(#paper)" />
      {flow.phases.map(([name, units], i) => {
        const x = offset
        const w = units.length * pitch
        offset += w
        return (
          <g key={name}>
            <rect
              x={x + 5}
              width={w - 10}
              y="8"
              height={height - 16}
              rx="12"
              fill={colors[i]}
              fillOpacity=".058"
              stroke={colors[i]}
              strokeOpacity=".42"
            />
            <circle cx={x + 27} cy="32" r="13" fill={colors[i]} />
            <text x={x + 27} y="37" fill="#fff">
              {i + 1}
            </text>
            <text
              x={x + 48}
              y="38"
              textAnchor="start"
              fill={colors[i]}
              fontSize={
                w === pitch && name.length > 11 ? 13 : w === pitch ? 15 : 18
              }
            >
              {name}
            </text>
          </g>
        )
      })}
      {nodes.map(({ phase }, i) => {
        if (!i) return null
        const x = i * pitch
        if (flow.combined && i === 5) return null
        if (flow.recycle) {
          const [d, ax, ay, angle] = ammoniaPipes[i - 1]
          return (
            <g key={i}>
              <Pipe d={d} />
              <Arrow x={ax} y={ay} angle={angle} />
            </g>
          )
        }
        if (flow.parallel && nodes[i - 1].phase === phase)
          return (
            <text key={i} x={x} y={mid + 7} fontSize="24">
              +
            </text>
          )
        if (chemical ? i > 5 : !flow.pipes)
          return (
            <g key={i}>
              <path
                d={`M${x - 12} ${mid}h22`}
                stroke="#214968"
                strokeWidth="3"
              />
              <Arrow x={x + 9} />
            </g>
          )
        return (
          <g key={i}>
            <Pipe d={`M${x - 75} ${mid}h150`} />
            <Arrow x={x} />
          </g>
        )
      })}
      {flow.combined && (
        <>
          <Pipe d="M375 178V87H825V151" />
          <Arrow x={675} y={87} />
          <text x="604" y="76">
            Gyzgyn gazlar
          </text>
        </>
      )}
      {flow.recycle && <AmmoniaLines />}
      {chemical && !flow.recycle && (
        <>
          <text x="75" y="139" fill={chemicals['NH₃']}>
            NH₃
          </text>
          <text x="225" y="80" fill={chemicals['CO₂']}>
            CO₂
          </text>
          <Pipe d="M225 90v28" />
          <Arrow x={225} y={101} angle={90} />
          <text x="675" y="78" fill="#0c709b">
            H₂O
          </text>
          <Pipe d="M675 116V90" />
          <Arrow x={675} y={102} angle={-90} />
        </>
      )}
      {nodes.map(({ name, kind, phase }, i) => {
        const active = selected === i
        const color = colors[phase]
        const label = name.split(' ')
        const split = name.length > 15 && label.length > 1
        return (
          <g
            key={i}
            transform={`translate(${at(i)} ${mid})`}
            className="unit"
            role="button"
            tabIndex="0"
            aria-label={name}
            aria-pressed={active}
            onClick={() => choose(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                choose(i)
              }
            }}
          >
            <title>{name}</title>
            <rect
              x="-66"
              y="-99"
              width="132"
              height="246"
              rx="10"
              fill="transparent"
            />
            <ellipse
              cx="0"
              cy="98"
              rx="50"
              ry="4"
              fill="#355579"
              opacity=".09"
            />
            <Equipment
              kind={kind}
              color={
                chemical && kind === 'tank'
                  ? chemicals['NH₃']
                  : flow.recycle && kind === 'separator'
                    ? chemicals['NH₃']
                    : chemical && !flow.recycle
                      ? chemicals['CO(NH₂)₂']
                      : color
              }
            />
            <rect
              className="unit-tag"
              x="-67"
              y="108"
              width="134"
              height="39"
              rx="7"
              fill={active ? color : '#ffffff'}
              stroke={active ? color : '#bccbd7'}
            />
            <text
              y={split ? 125 : 133}
              fontSize="15"
              fill={active ? 'white' : '#203246'}
            >
              {split ? label.slice(0, -1).join(' ') : name}
              {split && (
                <tspan x="0" dy="16">
                  {label.at(-1)}
                </tspan>
              )}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Board({ flow, steps, expand, expanded, selected, set }) {
  const svg = useRef(null),
    pane = useRef(null)
  const [zoom, setZoom] = useState(() => expanded && innerWidth < 900)

  const nodes = flow.phases.flatMap(([, units], phase) =>
    units.map(([kind, name, info, formula]) => ({
      kind,
      name,
      info,
      formula,
      phase,
    })),
  )
  useEffect(() => {
    const panel = pane.current
    const observer = new ResizeObserver(() => {
      const active = svg.current.querySelector('[aria-pressed=true]')
      const bounds = panel.getBoundingClientRect()
      const box = active.getBoundingClientRect()
      if (box.left < bounds.left || box.right > bounds.right)
        panel.scrollLeft +=
          box.left + box.width / 2 - bounds.left - bounds.width / 2
    })
    observer.observe(panel)
    observer.observe(svg.current)
    return () => observer.disconnect()
  }, [])
  const current = nodes[selected]
  const color = colors[current.phase]
  const select = (i) => {
    const panel = pane.current
    set(i)
    panel.scrollTo({
      left:
        ((i + 0.5) * svg.current.clientWidth) / nodes.length -
        panel.clientWidth / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }
  function save() {
    const copy = svg.current.cloneNode(true)
    copy.querySelectorAll('.unit-tag').forEach((tag) => {
      tag.setAttribute('fill', '#fff')
      tag.setAttribute('stroke', '#b9c8da')
      tag.nextElementSibling.setAttribute('fill', '#203246')
    })
    const width = nodes.length * pitch
    copy.setAttribute('height', height + 56)
    copy.setAttribute('viewBox', `0 -56 ${width} ${height + 56}`)
    const bar = document.createElementNS(copy.namespaceURI, 'rect')
    for (const [k, v] of Object.entries({
      x: 0,
      y: -56,
      width,
      height: 56,
      fill: '#f8fafc',
    }))
      bar.setAttribute(k, v)
    const title = document.createElementNS(copy.namespaceURI, 'text')
    title.setAttribute('x', width / 2)
    title.setAttribute('y', -20)
    title.setAttribute('font-size', '23')
    title.textContent = flow.title
    copy.append(bar, title)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(copy)], {
        type: 'image/svg+xml',
      }),
    )
    a.download = flow.title + '.svg'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  return (
    <div className="blueprint">
      <div className="diagram-bar">
        <h3>{flow.title}</h3>
        {expanded && (
          <button
            aria-label={zoom ? 'Doly görnüş' : 'Ýakynlaşdyr'}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
        )}
        <button
          aria-label="Shemany ýükle"
          title="Shemany ýükle · SVG"
          onClick={save}
        >
          <Download />
        </button>
        <button
          aria-label={expanded ? 'Shemany kiçelt' : 'Shemany ulalt'}
          title={expanded ? 'Shemany kiçelt' : 'Shemany ulalt'}
          onClick={expand}
        >
          {expanded ? <X /> : <Expand />}
        </button>
      </div>
      {flow.legend && (
        <div className="key">
          {flow.legend.map(([formula, name]) => (
            <span key={formula}>
              <i style={{ background: chemicals[formula] }} />
              {formula} <em>{name}</em>
            </span>
          ))}
        </div>
      )}
      <div className="drawing" ref={pane}>
        <div
          style={{
            minWidth: expanded
              ? zoom
                ? nodes.length * 177
                : 0
              : nodes.length * 119,
            maxWidth: nodes.length * (expanded ? 230 : 185),
            margin: 'auto',
          }}
        >
          <Layout {...{ nodes, flow, selected, choose: select, svg }} />
        </div>
      </div>
      <div className="unit-info" style={{ '--phase': color }}>
        <div className="unit-nav">
          <button
            onClick={() => select(selected - 1)}
            aria-label="Öňki enjam"
            disabled={!selected}
          >
            <ChevronLeft />
          </button>
          <b>
            {selected + 1} / {nodes.length}
          </b>
          <button
            onClick={() => select(selected + 1)}
            aria-label="Indiki enjam"
            disabled={selected === nodes.length - 1}
          >
            <ChevronRight />
          </button>
        </div>
        <div aria-live="polite">
          <strong>{current.name}</strong>
          <p>{current.info || steps[current.phase][1]}</p>
          {current.formula && <code>{current.formula}</code>}
        </div>
      </div>
    </div>
  )
}
export default function Diagram({ slug, steps }) {
  const choices = flows[slug]
  const [index, choose] = useState(0)
  const [wide, setWide] = useState(false)
  const [selected, set] = useState(0)
  const wrapper = useRef(null)
  const expand = () => {
    if (wide) {
      modal.current.close()
      return
    }
    wrapper.current.style.minHeight = wrapper.current.offsetHeight + 'px'
    setWide(true)
  }
  const modal = useRef(null)
  useEffect(() => {
    if (wide) modal.current.showModal()
  }, [wide])
  const board = (
    <Board
      key={index}
      flow={choices[index]}
      steps={steps}
      expanded={wide}
      expand={expand}
      selected={selected}
      set={set}
    />
  )
  return (
    <section className="process-view" id="process">
      <div className="process-title">
        <h2>Önümçilik tehnologiýasy</h2>
        {choices.length > 1 && (
          <div className="phase-switch">
            {['Ammiak', 'Karbamid'].map((name, i) => (
              <button
                key={name}
                aria-pressed={i === index}
                onClick={() => {
                  set(0)
                  choose(i)
                }}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>
      <div ref={wrapper}>
        {wide ? (
          <dialog
            aria-label={choices[index].title}
            className="wide"
            ref={modal}
            onClose={() => {
              wrapper.current.style.minHeight = ''
              setWide(false)
            }}
          >
            {board}
          </dialog>
        ) : (
          board
        )}
      </div>
      <p className="notice">
        Enjamyň wezipesini görmek üçin şekiline basyň. Bu okuw shemasynda
        önümçilik prosesi ýönekeýleşdirilip görkezilýär.
      </p>
    </section>
  )
}
