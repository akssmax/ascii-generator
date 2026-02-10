"use client"

import { useCallback, useRef, useState } from "react"

const COLS = 60
const ROWS = 20
const DEFAULT_CHAR = " "

const PALETTE = " .:-=+*#%@" + "0123456789" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "@#$%&*"

function stringToGrid(s: string): string[][] {
  const lines = s.split("\n")
  const grid: string[][] = []
  for (let r = 0; r < ROWS; r++) {
    const row = lines[r] ?? ""
    const arr: string[] = []
    for (let c = 0; c < COLS; c++) {
      arr.push(row[c] ?? DEFAULT_CHAR)
    }
    grid.push(arr)
  }
  return grid
}

function gridToString(grid: string[][]): string {
  return grid.map((row) => row.join("")).join("\n")
}

type AsciiDrawCanvasProps = {
  value: string
  onChange: (value: string) => void
}

export function AsciiDrawCanvas({ value, onChange }: AsciiDrawCanvasProps) {
  const grid = stringToGrid(value || "")
  const [brush, setBrush] = useState("#")
  const [isDrawing, setIsDrawing] = useState(false)
  const lastCell = useRef<{ r: number; c: number } | null>(null)

  const setCell = useCallback(
    (r: number, c: number, char: string) => {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return
      const next = grid.map((row) => [...row])
      next[r][c] = char
      onChange(gridToString(next))
    },
    [grid, onChange]
  )

  const handlePointer = useCallback(
    (r: number, c: number, down: boolean) => {
      if (down) {
        setIsDrawing(true)
        lastCell.current = { r, c }
        setCell(r, c, brush)
      } else {
        setIsDrawing(false)
        lastCell.current = null
      }
    },
    [brush, setCell]
  )

  const handleMove = useCallback(
    (r: number, c: number) => {
      if (!isDrawing) return
      const last = lastCell.current
      if (last && (last.r !== r || last.c !== c)) {
        setCell(r, c, brush)
        lastCell.current = { r, c }
      }
    },
    [isDrawing, brush, setCell]
  )

  const clear = useCallback(() => {
    const empty = grid.map((row) => row.map(() => DEFAULT_CHAR))
    onChange(gridToString(empty))
  }, [onChange])

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          Brush:
        </span>
        <input
          type="text"
          value={brush}
          onChange={(e) => setBrush((e.target.value || DEFAULT_CHAR)[0])}
          maxLength={1}
          className="h-8 w-10 rounded border border-input bg-background text-center font-mono text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <span className="text-xs text-muted-foreground">or pick:</span>
        <div className="flex flex-wrap gap-1">
          {PALETTE.split("").map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setBrush(ch)}
              className={`h-7 w-7 rounded border font-mono text-xs ${
                brush === ch
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-background hover:bg-muted"
              }`}
            >
              {ch === " " ? "·" : ch}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={clear}
          className="ml-2 rounded border border-input bg-background px-2 py-1 text-xs hover:bg-muted"
        >
          Clear
        </button>
      </div>
      <div
        className="inline-block rounded border border-input bg-background p-1 font-mono text-[10px] leading-none"
        style={{ fontVariantLigatures: "none" }}
        onPointerLeave={() => setIsDrawing(false)}
      >
        {grid.map((row, r) => (
          <div key={r} className="flex">
            {row.map((ch, c) => (
              <span
                key={c}
                className="inline-block h-3 w-2 cursor-crosshair select-none border border-transparent hover:border-muted-foreground/30 hover:bg-muted/50"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId)
                  handlePointer(r, c, true)
                }}
                onPointerUp={(e) => {
                  e.currentTarget.releasePointerCapture(e.pointerId)
                  handlePointer(r, c, false)
                }}
                onPointerMove={() => handleMove(r, c)}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export const DEFAULT_DRAW_ART = gridToString(
  Array(ROWS)
    .fill(null)
    .map(() => Array(COLS).fill(DEFAULT_CHAR))
)
