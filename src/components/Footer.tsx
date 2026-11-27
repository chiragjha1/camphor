import type { PageRoute } from "../data/camphorData"

type FooterProps = {
  onNavigate: (route: PageRoute, hash?: string) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="cm-foot">
      <div className="cm-wrap">
        <div className="cm-footgrid">
          <div>
            <a
              href="#/"
              className="cm-brand"
              onClick={(e) => {
                e.preventDefault()
                onNavigate("/")
              }}
            >
              camphor
            </a>
            <p className="cm-tagline">
              Forward deployed execution consulting for MSMEs, mid-market companies, and family-run businesses. Formerly known as crimson.
            </p>
          </div>
          <div className="cm-col">
            <h4>Practice</h4>
            <ul>
              <li>
                <a
                  href="#/process"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate("/process")
                  }}
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#/modules"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate("/modules")
                  }}
                >
                  Modules
                </a>
              </li>
              <li>
                <a
                  href="#/proof"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate("/proof")
                  }}
                >
                  Proof and Client Zero
                </a>
              </li>
            </ul>
          </div>
          <div className="cm-col">
            <h4>Get started</h4>
            <ul>
              <li>
                <a
                  href="#/book"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate("/book")
                  }}
                >
                  Book a free 1-1 call
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate("/", "faq")
                  }}
                >
                  Frequently asked questions
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="cm-word" aria-hidden="true">
          camphor
        </div>
        <div className="cm-bar">
          <span>{new Date().getFullYear()} camphor. All rights reserved.</span>
          <span>Execution consulting for MSMEs and SMBs</span>
        </div>
      </div>
    </footer>
  )
}
