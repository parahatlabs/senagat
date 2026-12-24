import React from 'react'

const repeat = (n, render) =>
  Array.from({ length: n }, (_, i) => (
    <React.Fragment key={i}>{render(i)}</React.Fragment>
  ))
const steel = 'url(#steel)',
  hot = 'url(#hot)',
  powder = 'url(#powder)',
  mesh = 'url(#mesh)'
export function Finishes() {
  return (
    <defs>
      <linearGradient id="steel">
        {['#64798b', '#e1eaf2', '#fcfdff', '#b2c5d6', '#8094a9', '#e1e9ef'].map(
          (color, i) => (
            <stop key={color} offset={i / 5} stopColor={color} />
          ),
        )}
      </linearGradient>
      <linearGradient id="hot" x2="0" y2="1">
        <stop stopColor="#fff1ab" />
        <stop offset=".42" stopColor="#ffac32" />
        <stop offset="1" stopColor="#eb5323" />
      </linearGradient>
      <pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#35495a" />
        <circle cx="1.5" cy="1.5" r="1.3" fill="#bed2de" />
        <circle cx="4.5" cy="4.5" r="1.3" fill="#91a5b4" />
      </pattern>
      <pattern id="powder" width="10" height="8" patternUnits="userSpaceOnUse">
        <rect width="10" height="8" fill="#fae1b5" />
        <circle cx="3" cy="2" r="2" fill="#c78736" />
        <circle cx="8" cy="6" r="2" fill="#daa95b" />
      </pattern>
      <pattern id="paper" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle fill="#91a6ba" cx="1" cy="1" r=".85" opacity=".28" />
      </pattern>
    </defs>
  )
}

