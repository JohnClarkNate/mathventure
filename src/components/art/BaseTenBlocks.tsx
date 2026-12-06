interface BaseTenBlocksProps {
  count: number
  className?: string
}

const CELL = 7 // height of one unit
const ROD_W = 12
const GAP = 4

/**
 * A number as base-ten blocks: one rod per ten (10 joined units) and a column
 * of single cubes for the ones. Decorative; the parent gives the number in text.
 */
export function BaseTenBlocks({ count, className = 'h-24 w-auto sm:h-28' }: BaseTenBlocksProps) {
  const tens = Math.floor(count / 10)
  const ones = count % 10
  const height = CELL * 10
  const width = tens * (ROD_W + GAP) + (ones > 0 ? ROD_W : 0) || ROD_W

  return (
    <svg viewBox={`-2 -2 ${width + 4} ${height + 4}`} className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: tens }, (_, t) => {
        const x = t * (ROD_W + GAP)
        return (
          <g key={`t${t}`}>
            <rect x={x} y={0} width={ROD_W} height={height} rx={2} fill="#5b7fb8" stroke="#3f5f94" strokeWidth={1.5} />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={x} x2={x + ROD_W} y1={(i + 1) * CELL} y2={(i + 1) * CELL} stroke="#3f5f94" strokeWidth={1} />
            ))}
          </g>
        )
      })}
      {Array.from({ length: ones }, (_, i) => (
        <rect
          key={`o${i}`}
          x={tens * (ROD_W + GAP)}
          y={height - (i + 1) * CELL + 0.75}
          width={ROD_W}
          height={CELL - 1.5}
          rx={1.5}
          fill="#dd9461"
          stroke="#b5713f"
          strokeWidth={1.2}
        />
      ))}
    </svg>
  )
}
