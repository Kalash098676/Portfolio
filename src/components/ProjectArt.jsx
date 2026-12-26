/* Generated artwork for projects that have no screenshot. */
const NODES = [[70, 120], [130, 60], [150, 150], [205, 105], [275, 105], [330, 60], [350, 150], [410, 95]]
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [5, 7], [6, 7], [1, 2], [5, 6]]

function Network() {
  return (
    <>
      <g stroke="#8b5cf6" strokeOpacity=".5" strokeWidth="1.5">
        {EDGES.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />)}
      </g>
      {NODES.map(([x, y], i) => {
        const color = i < 4 ? '#c084fc' : '#a98bff'
        const main = i === 3 || i === 4
        return (
          <g key={x}>
            <circle cx={x} cy={y} r={main ? 24 : 15} fill={color} fillOpacity=".13" />
            <circle cx={x} cy={y} r={main ? 10 : 5.5} fill={color} />
          </g>
        )
      })}
    </>
  )
}

function MapArt() {
  const homes = [[90, 140, 1], [160, 95, 0.7], [225, 135, 1.3], [300, 80, 0.8], [365, 125, 1.1], [415, 70, 0.6]]
  return (
    <>
      <g fill="none" stroke="#8b5cf6" strokeOpacity=".3">
        <path d="M0 60C90 20 140 80 240 50S400 10 480 45" />
        <path d="M0 100C90 60 150 120 250 90S400 50 480 85" />
        <path d="M0 150C90 110 160 170 260 140S400 100 480 135" />
        <path d="M0 195C90 160 170 210 270 185S400 150 480 180" />
      </g>
      {homes.map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle r="26" fill={i % 2 ? '#a98bff' : '#c084fc'} fillOpacity=".14" />
          <path d="M-11 0 0-10 11 0V11H-11Z" fill="#0b1026" stroke={i % 2 ? '#c9b8ff' : '#e0c8ff'} strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
    </>
  )
}

const ART = { network: Network, map: MapArt }

export default function ProjectArt({ kind }) {
  const Art = ART[kind] ?? Network
  return (
    <svg className="art" viewBox="0 -36 480 282" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Art />
    </svg>
  )
}
