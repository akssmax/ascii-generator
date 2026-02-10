/**
 * 5×7 block font. Each character is 7 rows × 5 columns.
 * "1" = filled, "0" = empty. Rows are strings of length 5.
 */
type BlockChar = readonly [string, string, string, string, string, string, string]

const HEIGHT = 7

const SPACE: BlockChar = [
  "00000",
  "00000",
  "00000",
  "00000",
  "00000",
  "00000",
  "00000",
]

const BLOCK_FONT: Record<string, BlockChar> = {
  " ": SPACE,
  "0": [
    "01110",
    "10001",
    "10011",
    "10101",
    "11001",
    "10001",
    "01110",
  ],
  "1": [
    "00100",
    "01100",
    "00100",
    "00100",
    "00100",
    "00100",
    "01110",
  ],
  "2": [
    "01110",
    "10001",
    "00001",
    "00110",
    "01000",
    "10000",
    "11111",
  ],
  "3": [
    "11111",
    "00001",
    "00010",
    "00110",
    "00001",
    "10001",
    "01110",
  ],
  "4": [
    "00010",
    "00110",
    "01010",
    "10010",
    "11111",
    "00010",
    "00010",
  ],
  "5": [
    "11111",
    "10000",
    "11110",
    "00001",
    "00001",
    "10001",
    "01110",
  ],
  "6": [
    "00110",
    "01000",
    "10000",
    "11110",
    "10001",
    "10001",
    "01110",
  ],
  "7": [
    "11111",
    "00001",
    "00010",
    "00100",
    "01000",
    "01000",
    "01000",
  ],
  "8": [
    "01110",
    "10001",
    "10001",
    "01110",
    "10001",
    "10001",
    "01110",
  ],
  "9": [
    "01110",
    "10001",
    "10001",
    "01111",
    "00001",
    "00010",
    "01100",
  ],
  A: [
    "00100",
    "01010",
    "10001",
    "10001",
    "11111",
    "10001",
    "10001",
  ],
  B: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10001",
    "10001",
    "11110",
  ],
  C: [
    "01110",
    "10001",
    "10000",
    "10000",
    "10000",
    "10001",
    "01110",
  ],
  D: [
    "11110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "11110",
  ],
  E: [
    "11111",
    "10000",
    "10000",
    "11110",
    "10000",
    "10000",
    "11111",
  ],
  F: [
    "11111",
    "10000",
    "10000",
    "11110",
    "10000",
    "10000",
    "10000",
  ],
  G: [
    "01110",
    "10001",
    "10000",
    "10111",
    "10001",
    "10001",
    "01111",
  ],
  H: [
    "10001",
    "10001",
    "10001",
    "11111",
    "10001",
    "10001",
    "10001",
  ],
  I: [
    "01110",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
    "01110",
  ],
  J: [
    "00111",
    "00010",
    "00010",
    "00010",
    "00010",
    "10010",
    "01100",
  ],
  K: [
    "10001",
    "10010",
    "10100",
    "11000",
    "10100",
    "10010",
    "10001",
  ],
  L: [
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "11111",
  ],
  M: [
    "10001",
    "11011",
    "10101",
    "10001",
    "10001",
    "10001",
    "10001",
  ],
  N: [
    "10001",
    "11001",
    "10101",
    "10011",
    "10001",
    "10001",
    "10001",
  ],
  O: [
    "01110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  P: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10000",
    "10000",
    "10000",
  ],
  Q: [
    "01110",
    "10001",
    "10001",
    "10001",
    "10101",
    "10010",
    "01101",
  ],
  R: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10010",
    "10001",
    "10001",
  ],
  S: [
    "01111",
    "10000",
    "10000",
    "01110",
    "00001",
    "00001",
    "11110",
  ],
  T: [
    "11111",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
  ],
  U: [
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  V: [
    "10001",
    "10001",
    "10001",
    "10001",
    "01010",
    "01010",
    "00100",
  ],
  W: [
    "10001",
    "10001",
    "10001",
    "10101",
    "10101",
    "11011",
    "10001",
  ],
  X: [
    "10001",
    "10001",
    "01010",
    "00100",
    "01010",
    "10001",
    "10001",
  ],
  Y: [
    "10001",
    "10001",
    "01010",
    "00100",
    "00100",
    "00100",
    "00100",
  ],
  Z: [
    "11111",
    "00001",
    "00010",
    "00100",
    "01000",
    "10000",
    "11111",
  ],
  ".": [
    "00000",
    "00000",
    "00000",
    "00000",
    "00000",
    "01100",
    "01100",
  ],
  "x": [
    "00000",
    "10001",
    "01010",
    "00100",
    "01010",
    "10001",
    "00000",
  ],
}

function getBlockChar(c: string): BlockChar {
  const upper = c.toUpperCase()
  if (BLOCK_FONT[c] !== undefined) return BLOCK_FONT[c]
  if (BLOCK_FONT[upper] !== undefined) return BLOCK_FONT[upper]
  return SPACE
}

export type BlockAsciiScale = "L" | "M" | "H"

/**
 * Convert a single row string (e.g. "10101") to display string using `fill` char.
 * scale: L = 1x, M = double width, H = double width (we double height by repeating lines in the main loop).
 */
function rowToDisplayRow(row: string, fill: string, scale: BlockAsciiScale): string {
  const out: string[] = []
  for (let i = 0; i < row.length; i++) {
    const ch = row[i] === "1" ? fill : " "
    if (scale === "M" || scale === "H") {
      out.push(ch, ch)
    } else {
      out.push(ch)
    }
  }
  return out.join("")
}

/**
 * Convert text to block-letter ASCII art.
 * - char: character used for "on" pixels (default "#").
 * - scale: L = 5×7, M = double width 5×7, H = double width and double height 5×7.
 */
export function textToBlockAscii(
  text: string,
  options?: { char?: string; scale?: BlockAsciiScale }
): string {
  const fill = options?.char ?? "#"
  const scale = options?.scale ?? "L"
  const lines: string[] = []
  const letterSpacing = scale === "L" ? " " : "  "

  for (let row = 0; row < HEIGHT; row++) {
    const rowParts: string[] = []
    for (let i = 0; i < text.length; i++) {
      const block = getBlockChar(text[i])
      const rowStr = rowToDisplayRow(block[row], fill, scale)
      rowParts.push(rowStr)
    }
    const line = rowParts.join(letterSpacing)
    lines.push(line)
    if (scale === "H") lines.push(line) // double height
  }

  return lines.join("\n")
}