function Box({ x, y, w, h, r = 2, c = steel }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
}
function Wheel({ x = 0, y = 0, r = 18 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 18})`}>
      <circle r="18" fill="#b3c7d8" />
      {repeat(10, (i) => (
        <path
          d="M0 -4Q-8 -11 0 -17L2 -7Z"
          transform={`rotate(${36 * i})`}
          fill="#64829c"
          strokeWidth=".6"
        />
      ))}
      <circle r="4" fill="#edf3fa" />
    </g>
  )
}
function Gauge() {
  return (
    <g>
      <path d="M0 0v-28" />
      <circle cy="-40" r="15" fill="white" />
      <path d="M-10 -39A10 10 0 0 1 7 -47" stroke="#00a391" strokeWidth="3" />
      <path d="M7 -47Q10 -44 10 -39" stroke="#ef6743" strokeWidth="3" />
      <path d="M0 -40l6 -6" strokeWidth="2" />
      <circle cy="-40" r="2" fill="#122739" />
    </g>
  )
}
function Tower({ kind, color }) {
  return (
    <>
      <path d="M-17 66l-4 28h-8l5 -33 M17 66l4 28h8l-5 -33" fill="#8296a9" />
      <Box x={-29} y={-84} w={58} h={168} r={29} />
      <Box x={-22} y={-76} w={44} h={152} r={22} c="#f9fcff" />
      {kind === 'reactor' &&
        repeat(3, (i) => (
          <Box x={-21} y={-55 + i * 39} w={42} h={31} c={mesh} />
        ))}
      {kind === 'shift' &&
        repeat(2, (i) => (
          <Box x={-21} y={-50 + i * 56} w={42} h={43} c={mesh} />
        ))}
      {kind === 'methanator' && (
        <>
          <Box x={-21} y={-48} w={42} h={96} c={mesh} />
          <Box x={-21} y={-4} w={42} h={8} />
        </>
      )}
      {kind === 'reformer' && (
        <>
          <Box x={-21} y={-65} w={42} h={58} r={16} c={hot} />
          <Box x={-21} y={0} w={42} h={52} c={mesh} />
        </>
      )}
      {kind === 'absorber' && (
        <>
          <Box x={-21} y={-45} w={42} h={101} c="#ccefff" />
          {repeat(32, (i) => (
            <circle
              cx={-15 + (i % 4) * 10 + Math.sin(i) * 2}
              cy={48 - Math.floor(i / 4) * 12}
              r={2 + (i % 3)}
              fill="white"
              stroke="#478cac"
              strokeWidth="1"
            />
          ))}
          <path d="M-18 -54h36m-31 2v5m13 -5v5m13 -5v5" strokeWidth="3" />
        </>
      )}
      {kind === 'column' &&
        repeat(7, (i) => (
          <g transform={`translate(0 ${-51 + i * 17})`}>
            <path d={i % 2 ? 'M22 0H-16V6' : 'M-22 0H16V6'} strokeWidth="3" />
            <path
              d="M-18 -4h36"
              stroke={i < 3 ? '#30b7d3' : '#eea12c'}
              strokeWidth="4"
            />
          </g>
        ))}
      {['vessel', 'separator', 'evaporator'].includes(kind) && (
        <>
          <path
            d="M-21 22 Q-12 17 0 22 T21 22V55A21 21 0 0 1 -21 55Z"
            fill={color}
            stroke="none"
          />
          <path d="M-21 -38h42" strokeWidth="4" />
          {kind === 'vessel' && (
            <path d="M0 -76v119m-16 -5 32 10m-32 0 32 -10" strokeWidth="4" />
          )}
          {kind === 'evaporator' && (
            <path
              d="M-23 28h36q5 5 0 10h-26q-5 5 0 10h36M-10 10q8 -6 0 -14t0 -15M8 10q8 -6 0 -14t0 -15"
              stroke="#cd6f20"
              strokeWidth="3"
            />
          )}
          {kind === 'separator' && (
            <path d="M-21 0h14v-14M4 -16l4 -5 4 5 4 -5" strokeWidth="3" />
          )}
        </>
      )}
      {[-54, 55].map((y) => (
        <Box key={y} x={-32} y={y} w={64} h={4} r={1} />
      ))}
    </>
  )
}
function Device({ kind, color }) {
  switch (kind) {
    case 'furnace':
      return (
        <>
          <Box x={27} y={-94} w={14} h={54} />
          <Box x={25} y={-95} w={18} h={6} />
          <Box x={-53} y={-46} w={106} h={128} />
          <Box x={-46} y={-39} w={92} h={114} c={hot} />
          {repeat(5, (i) => (
            <g transform={`translate(${-36 + i * 18} 0)`}>
              <path d="M0 -66V88" strokeWidth="6" />
              <path d="M0 -66V88" strokeWidth="3" stroke="#e2ebf4" />
              <Box x={-4} y={-38} w={8} h={110} c={mesh} />
              <path
                d="M-8 68q-3 -10 0 -26q7 22 0 26"
                fill="#ffe28b"
                stroke="none"
              />
            </g>
          ))}
          <path d="M-36 -66H36M-36 88H36" strokeWidth="6" />
          <path d="M-36 -66H36M-36 88H36" stroke="#e2ebf4" strokeWidth="3" />
        </>
      )
    case 'compressor':
    case 'turbine':
      return (
        <g transform={kind === 'turbine' ? 'scale(-1 1)' : ''}>
          <path d="M-51 -29L22 -18V18L-51 29Z" fill={steel} />
          <Box x={20} y={-5} w={13} h={10} />
          <Box x={30} y={-19} w={26} h={38} r={6} c="#6ca9a0" />
          {repeat(4, (i) => (
            <path d={`M${35 + i * 5} -16v32`} />
          ))}
          {repeat(3, (i) => (
            <Wheel x={-37 + i * 23} r={14 - i * 1.8} />
          ))}
          <g transform="translate(-16 -24)">
            <Gauge />
          </g>
          <path d="M-42 28v12h86v-20" strokeWidth="5" />
        </g>
      )
    case 'cooler':
    case 'boiler':
      return (
        <>
          <Box x={-49} y={-48} w={98} h={99} r={8} />
          <Box
            x={-43}
            y={-42}
            w={86}
            h={86}
            c={kind === 'cooler' ? '#bcdef4' : hot}
          />
          <path d="M-50 -31H31V-10H-30V10H31V31H50" strokeWidth="9" />
          <path
            d="M-50 -31H31V-10H-30V10H31V31H50"
            strokeWidth="5"
            stroke="#fff"
          />
          <path d="M-33 52v17h-8m74 -17v17h8" strokeWidth="5" />
        </>
      )
    case 'tank':
      return (
        <>
          <path
            d="M-33 17l-7 27h19l-5 -27M33 17l7 27H21l5 -27"
            fill="#7890a4"
          />
          <Box x={-59} y={-32} w={118} h={64} r={32} />
          <Box x={-53} y={-26} w={106} h={52} r={26} c="#fff" />
          <path
            d="M-52 2q11 -6 26 0t26 0t26 0t26 0a26 26 0 0 1 -26 24h-52a26 26 0 0 1 -26 -24"
            fill={color}
            stroke="none"
          />
          <Box x={-10} y={-39} w={20} h={7} />
        </>
      )
    case 'mix':
    case 'spray':
    case 'granulator':
    case 'silo':
      return (
        <>
          <path d="M-36 -69h72v100L6 62v16H-6V62L-36 31Z" fill={steel} />
          <path d="M-30 -61h60v90L0 56L-30 29Z" fill="#fff" />
          <path
            d="M-30 0h60v29L0 56L-30 29Z"
            fill={kind === 'mix' ? color : powder}
          />
          {kind === 'mix' ? (
            <>
              <path d="M0 -79v99m-20 -5 40 10m-40 0 40 -10" strokeWidth="5" />
              <Box x={-12} y={-85} w={24} h={18} />
            </>
          ) : kind === 'silo' ? (
            <path d="M-36 -69L0 -89L36 -69Z" fill={steel} />
          ) : (
            <>
              <path d="M0 -80v29m-22 0h44" strokeWidth="5" />
              {repeat(5, (i) => (
                <path
                  stroke={kind === 'spray' ? '#348ac3' : '#d89331'}
                  strokeWidth="4"
                  strokeDasharray="1 9"
                  d={`M${i * 9 - 18} -46v42`}
                />
              ))}
            </>
          )}
          <path d="M-33 35v54m66 -54v54" strokeWidth="5" />
        </>
      )
    case 'mill':
    case 'kiln':
    case 'burner':
      return (
        <g transform="rotate(9)">
          <Box x={-56} y={-24} w={112} h={48} r={8} />
          <Box
            x={-50}
            y={-18}
            w={100}
            h={36}
            c={kind === 'mill' ? powder : hot}
          />
          {kind === 'mill' ? (
            repeat(7, (i) => (
              <circle
                cx={-40 + i * 13}
                cy={9 - (i % 2) * 8}
                r="7"
                fill={steel}
              />
            ))
          ) : (
            <path
              d="M-48 -11L28 -4L-5 0L43 5L-48 13"
              fill="#fff8bc"
              stroke="none"
            />
          )}
          {[-36, 30].map((x) => (
            <Box key={x} x={x} y={-28} w={8} h={56} />
          ))}
        </g>
      )
    case 'grate':
      return (
        <>
          <Box x={-53} y={-30} w={106} h={48} />
          <Box x={-48} y={-24} w={96} h={27} c={hot} />
          {repeat(7, (i) => (
            <Wheel x={i * 14 - 42} y={11} r={6} />
          ))}
          {repeat(3, (i) => (
            <path
              transform={`translate(${i * 31 - 31} 0)`}
              d="M0 51v-26m-6 7 6 -7 6 7"
              stroke="#0879b8"
              strokeWidth="3"
            />
          ))}
        </>
      )
    case 'carder':
      return (
        <>
          <Wheel r={38} />
          <Wheel r={15} x={-28} y={-46} />
          <Wheel r={15} x={10} y={-52} />
          <path
            stroke="#7d9ab0"
            strokeWidth="6"
            d="M-56 7H-40A40 40 0 0 0 40 7H56"
          />
          <Box x={-45} y={48} w={90} h={9} />
        </>
      )
    case 'screen':
      return (
        <>
          {repeat(3, (i) => (
            <g
              transform={`translate(0 ${i * 31 - 33}) rotate(${i % 2 ? 8 : -8})`}
            >
              <Box x={-49} y={0} w={98} h={9} />
              <path
                d="M-37 -6H37"
                stroke="#bc8028"
                strokeDasharray="2 8"
                strokeWidth="6"
              />
            </g>
          ))}
          <path d="M-43 -49V53H43V-49" strokeWidth="4" />
        </>
      )
    case 'crusher':
    case 'roller':
    case 'drawing':
      return (
        <>
          <Box x={-44} y={-31} w={88} h={78} r={6} />
          <Box x={-38} y={-26} w={76} h={68} c="#eff6fc" />
          {kind === 'drawing' ? (
            <path d="M-54 5h107" stroke={color} strokeWidth="7" />
          ) : (
            <path d="M-40 -73H40L16 -30H-16Z" fill={powder} />
          )}
          {repeat(4, (i) => (
            <Wheel key={i} r={15} x={i % 2 ? 17 : -17} y={i < 2 ? -8 : 24} />
          ))}
          <path d="M-39 47v17m78 -17v17" strokeWidth="6" />
        </>
      )
    case 'bag':
    case 'box':
      return (
        <>
          <path
            d={
              kind === 'bag'
                ? 'M-30 -49H30L24 -40Q44 -4 35 54H-35Q-44 -4 -24 -40Z'
                : 'M-38 -49H38V54H-38Z'
            }
            fill="#fdfdfb"
          />
          <path d="M-33 17H33M-28 -29H28" strokeWidth="7" stroke={color} />
          <path d="M0 8V-14M0 4l-10 -9m10 2 10 -9" strokeWidth="4" />
        </>
      )
    case 'well':
    case 'pylon':
    case 'mine':
      return (
        <>
          <path
            d="M-40 76L-4 -81H4L40 76M-34 54L24 9L-15 -32L8 -64M34 54L-24 9L15 -32L-8 -64M-45 76H45"
            strokeWidth="4"
          />
          {kind === 'pylon' ? (
            repeat(3, (i) => (
              <path d={`M-47 ${-61 + i * 25}v-7h94v7`} strokeWidth="4" />
            ))
          ) : (
            <>
              <Wheel y={-70} r={13} />
              <path d="M-13 -70v137M13 -70v145" strokeWidth="3" />
              <Box x={-25} y={22} w={50} h={23} c={color} />
            </>
          )}
        </>
      )
    case 'pipeline':
      return (
        <>
          <Box x={-55} y={-16} w={110} h={32} />
          {[-44, -33, 27, 38].map((x) => (
            <Box key={x} x={x} y={-22} w={6} h={44} />
          ))}
          <path d="M0 -17V-45" strokeWidth="6" />
          <ellipse cy="-46" rx="24" ry="6" strokeWidth="4" stroke="#d6533e" />
        </>
      )
    case 'generator':
      return (
        <>
          <Box x={-44} y={-34} w={88} h={68} r={10} />
          {repeat(10, (i) => (
            <path d={`M${i * 7 - 31} -28v56`} strokeWidth="3" />
          ))}
          <circle r="22" fill="#fff" />
          <path d="M6 -16L-11 1H-3L-7 16L12 -2H4Z" fill="#f7ae19" />
          <Box x={-48} y={34} w={96} h={7} />
        </>
      )
    case 'cart':
      return (
        <>
          <path d="M-46 -29L-25 -50L-4 -36L20 -52L45 -29" fill={powder} />
          <path d="M-52 -29H52L34 22H-34Z" fill={steel} />
          <Wheel x={-26} y={34} r={12} />
          <Wheel x={26} y={34} r={12} />
        </>
      )
    case 'cotton':
      return (
        <>
          {repeat(7, (i) => (
            <circle
              cx={Math.cos(i) * 26}
              cy={Math.sin(i) * 27}
              r="18"
              fill="white"
            />
          ))}
          <circle r="28" fill="white" stroke="none" />
          <path d="M-30 18L0 32L30 18L0 47Z" fill="#82b38e" />
        </>
      )
    case 'spool':
    case 'loom':
    case 'dye':
    case 'sewing':
      return (
        <>
          {kind === 'spool' ? (
            <>
              <Box x={-31} y={-46} w={62} h={92} c="#f9faf7" />
              {repeat(15, (i) => (
                <path d={`M-31 ${i * 6 - 39}l62 -7`} stroke="#859ab1" />
              ))}
              {[-51, 46].map((y) => (
                <Box key={y} x={-39} y={y} w={78} h={7} c={color} />
              ))}
            </>
          ) : kind === 'sewing' ? (
            <>
              <path d="M-39 -35H41V30H12V-10H-18V0H-39Z" fill={steel} />
              <path d="M-29 0V31" strokeWidth="3" />
              <Box x={-51} y={30} w={102} h={8} />
              <Wheel x={28} y={-23} r={14} />
            </>
          ) : (
            <>
              <Box x={-47} y={-12} w={94} h={58} c={steel} />
              <Box
                x={-41}
                y={-5}
                w={82}
                h={44}
                c={kind === 'dye' ? color : mesh}
              />
              <path
                d="M-50 -38H-22V20H22V-38H51"
                strokeWidth="10"
                stroke={kind === 'dye' ? '#92c0ee' : '#ceb083'}
              />
              <Wheel x={-22} y={-38} r={12} />
              <Wheel x={22} y={-38} r={12} />
            </>
          )}
        </>
      )
    case 'flask':
      return (
        <>
          <path
            d="M-15 -54H15V-18L42 39Q46 49 35 49H-35Q-46 49 -42 39L-15 -18Z"
            fill="white"
          />
          <path d="M-19 5H19L36 42H-36Z" fill="#9f5132" />
        </>
      )
    case 'swab':
    case 'pen':
      return (
        <g transform="rotate(26)">
          {repeat(kind === 'pen' ? 1 : 3, (i) => (
            <g transform={`translate(${kind === 'pen' ? 0 : i * 20 - 20} 0)`}>
              <Box
                x={kind === 'pen' ? -12 : -3}
                y={-41}
                w={kind === 'pen' ? 24 : 6}
                h={93}
                c="white"
              />
              <Box x={-7} y={-56} w={14} h={26} r={6} c="#934627" />
            </g>
          ))}
        </g>
      )
    default:
      return <Tower kind={kind} color={color} />
  }
}
export default function Equipment(props) {
  return (
    <g
      stroke="#465e72"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <Device {...props} />
    </g>
  )
}
