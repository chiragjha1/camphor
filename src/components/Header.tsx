import * as React from "react"
import { NAV_ITEMS, type PageRoute } from "../data/camphorData"

type HeaderProps = {
  route: PageRoute
  onNavigate: (route: PageRoute) => void
}

export function Header({ route, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(target)
  }

  return (
    <header className="cm-nav" data-scrolled={scrolled || menuOpen ? "true" : "false"}>
      <div className="cm-wrap">
        <div className="cm-navin">
          <a href="#/" className="cm-brand" onClick={(e) => go(e, "/")}>
            camphor
          </a>
          <nav className="cm-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={"#" + item.route}
                className="cm-link"
                aria-current={route === item.route ? "page" : undefined}
                onClick={(e) => go(e, item.route)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="cm-navend">
            <a href="#/book" className="cm-btn" onClick={(e) => go(e, "/book")}>
              Book a free 1-1 call
            </a>
            <button
              type="button"
              className="cm-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <nav className="cm-drawer" data-open={menuOpen ? "true" : "false"} aria-label="Mobile" aria-hidden={!menuOpen}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.route}
              href={"#" + item.route}
              aria-current={route === item.route ? "page" : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => go(e, item.route)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#/book"
            aria-current={route === "/book" ? "page" : undefined}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => go(e, "/book")}
          >
            Book a free 1-1 call
          </a>
        </nav>
      </div>
    </header>
  )
}
