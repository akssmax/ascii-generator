/**
 * Character ramp from dark (index 0) to light (last). More chars = finer gradient.
 */
const CHARS = " .:-=+*#%@" // short ramp; could use longer: "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. "

/**
 * Load image from File and convert to ASCII art.
 * @param file - Image file (e.g. from <input type="file">)
 * @param columns - Number of character columns (width). Height is derived to approximate 0.5 aspect (terminal-like).
 * @returns Promise resolving to a single string: newline-separated lines of ASCII art.
 */
export function imageToAscii(file: File, columns: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      try {
        const ascii = renderImageToAscii(img, columns)
        resolve(ascii)
      } catch (e) {
        reject(e)
      } finally {
        URL.revokeObjectURL(url)
      }
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("Failed to load image"))
    }

    img.src = url
  })
}

function renderImageToAscii(img: HTMLImageElement, columns: number): string {
  const aspect = img.height / img.width
  const rows = Math.max(1, Math.round(columns * aspect * 0.5))

  const canvas = document.createElement("canvas")
  canvas.width = columns
  canvas.height = rows
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Could not get canvas 2d context")

  ctx.drawImage(img, 0, 0, columns, rows)
  const data = ctx.getImageData(0, 0, columns, rows)

  const lines: string[] = []
  const len = CHARS.length

  for (let y = 0; y < rows; y++) {
    let line = ""
    for (let x = 0; x < columns; x++) {
      const i = (y * columns + x) * 4
      const r = data.data[i]
      const g = data.data[i + 1]
      const b = data.data[i + 2]
      const gray = 0.299 * r + 0.587 * g + 0.114 * b
      const normalized = Math.min(1, Math.max(0, gray / 255))
      const idx = Math.min(len - 1, Math.floor((1 - normalized) * len))
      line += CHARS[idx]
    }
    lines.push(line)
  }

  return lines.join("\n")
}

export const COLUMNS_BY_QUALITY = { L: 40, M: 80, H: 120 } as const
