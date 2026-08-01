"use client"

import { useEffect } from "react"

export default function SynthContentProtection() {
  useEffect(() => {
    const blockContext = (event: MouseEvent) => {
      if ((event.target as HTMLElement)?.closest(".protected-preview")) event.preventDefault()
    }
    const blockDrag = (event: DragEvent) => {
      if ((event.target as HTMLElement)?.closest(".protected-preview")) event.preventDefault()
    }
    document.addEventListener("contextmenu", blockContext)
    document.addEventListener("dragstart", blockDrag)
    return () => {
      document.removeEventListener("contextmenu", blockContext)
      document.removeEventListener("dragstart", blockDrag)
    }
  }, [])
  return null
}
