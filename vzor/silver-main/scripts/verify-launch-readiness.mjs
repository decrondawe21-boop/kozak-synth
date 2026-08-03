import { access, readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const requiredFiles = [
  "app/favicon.ico",
  "app/apple-icon.png",
  "public/icons/apple-touch-icon.png",
  "public/icons/favicon-16x16.png",
  "public/icons/favicon-32x32.png",
  "public/icons/icon-192.png",
  "public/icons/icon-512.png",
  "public/icons/icon-maskable-512.png",
]

const failures = []

for (const file of requiredFiles) {
  try {
    await access(join(root, ...file.split("/")))
  } catch {
    failures.push(`missing launch asset: ${file}`)
  }
}

const layout = await readFile(join(root, "app", "layout.tsx"), "utf8")
const themeInit = await readFile(join(root, "components", "once-ui-theme-init.tsx"), "utf8")
const motion = await readFile(join(root, "components", "synth-motion.tsx"), "utf8")
const checkout = await readFile(join(root, "app", "checkout", "page.tsx"), "utf8")

if (layout.includes('import { ThemeInit } from "@once-ui-system/core"')) {
  failures.push("layout still imports the defective package ThemeInit script")
}
if (!layout.includes("<OnceUiThemeInit")) {
  failures.push("layout does not render the local Once UI theme initializer")
}
if (!themeInit.includes('id="theme-init"') || themeInit.includes('ThemeInit.displayName')) {
  failures.push("local theme initializer is missing or contains the known runtime failure")
}
if (motion.includes("HoloFx")) {
  failures.push("semantic card content is still cloned by HoloFx")
}
if (checkout.includes("PAYMENT FLOW NOT CONNECTED")) {
  failures.push("checkout still exposes the obsolete demonstration copy")
}

if (failures.length) {
  throw new Error(`Launch-readiness validation failed:\n- ${failures.join("\n- ")}`)
}

console.log("Verified theme bootstrap, accessible motion, checkout gate and install icons.")
