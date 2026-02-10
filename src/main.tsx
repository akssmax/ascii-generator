import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { getGeistFontFaceCSS } from "@/lib/geist-fonts"
import "./index.css"
import App from "./App.tsx"

const style = document.createElement("style")
style.textContent = getGeistFontFaceCSS()
document.head.appendChild(style)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
