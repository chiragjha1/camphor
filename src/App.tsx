import * as React from "react"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { LandingPage } from "./pages/LandingPage"
import { ProcessPage } from "./pages/ProcessPage"
import { ModulesPage } from "./pages/ModulesPage"
import { ProofPage } from "./pages/ProofPage"
import { BookCallPage } from "./pages/BookCallPage"
import type { PageRoute } from "./data/camphorData"
import { ROUTE_SEO } from "./data/seoData"

function parsePathRoute(): PageRoute {
  if (typeof window === "undefined") return "/"
  const path = window.location.pathname.replace(/\/+$/, "") || "/"
  if (path === "/process" || path === "/modules" || path === "/proof" || path === "/book") {
    return path
  }
  return "/"
}

function getInitialTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark"
  try {
    const saved = window.localStorage.getItem("camphor-theme")
    if (saved === "light" || saved === "dark") return saved
  } catch {
    // ignore storage access issues
  }
  return "dark"
}

export default function App({ initialRoute }: { initialRoute?: PageRoute }) {
  const [route, setRoute] = React.useState<PageRoute>(() => initialRoute ?? parsePathRoute())
  const [theme, setTheme] = React.useState<"dark" | "light">(getInitialTheme)

  React.useEffect(() => {
    const onPop = () => setRoute(parsePathRoute())
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  React.useEffect(() => {
    const seo = ROUTE_SEO[route]
    document.title = seo.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute("content", seo.description)
    const canonEl = document.querySelector('link[rel="canonical"]')
    if (canonEl) canonEl.setAttribute("href", seo.canonical)
  }, [route])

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
    const targetUrl = hash ? next + "#" + hash : next
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, "", targetUrl)
    }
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
