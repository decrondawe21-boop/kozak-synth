"use client"

import type { ReactNode } from "react"
import { GlitchFx, HoloFx, TiltFx } from "@once-ui-system/core"

export function SynthMotionCard({ children, intensity = 0.45 }: { children: ReactNode; intensity?: number }) {
  return (
    <TiltFx className="synth-tilt" intensity={intensity} reducedMotion="auto" fillWidth>
      <HoloFx
        className="synth-holo"
        reducedMotion="auto"
        shine={{ opacity: 0.38, blending: "screen", filter: "hue-rotate(118deg) saturate(1.4)" }}
        burn={{ opacity: 0.12, blending: "color-dodge" }}
        fillWidth
      >
        {children}
      </HoloFx>
    </TiltFx>
  )
}

export function SynthGlitch({ children }: { children: ReactNode }) {
  return <GlitchFx speed="fast" interval={2600} trigger="hover">{children}</GlitchFx>
}
