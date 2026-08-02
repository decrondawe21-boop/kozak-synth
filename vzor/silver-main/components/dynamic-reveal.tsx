import type { ReactNode } from "react"
import { RevealFx } from "@once-ui-system/core/components/RevealFx"

export default function DynamicReveal({
  children,
  className,
  delay = 0,
  translateY = 1,
  speed = "fast",
}: {
  children: ReactNode
  className?: string
  delay?: number
  translateY?: number
  speed?: "slow" | "medium" | "fast" | number
}) {
  return (
    <div className={className}>
      <RevealFx speed={speed} delay={delay} translateY={translateY} revealedByDefault>
        {children}
      </RevealFx>
    </div>
  )
}
