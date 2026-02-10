import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { AsciiCanvas } from "@/components/ascii-canvas"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Moon, Sun, Monitor, ImageIcon, Type, Plus, Trash2, Pencil } from "lucide-react"
import {
  ANIMATION_PRESETS,
  DEFAULT_TEXT,
  type AnimationPresetId,
  loadCustomPresets,
  saveCustomPresets,
  resolveAnimationId,
  isCustomPresetId,
  type CustomPreset,
} from "@/lib/ascii-presets"
import { textToBlockAscii, type BlockAsciiScale } from "@/lib/ascii-block-font"
import {
  imageToAscii,
  COLUMNS_BY_QUALITY,
} from "@/lib/image-to-ascii"
import { AsciiDrawCanvas, DEFAULT_DRAW_ART } from "@/components/ascii-draw-canvas"
import type { ColorCycleMode } from "@/components/ascii-canvas"
import type { Fps } from "@/hooks/use-animation-engine"

type SourceMode = "text" | "image" | "draw"
type Quality = "L" | "M" | "H"
type PresetId = AnimationPresetId | string

function ThemeToggle() {
  const { setTheme } = useTheme()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="shrink-0">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" />
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <Monitor className="mr-2 h-4 w-4" />
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function applyPreset(
  presetId: PresetId,
  customPresets: CustomPreset[],
  setPresetId: (v: PresetId) => void,
  setSpeed: (v: number) => void,
  setCharSet: (v: string) => void
) {
  setPresetId(presetId)
  if (isCustomPresetId(presetId)) {
    const custom = customPresets.find((p) => p.id === presetId)
    if (custom) {
      setSpeed(custom.defaultSpeed)
      const builtIn = ANIMATION_PRESETS.find((p) => p.id === custom.baseAnimationId)
      if (builtIn?.defaultChar) setCharSet(builtIn.defaultChar)
    }
  } else {
    const builtIn = ANIMATION_PRESETS.find((p) => p.id === presetId)
    if (builtIn) {
      setSpeed(builtIn.defaultSpeed)
      if (builtIn.defaultChar) setCharSet(builtIn.defaultChar)
    }
  }
}

function AppContent() {
  const [mode, setMode] = useState<SourceMode>("text")
  const [text, setText] = useState(DEFAULT_TEXT)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [drawArt, setDrawArt] = useState(DEFAULT_DRAW_ART)
  const [quality, setQuality] = useState<Quality>("M")
  const [asciiArt, setAsciiArt] = useState("")
  const [imageLoading, setImageLoading] = useState(false)
  const [presetId, setPresetId] = useState<PresetId>("pulse")
  const [speed, setSpeed] = useState(400)
  const [charSet, setCharSet] = useState("01")
  const [colorCycle, setColorCycle] = useState<ColorCycleMode>("off")
  const [fps, setFps] = useState<Fps>(30)
  const [customPresets, setCustomPresets] = useState<CustomPreset[]>(() =>
    loadCustomPresets()
  )
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [newPresetName, setNewPresetName] = useState("")
  const [newPresetBase, setNewPresetBase] = useState<AnimationPresetId>("pulse")
  const [newPresetSpeed, setNewPresetSpeed] = useState(400)

  const effectiveAnimationId = resolveAnimationId(presetId, customPresets)
  const showCharSet =
    effectiveAnimationId === "matrix" || effectiveAnimationId === "rain"

  // Compute ASCII art from text (block letters)
  useEffect(() => {
    if (mode !== "text") return
    const raw = text.trim() || "ASCII"
    setAsciiArt(textToBlockAscii(raw, { scale: quality as BlockAsciiScale }))
  }, [mode, text, quality])

  // Draw mode: use drawn art as asciiArt
  useEffect(() => {
    if (mode !== "draw") return
    setAsciiArt(drawArt)
  }, [mode, drawArt])

  // Compute ASCII art from image
  useEffect(() => {
    if (mode !== "image" || !imageFile) {
      if (mode === "image") setAsciiArt("")
      return
    }
    let cancelled = false
    setImageLoading(true)
    imageToAscii(imageFile, COLUMNS_BY_QUALITY[quality])
      .then((result) => {
        if (!cancelled) setAsciiArt(result)
      })
      .catch(() => {
        if (!cancelled) setAsciiArt("")
      })
      .finally(() => {
        if (!cancelled) setImageLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [mode, imageFile, quality])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setImageFile(file ?? null)
  }

  const handleCreatePreset = () => {
    const name = newPresetName.trim() || "My Preset"
    const id = "custom-" + Date.now()
    const custom: CustomPreset = {
      id,
      name,
      baseAnimationId: newPresetBase,
      defaultSpeed: newPresetSpeed,
    }
    const next = [...customPresets, custom]
    setCustomPresets(next)
    saveCustomPresets(next)
    setPresetId(id)
    setSpeed(newPresetSpeed)
    setCreateDialogOpen(false)
    setNewPresetName("")
    setNewPresetBase("pulse")
    setNewPresetSpeed(400)
  }

  const handleDeleteCustom = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    const next = customPresets.filter((p) => p.id !== id)
    setCustomPresets(next)
    saveCustomPresets(next)
    if (presetId === id) {
      setPresetId("pulse")
      setSpeed(400)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border/40 sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight">
            ASCII Animation Generator
          </h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col gap-8 max-w-4xl">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col gap-6">
            {/* Mode: Text, Image, or Draw */}
            <div className="space-y-2">
              <span className="text-sm font-medium text-muted-foreground">
                Source
              </span>
              <div className="flex gap-2">
                <Button
                  variant={mode === "text" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode("text")}
                >
                  <Type className="mr-2 h-4 w-4" />
                  Text
                </Button>
                <Button
                  variant={mode === "image" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode("image")}
                >
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Image
                </Button>
                <Button
                  variant={mode === "draw" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMode("draw")}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Draw
                </Button>
              </div>
            </div>

            {mode === "text" && (
              <label className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Text
                </span>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value.slice(0, 24))}
                  placeholder="Enter text..."
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-lg font-mono outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                  maxLength={24}
                />
              </label>
            )}

            {mode === "image" && (
              <label className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-4 file:py-2 file:text-primary-foreground file:text-sm outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
                />
                {imageFile && (
                  <p className="text-xs text-muted-foreground">
                    {imageFile.name}
                  </p>
                )}
              </label>
            )}

            {mode === "draw" && (
              <div className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Create artwork
                </span>
                <AsciiDrawCanvas value={drawArt} onChange={setDrawArt} />
              </div>
            )}

            {/* L / M / H quality */}
            <div className="space-y-2">
              <span className="text-sm font-medium text-muted-foreground">
                Quality
              </span>
              <div className="flex gap-2">
                {(["L", "M", "H"] as const).map((q) => (
                  <Button
                    key={q}
                    variant={quality === q ? "default" : "outline"}
                    size="sm"
                    onClick={() => setQuality(q)}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Animation preset
                </span>
                <div className="flex gap-2">
                  <Select
                    value={presetId}
                    onValueChange={(v) =>
                      applyPreset(
                        v as PresetId,
                        customPresets,
                        setPresetId,
                        setSpeed,
                        setCharSet
                      )
                    }
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Choose preset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Built-in</SelectLabel>
                        {ANIMATION_PRESETS.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name} — {p.description}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      {customPresets.length > 0 && (
                        <SelectGroup>
                          <SelectLabel>Custom</SelectLabel>
                          {customPresets.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              {c.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      )}
                    </SelectContent>
                  </Select>
                  <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="icon" title="Create custom preset">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create custom preset</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="preset-name">Name</Label>
                          <Input
                            id="preset-name"
                            value={newPresetName}
                            onChange={(e) => setNewPresetName(e.target.value)}
                            placeholder="My Preset"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label>Base animation</Label>
                          <Select
                            value={newPresetBase}
                            onValueChange={(v) =>
                              setNewPresetBase(v as AnimationPresetId)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ANIMATION_PRESETS.map((p) => (
                                <SelectItem key={p.id} value={p.id}>
                                  {p.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Default speed: {newPresetSpeed}ms</Label>
                          <Slider
                            value={[newPresetSpeed]}
                            onValueChange={([v]) => setNewPresetSpeed(v)}
                            min={50}
                            max={1200}
                            step={25}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setCreateDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button onClick={handleCreatePreset}>
                          Create preset
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Speed
                </span>
                <div className="flex items-center gap-3 pt-2">
                  <Slider
                    value={[speed]}
                    onValueChange={([v]) => setSpeed(v)}
                    min={50}
                    max={1200}
                    step={25}
                    className="flex-1"
                  />
                  <span className="text-sm tabular-nums w-12">{speed}ms</span>
                </div>
              </label>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium text-muted-foreground">
                Frame rate
              </span>
              <div className="flex gap-2">
                {([12, 30, 60] as const).map((n) => (
                  <Button
                    key={n}
                    variant={fps === n ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFps(n)}
                  >
                    {n} fps
                  </Button>
                ))}
              </div>
            </div>

            {/* Color cycle: keyboard-style lighting */}
            <div className="space-y-2">
              <span className="text-sm font-medium text-muted-foreground">
                Color cycle
              </span>
              <div className="flex gap-2">
                {(["off", "rainbow", "wave"] as const).map((opt) => (
                  <Button
                    key={opt}
                    variant={colorCycle === opt ? "default" : "outline"}
                    size="sm"
                    onClick={() => setColorCycle(opt)}
                  >
                    {opt === "off" ? "Off" : opt === "rainbow" ? "Rainbow" : "Wave"}
                  </Button>
                ))}
              </div>
            </div>

            {showCharSet && (
              <label className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Character set
                </span>
                <input
                  type="text"
                  value={charSet}
                  onChange={(e) =>
                    setCharSet(e.target.value.slice(0, 20) || "01")
                  }
                  placeholder="01"
                  className="w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </label>
            )}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="rounded-2xl border border-border/60 bg-card p-8 sm:p-12 shadow-sm min-h-[220px] flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + asciiArt.slice(0, 20) + presetId + speed}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full flex justify-center items-center overflow-auto max-h-[60vh]"
            >
              {imageLoading ? (
                <p className="text-muted-foreground text-sm">Converting image…</p>
              ) : asciiArt ? (
                <AsciiCanvas
                  asciiArt={asciiArt}
                  presetId={effectiveAnimationId}
                  speed={speed}
                  colorCycle={colorCycle}
                  fps={fps}
                />
              ) : (
                <p className="text-muted-foreground text-sm">
                  Enter text, upload an image, or draw artwork.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="rounded-xl border border-border/40 bg-muted/30 p-4"
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-2">
            Presets
          </h2>
          <div className="flex flex-wrap gap-2">
            {ANIMATION_PRESETS.map((p) => (
              <Button
                key={p.id}
                variant={presetId === p.id ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  applyPreset(
                    p.id,
                    customPresets,
                    setPresetId,
                    setSpeed,
                    setCharSet
                  )
                }
              >
                {p.name}
              </Button>
            ))}
            {customPresets.map((c) => (
              <Button
                key={c.id}
                variant={presetId === c.id ? "default" : "outline"}
                size="sm"
                className="pr-1"
                onClick={() =>
                  applyPreset(
                    c.id,
                    customPresets,
                    setPresetId,
                    setSpeed,
                    setCharSet
                  )
                }
              >
                <span className="mr-1">{c.name}</span>
                <span
                  role="button"
                  tabIndex={0}
                  className="rounded p-0.5 hover:bg-background/20"
                  onClick={(e) => handleDeleteCustom(e, c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      handleDeleteCustom(e as unknown as React.MouseEvent, c.id)
                    }
                  }}
                  title="Delete preset"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </span>
              </Button>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="ascii-generator-theme">
      <AppContent />
    </ThemeProvider>
  )
}
