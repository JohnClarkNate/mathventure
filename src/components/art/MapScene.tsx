/**
 * The adventure map illustration (1000 × 625, 16:10).
 * Purely decorative: the places are real buttons placed over it by AdventureMap.
 * Landmark centres: Number Hill (160, 380), Counting Orchard (400, 170),
 * Shape Garden (640, 400), Addition Bridge (850, 190).
 */
export function MapScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 625" className={className} aria-hidden="true" focusable="false">
      {/* sky and sun */}
      <rect width="1000" height="625" fill="#cfeaf7" />
      <circle cx="930" cy="60" r="44" fill="#fde68a" />
      <circle cx="930" cy="60" r="32" fill="#fcd34d" />
      <Cloud x={120} y={70} />
      <Cloud x={560} y={48} scale={0.8} />

      {/* hills: far, middle, near */}
      <path d="M0 210C120 150 260 170 360 200C470 140 610 150 720 190C820 150 920 150 1000 180V625H0Z" fill="#b5e09a" />
      <path d="M0 270C160 230 300 260 440 250C600 235 760 270 1000 240V625H0Z" fill="#9bd47c" />
      <path d="M0 330C200 300 420 330 620 310C780 296 900 320 1000 300V625H0Z" fill="#8ccf6a" />

      {/* river under the bridge */}
      <path d="M800 236C830 300 760 360 790 430C815 490 760 560 780 625H860C840 560 895 490 870 430C840 360 910 300 880 236Z" fill="#5fb3e6" />
      <path d="M840 236C866 300 800 360 828 430" fill="none" stroke="#a9dbf6" strokeWidth="6" strokeLinecap="round" />

      {/* path joining the four places */}
      <path
        d="M160 430C250 410 290 250 400 236C500 224 520 420 640 452C730 476 760 250 850 236"
        fill="none"
        stroke="#ecd9a8"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M160 430C250 410 290 250 400 236C500 224 520 420 640 452C730 476 760 250 850 236"
        fill="none"
        stroke="#d9bf80"
        strokeWidth="4"
        strokeDasharray="2 18"
        strokeLinecap="round"
      />

      <NumberHill />
      <CountingOrchard />
      <ShapeGarden />
      <AdditionBridge />

      {/* small bushes for texture */}
      {[
        [60, 560],
        [300, 590],
        [520, 560],
        [960, 540],
        [700, 600],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x - 14} cy={y} r="16" fill="#6dbb4f" />
          <circle cx={x + 10} cy={y - 4} r="20" fill="#7cc55c" />
        </g>
      ))}
    </svg>
  )
}

function Cloud({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#ffffff">
      <ellipse cx="0" cy="10" rx="56" ry="20" />
      <circle cx="-18" cy="0" r="22" />
      <circle cx="16" cy="-6" r="28" />
    </g>
  )
}

function NumberHill() {
  return (
    <g>
      <ellipse cx="160" cy="400" rx="130" ry="70" fill="#6fbf52" />
      <path d="M30 400C60 330 260 330 290 400Z" fill="#7fca60" />
      {/* flag */}
      <rect x="156" y="276" width="6" height="74" rx="3" fill="#6b4a2b" />
      <path d="M162 280L204 294L162 308Z" fill="#e0453a" />
      {/* signpost with numbers */}
      <rect x="216" y="352" width="8" height="46" rx="3" fill="#6b4a2b" />
      <rect x="180" y="330" width="82" height="34" rx="8" fill="#f3d9a4" stroke="#a0673a" strokeWidth="4" />
      <text x="221" y="356" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="24" fill="#7a4a26">
        1 2 3
      </text>
    </g>
  )
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-8" y="10" width="16" height="44" rx="5" fill="#8a5a33" />
      <circle cx="0" cy="-6" r="40" fill="#43a35c" />
      <circle cx="-14" cy="-16" r="18" fill="#56b46e" />
      {[
        [-18, 4],
        [14, -18],
        [18, 10],
        [-4, -28],
      ].map(([ax, ay]) => (
        <circle key={`${ax}${ay}`} cx={ax} cy={ay} r="7" fill="#e0453a" />
      ))}
    </g>
  )
}

function CountingOrchard() {
  return (
    <g>
      <ellipse cx="400" cy="232" rx="120" ry="22" fill="#7cc55c" />
      <Tree x={340} y={176} scale={0.85} />
      <Tree x={460} y={176} scale={0.85} />
      <Tree x={400} y={160} />
      {/* basket of apples */}
      <path d="M432 214H480L472 240H440Z" fill="#c98a55" />
      <circle cx="446" cy="212" r="7" fill="#e0453a" />
      <circle cx="460" cy="208" r="7" fill="#e0453a" />
      <circle cx="472" cy="213" r="7" fill="#c4352c" />
    </g>
  )
}

function ShapeGarden() {
  return (
    <g>
      <ellipse cx="640" cy="440" rx="140" ry="30" fill="#7cc55c" />
      {/* triangle tree */}
      <rect x="560" y="420" width="10" height="24" fill="#8a5a33" />
      <path d="M565 330L605 424H525Z" fill="#2f8a4c" />
      {/* round bush */}
      <circle cx="640" cy="400" r="40" fill="#3fa462" />
      <circle cx="628" cy="388" r="14" fill="#56b46e" />
      {/* square hedge */}
      <rect x="688" y="372" width="66" height="66" rx="6" fill="#2b7d48" />
      <rect x="696" y="380" width="22" height="22" rx="4" fill="#3fa462" />
      {/* flowers */}
      {[595, 615, 672, 770].map((x) => (
        <g key={x}>
          <circle cx={x} cy="452" r="7" fill="#ec6ba0" />
          <circle cx={x} cy="452" r="3" fill="#f6c445" />
        </g>
      ))}
    </g>
  )
}

function AdditionBridge() {
  return (
    <g>
      {/* bridge deck and arch */}
      <path d="M760 250C790 196 910 196 940 250V262H760Z" fill="#a0673a" />
      <path d="M786 262C800 228 900 228 914 262Z" fill="#5fb3e6" />
      <rect x="754" y="236" width="192" height="12" rx="6" fill="#7a4a26" />
      {[780, 820, 860, 900, 920].map((x) => (
        <rect key={x} x={x - 3} y="214" width="6" height="26" rx="2" fill="#7a4a26" />
      ))}
      <rect x="776" y="212" width="148" height="6" rx="3" fill="#7a4a26" />
      {/* plus sign on a post */}
      <rect x="946" y="170" width="8" height="70" rx="3" fill="#6b4a2b" />
      <circle cx="950" cy="164" r="26" fill="#f6c445" stroke="#d99a0b" strokeWidth="4" />
      <path d="M950 150V178M936 164H964" stroke="#7a4a26" strokeWidth="7" strokeLinecap="round" />
    </g>
  )
}
