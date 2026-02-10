"use client"

import { useMemo } from "react"
import { useAnimationEngine } from "@/hooks/use-animation-engine"
import type { AnimationPresetId } from "@/lib/ascii-presets"
import type { Fps } from "@/hooks/use-animation-engine"

export type ColorCycleMode = "off" | "rainbow" | "wave"

type AsciiCanvasProps = {
  asciiArt: string
  presetId: AnimationPresetId
  speed: number
  colorCycle?: ColorCycleMode
  fps?: Fps
}

const preBaseClass =
  "font-mono whitespace-pre text-left leading-tight text-cyan-400/90 dark:text-cyan-400/90 text-[10px] sm:text-xs select-none"
const preStyle = { fontVariantLigatures: "none" as const }

const TAU = 2 * Math.PI

function getLineStyle(
  presetId: AnimationPresetId,
  t: number,
  i: number,
  n: number,
  speed: number
): React.CSSProperties {
  const period = Math.max(0.2, speed / 1000)
  const period2 = period * 2
  switch (presetId) {
    case "bounce": {
      const y = -6 * Math.sin((TAU * t) / period2 + i * 0.04)
      return { transform: `translateY(${y}px)` }
    }
    case "wave": {
      const phase = (i / n) * period
      const x = 3 * Math.sin((TAU * t) / period2 + phase) - Math.sin((TAU * t) / period2 * 1.5 + phase)
      return { transform: `translateX(${x}px)` }
    }
    case "glitch": {
      const phase = (i % 5) * 0.08
      const x = 3 * Math.sin((TAU * t) / (period * 0.6) + phase) - 4 * Math.sin((TAU * t) / (period * 0.6) * 1.2 + phase)
      return { transform: `translateX(${x}px)` }
    }
    case "rain": {
      const phase = (i % 6) * 0.12
      const y = 2 * Math.sin((TAU * t) / Math.max(1.5, speed / 80) + phase)
      const opacity = 0.85 + 0.15 * Math.sin((TAU * t) / Math.max(1.5, speed / 80) + phase)
      return { transform: `translateY(${y}px)`, opacity }
    }
    case "blink": {
      const phase = (i % 6) * 0.1
      const opacity = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin((TAU * t) / (period * 1.5) + phase))
      return { opacity }
    }
    case "pulse": {
      const phase = (i % 8) * 0.05
      const opacity = 0.7 + 0.3 * (0.5 + 0.5 * Math.sin((TAU * t) / (period * 1.2) + phase))
      return { opacity }
    }
    case "scramble": {
      const phase = (i % 4) * 0.06
      const x = ((i % 3) * 4 - 4) * Math.sin((TAU * t) / (period * 0.8) + phase)
      return { transform: `translateX(${x}px)` }
    }
    case "neon": {
      const phase = (i % 6) * 0.07
      const opacity = 0.6 + 0.4 * (0.5 + 0.5 * Math.sin((TAU * t) / period + phase))
      return { opacity }
    }
    case "fadeIn": {
      const stagger = Math.max(0.03, speed / 2000)
      const lineDelay = stagger * n + 1.5
      const cycle = period * 2 + 1.5
      const localT = (t % cycle)
      const fadeStart = i * stagger
      const fadeEnd = fadeStart + period * 0.5
      let opacity = 0
      if (localT >= fadeStart && localT <= fadeEnd) opacity = (localT - fadeStart) / (fadeEnd - fadeStart)
      else if (localT > fadeEnd && localT < lineDelay) opacity = 1
      return { opacity }
    }
    default:
      return {}
  }
}

function getBlockStyle(
  presetId: AnimationPresetId,
  t: number,
  n: number,
  speed: number
): React.CSSProperties {
  const period = Math.max(0.2, speed / 1000)
  switch (presetId) {
    case "shake": {
      const x = 3 * Math.sin(TAU * t / (period * 0.5)) - 2 * Math.sin(TAU * t / (period * 0.5) * 1.3)
      return { transform: `translateX(${x}px)` }
    }
    case "float": {
      const periodF = Math.max(2, speed / 200)
      const y = -8 * (0.5 + 0.5 * Math.sin((TAU * t) / periodF))
      return { transform: `translateY(${y}px)` }
    }
    case "pulse": {
      const scale = 1 + 0.02 * (0.5 + 0.5 * Math.sin((TAU * t) / period))
      const opacity = 0.92 + 0.08 * (0.5 + 0.5 * Math.sin((TAU * t) / period))
      return { transform: `scale(${scale})`, opacity }
    }
    default:
      return {}
  }
}

