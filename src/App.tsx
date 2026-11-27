import * as React from "react"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { LandingPage } from "./pages/LandingPage"
import { ProcessPage } from "./pages/ProcessPage"
import { ModulesPage } from "./pages/ModulesPage"
import { ProofPage } from "./pages/ProofPage"
import { BookCallPage } from "./pages/BookCallPage"
import type { PageRoute } from "./data/camphorData"

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#/, "")
  if (raw === "/process" || raw === "/modules" || raw === "/proof" || raw === "/book") {
    return raw
  }
  return "/"
}

function getInitialTheme(): "dark" | "light" {
  try {
    const saved = window.localStorage.getItem("camphor-theme")
    if (saved === "light" || saved === "dark") return saved
  } catch {
    // ignore storage access issues
  }
  return "dark"
}

export default function App() {
  const [route, setRoute] = React.useState<PageRoute>(parseHashRoute)
  const [theme, setTheme] = React.useState<"dark" | "light">(getInitialTheme)

  React.useEffect(() => {
    const onHash = () => setRoute(parseHashRoute())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
    try {
      window.localStorage.setItem("camphor-theme", theme)
    } catch {
      // ignore storage access issues
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"))

  const navigate = (next: PageRoute, hash?: string) => {
    setRoute(next)
    window.location.hash = next
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <>
      <Header route={route} theme={theme} onToggleTheme={toggleTheme} onNavigate={navigate} />
      {route === "/" ? <LandingPage theme={theme} onNavigate={navigate} /> : null}
      {route === "/process" ? <ProcessPage onNavigate={navigate} /> : null}
      {route === "/modules" ? <ModulesPage onNavigate={navigate} /> : null}
      {route === "/proof" ? <ProofPage onNavigate={navigate} /> : null}
      {route === "/book" ? <BookCallPage /> : null}
      <Footer onNavigate={navigate} />
    </>
  )
}
