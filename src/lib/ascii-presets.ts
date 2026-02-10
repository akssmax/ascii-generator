export const BUILT_IN_ANIMATION_IDS = [
  "bounce",
  "wave",
  "typing",
  "matrix",
  "pulse",
  "glitch",
  "rain",
  "spiral",
  "blink",
  "shake",
  "fadeIn",
  "scramble",
  "neon",
  "float",
  "static",
] as const

export type AnimationPresetId = (typeof BUILT_IN_ANIMATION_IDS)[number]

export type AnimationPreset = {
  id: AnimationPresetId
  name: string
  description: string
  defaultSpeed: number
  defaultChar?: string
}

export const ANIMATION_PRESETS: AnimationPreset[] = [
  { id: "bounce", name: "Bounce", description: "Lines bounce in a wave", defaultSpeed: 400 },
  { id: "wave", name: "Wave", description: "Sine wave motion", defaultSpeed: 80 },
  { id: "typing", name: "Typing", description: "Reveal line by line", defaultSpeed: 100 },
  { id: "matrix", name: "Matrix", description: "Scan-line sweep", defaultSpeed: 60, defaultChar: "01" },
  { id: "pulse", name: "Pulse", description: "Scale and opacity pulse", defaultSpeed: 800 },
  { id: "glitch", name: "Glitch", description: "Per-line jitter", defaultSpeed: 120 },
  { id: "rain", name: "Rain", description: "Vertical drift and fade", defaultSpeed: 50 },
  { id: "spiral", name: "Spiral", description: "Diagonal shimmer", defaultSpeed: 150 },
  { id: "blink", name: "Blink", description: "Lines blink in sequence", defaultSpeed: 200 },
  { id: "shake", name: "Shake", description: "Whole block shakes", defaultSpeed: 100 },
  { id: "fadeIn", name: "Fade In", description: "Lines fade in with stagger", defaultSpeed: 80 },
  { id: "scramble", name: "Scramble", description: "Characters shuffle in place", defaultSpeed: 150 },
  { id: "neon", name: "Neon", description: "Glow pulse on lines", defaultSpeed: 600 },
  { id: "float", name: "Float", description: "Gentle vertical float", defaultSpeed: 300 },
  { id: "static", name: "Static", description: "No animation", defaultSpeed: 400 },
]

export const DEFAULT_TEXT = "ASCII"

// --- Custom presets (user-created, stored in localStorage)
export type CustomPreset = {
  id: string
  name: string
  baseAnimationId: AnimationPresetId
  defaultSpeed: number
}

const CUSTOM_PRESETS_KEY = "ascii-generator-custom-presets"

export function loadCustomPresets(): CustomPreset[] {
  try {
    const raw = localStorage.getItem(CUSTOM_PRESETS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (p): p is CustomPreset =>
        p &&
        typeof p === "object" &&
        typeof (p as CustomPreset).id === "string" &&
        typeof (p as CustomPreset).name === "string" &&
        BUILT_IN_ANIMATION_IDS.includes((p as CustomPreset).baseAnimationId) &&
        typeof (p as CustomPreset).defaultSpeed === "number"
    )
  } catch {
    return []
  }
}

export function saveCustomPresets(presets: CustomPreset[]): void {
  try {
    localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(presets))
  } catch {
    // ignore
  }
}

export function isCustomPresetId(id: string): boolean {
  return typeof id === "string" && id.startsWith("custom-")
}

/** Resolve to a built-in animation id for rendering. Custom presets map to their baseAnimationId. */
export function resolveAnimationId(
  presetId: string,
  customPresets: CustomPreset[]
): AnimationPresetId {
  if (isCustomPresetId(presetId)) {
    const custom = customPresets.find((p) => p.id === presetId)
    if (custom) return custom.baseAnimationId
  }
  if (BUILT_IN_ANIMATION_IDS.includes(presetId as AnimationPresetId)) {
    return presetId as AnimationPresetId
  }
  return "static"
}