function getMatrixOverlayStyle(t: number, speed: number): React.CSSProperties {
  const period = Math.max(2, speed / 50)
  const p = (t % period) / period
  return { top: `${p * 140 - 20}%` }
}

function getSpiralOverlayStyle(t: number, speed: number): React.CSSProperties {
  const periodS = Math.max(3, speed / 40)
  const p = (t % periodS) / periodS
  const x = -50 + p * 50
  const y = -50 + p * 50
  return { transform: `translate(${x}%, ${y}%)` }
}

const lines = (s: string) => s.split("\n")

function EngineBlock({
  asciiArt,
  presetId,
  speed,
  t,
}: {
  asciiArt: string
  presetId: AnimationPresetId
  speed: number
  t: number
}) {
  const lineList = useMemo(() => lines(asciiArt), [asciiArt])
  const n = lineList.length
  const blockStyle = getBlockStyle(presetId, t, n, speed)

  if (presetId === "typing") {
    const lineDelay = Math.max(0.06, speed / 2000)
    const cycle = (n * lineDelay + 1.2)
    const localT = t % cycle
    const visibleCount = Math.min(n, Math.floor(localT / lineDelay))
    const visible = lineList.slice(0, visibleCount).join("\n")
    const cursorOpacity = 0.5 + 0.5 * Math.sin(t * 5)
    return (
      <pre className={preBaseClass} style={preStyle}>
        {visible}
        {visibleCount < n && <span style={{ opacity: cursorOpacity }}>|</span>}
      </pre>
    )
  }

  if (presetId === "matrix") {
    return (
      <div className="relative overflow-hidden">
        <pre className={preBaseClass} style={preStyle}>
          {asciiArt}
        </pre>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent"
          style={{ height: "30%", ...getMatrixOverlayStyle(t, speed) }}
        />
      </div>
    )
  }

  if (presetId === "spiral") {
    return (
      <div className="relative overflow-hidden">
        <pre className={preBaseClass} style={preStyle}>
          {asciiArt}
        </pre>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-400/15 to-transparent w-[200%]"
          style={getSpiralOverlayStyle(t, speed)}
        />
      </div>
    )
  }

  const isPulse = presetId === "pulse"
  const preContent = (
    <pre className={preBaseClass} style={preStyle}>
      {lineList.map((line, i) => (
        <span
          key={i}
          className="block"
          style={getLineStyle(presetId, t, i, n, speed)}
        >
          {line || "\u00A0"}
          {"\n"}
        </span>
      ))}
    </pre>
  )

  if (isPulse) {
    return <div style={blockStyle}>{preContent}</div>
  }

  if (presetId === "shake" || presetId === "float") {
    return (
      <pre className={preBaseClass} style={{ ...preStyle, ...blockStyle }}>
        {asciiArt}
      </pre>
    )
  }

  if (presetId === "neon") {
    return (
      <pre
        className={preBaseClass + " text-cyan-300 dark:text-cyan-300"}
        style={{ ...preStyle, textShadow: "0 0 10px currentColor" }}
      >
        {lineList.map((line, i) => (
          <span
            key={i}
            className="block"
            style={getLineStyle(presetId, t, i, n, speed)}
          >
            {line || "\u00A0"}
            {"\n"}
          </span>
        ))}
      </pre>
    )
  }

  return preContent
}

export function AsciiCanvas({
  asciiArt,
  presetId,
  speed,
  colorCycle = "off",
  fps = 30,
}: AsciiCanvasProps) {
  const t = useAnimationEngine(fps)
  const colorClass =
    colorCycle === "rainbow"
      ? "ascii-color-rainbow"
      : colorCycle === "wave"
        ? "ascii-color-wave"
        : ""

  if (presetId === "static") {
    return (
      <div
        className={`flex justify-center items-center w-full overflow-auto ${colorClass}`}
      >
        <pre className={preBaseClass} style={preStyle}>
          {asciiArt}
        </pre>
      </div>
    )
  }

  return (
    <div
      className={`flex justify-center items-center w-full overflow-auto ${colorClass}`}
    >
      <EngineBlock
        asciiArt={asciiArt}
        presetId={presetId}
        speed={speed}
        t={t}
      />
    </div>
  )
}
