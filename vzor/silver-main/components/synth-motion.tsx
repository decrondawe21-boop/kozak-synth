"use client"

import type { ReactNode } from "react"
import type { PointerEvent } from "react"
import { GlitchFx, TiltFx } from "@once-ui-system/core"

function AccessibleHoloSurface({ children }: { children: ReactNode }) {
  const updateHighlight = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    event.currentTarget.style.setProperty("--holo-x", `${x.toFixed(1)}%`)
    event.currentTarget.style.setProperty("--holo-y", `${y.toFixed(1)}%`)
  }

  const resetHighlight = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--holo-x", "50%")
    event.currentTarget.style.setProperty("--holo-y", "50%")
  }

  return (
    <div
      className="synth-holo synth-holo-accessible"
      onPointerMove={updateHighlight}
      onPointerLeave={resetHighlight}
    >
      <div className="synth-holo-content">{children}</div>
      <span className="synth-holo-burn" aria-hidden="true" />
      <span className="synth-holo-shine" aria-hidden="true" />
    </div>
  )
}

export function SynthMotionCard({ children, intensity = 0.45 }: { children: ReactNode; intensity?: number }) {
  return (
    <TiltFx className="synth-tilt" intensity={intensity} reducedMotion="auto" fillWidth>
      <AccessibleHoloSurface>{children}</AccessibleHoloSurface>
    </TiltFx>
  )
}

export function SynthGlitch({ children }: { children: ReactNode }) {
  return <GlitchFx speed="fast" interval={2600} trigger="hover">{children}</GlitchFx>
}
