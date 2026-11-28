import * as React from "react"
import {
  CAMPHOR_MEADOW,
  CAMPHOR_MEADOW_LIGHT,
  CAMPHOR_PANEL_MEADOW,
  CAMPHOR_PANEL_MEADOW_LIGHT,
  CARD_LAYER,
  CTA_LAYERS,
  Coneflower,
  HERO_LAYERS,
  ART_LAYER,
  MeadowCanvas,
  ModuleIllustration,
} from "../components/MeadowCanvas"
import { CamphorPlume, SmokeCanvas } from "../components/SmokeCanvas"
import { FAQ_ITEMS, MODULE_CATEGORIES, type PageRoute } from "../data/camphorData"

// Switch to "meadow" anytime to roll back to the flower meadow visuals
const HERO_VISUAL: "smoke" | "meadow" = "smoke"

type LandingPageProps = {
  theme: "dark" | "light"
  onNavigate: (route: PageRoute) => void
}

export function LandingPage({ theme, onNavigate }: LandingPageProps) {
  const meadowColors = theme === "light" ? CAMPHOR_MEADOW_LIGHT : CAMPHOR_MEADOW
  const panelMeadowColors = theme === "light" ? CAMPHOR_PANEL_MEADOW_LIGHT : CAMPHOR_PANEL_MEADOW
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const [activeTab, setActiveTab] = React.useState(0)
  const [faqOpen, setFaqOpen] = React.useState<number | null>(0)

  const onHeroMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--cm-px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    el.style.setProperty("--cm-py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }

  const onHeroLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty("--cm-px", "0")
    el.style.setProperty("--cm-py", "0")
  }

  const currentModule = MODULE_CATEGORIES[activeTab] ?? MODULE_CATEGORIES[0]

  return (
    <main>
      <section className="cm-hero" aria-label="Introduction">
        <div className="cm-wrap">
          <div
            ref={stageRef}
            className="cm-stage"
            onPointerMove={onHeroMove}
            onPointerLeave={onHeroLeave}
          >
            {HERO_VISUAL === "smoke" ? (
              <SmokeCanvas className="cm-layer cm-l1" variant="hero" theme={theme} />
            ) : (
              <>
                <MeadowCanvas className="cm-layer cm-l0" layer={HERO_LAYERS[0]} seed={11} colors={meadowColors} />
                <MeadowCanvas className="cm-layer cm-l1" layer={HERO_LAYERS[1]} seed={23} colors={meadowColors} />
                <MeadowCanvas className="cm-layer cm-l2" layer={HERO_LAYERS[2]} seed={37} colors={meadowColors} />
              </>
            )}
            <div className="cm-herocopy">
              <h1 className="cm-h1">Execution first consulting for MSMEs and SMBs</h1>
              <button
                type="button"
                className="cm-btn cm-btn--lg"
                onClick={() => onNavigate("/book")}
              >
                Book a free 1-1 call
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="cm-sec" aria-labelledby="cm-what-heading">
        <div className="cm-wrap cm-statement-grid">
          <div>
            <h2 id="cm-what-heading" className="cm-h2">
              Operations fail in the gaps between WhatsApp and paper
            </h2>
            <div className="cm-statement-actions">
              <button
                type="button"
                className="cm-btn cm-btn--secondary"
                onClick={() => onNavigate("/process")}
              >
                See how we work
              </button>
              <button
                type="button"
                className="cm-btn cm-btn--outline"
                onClick={() => onNavigate("/proof")}
              >
                View Client Zero proof
              </button>
            </div>
          </div>
          <p className="cm-lead-copy">
            Camphor embeds forward deployed engineers inside growing businesses to find where cash, stock, and customer orders leak, then deploys working systems directly on the floor.
          </p>
        </div>
      </section>

      <section className="cm-sec cm-sec--tight" aria-label="Service model">
        <div className="cm-wrap cm-offer-grid">
          <div className="cm-bloom-panel">
            <h3 className="cm-h3">A productised service, not a universal product</h3>
            {HERO_VISUAL === "smoke" ? (
              <>
                <CamphorPlume theme={theme} className="cm-flower" />
                <SmokeCanvas className="cm-cardmeadow" variant="card" theme={theme} />
              </>
            ) : (
              <>
                <Coneflower className="cm-flower" />
                <MeadowCanvas
                  className="cm-cardmeadow"
                  layer={CARD_LAYER}
                  seed={41}
                  colors={panelMeadowColors}
                />
              </>
            )}
            <p>
              Every engagement starts on the floor with a fixed-fee audit before any module is configured or deployed.
            </p>
          </div>
          <div className="cm-offer-list">
            <div className="cm-offer-item">
              <h3>Operations audit</h3>
              <p>
                A fixed-fee walkthrough on site to map where cash, stock, and orders depend on memory or informal messages, ranked by rupee impact.
              </p>
            </div>
            <div className="cm-offer-item">
              <h3>Configured module</h3>
              <p>
                Pre-built operational modules tailored to your highest-ranked leakage point and deployed with your team in weeks.
              </p>
            </div>
            <div className="cm-offer-item">
              <h3>Ongoing retainer</h3>
              <p>
                Monthly leakage tracking, adoption monitoring, and quarterly expansion into the next bottleneck on your floor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cm-sec" aria-labelledby="cm-library-heading">
        <div className="cm-wrap cm-uc">
          <div>
            <h2 id="cm-library-heading" className="cm-h2">
              Four categories cover most operational leakage
            </h2>
            <div className="cm-tabs" role="tablist" aria-label="Module categories">
              {MODULE_CATEGORIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  className="cm-tab"
                  onClick={() => setActiveTab(idx)}
                >
                  <span className="cm-tabt">{item.title}</span>
                  <span className="cm-tabbar" />
                </button>
              ))}
            </div>
          </div>
          <article className="cm-panel" role="tabpanel">
            <div className="cm-panel-copy">
              <h3>{currentModule.systemName}</h3>
              <p>{currentModule.description}</p>
              <a
                href="#/modules"
                className="cm-panel-link"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate("/modules")
                }}
              >
                Explore all modules
              </a>
            </div>
            <div className="cm-artbox">
              <ModuleIllustration kind={currentModule.id} theme={theme} />
              {HERO_VISUAL === "smoke" ? (
                <SmokeCanvas className="cm-artmeadow" variant="panel" theme={theme} />
              ) : (
                <MeadowCanvas
                  className="cm-artmeadow"
                  layer={ART_LAYER}
                  seed={61 + activeTab}
                  colors={panelMeadowColors}
                />
              )}
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="cm-sec" aria-labelledby="cm-faq-heading">
        <div className="cm-wrap cm-faq">
          <div>
            <h2 id="cm-faq-heading" className="cm-h2">
              Frequently asked questions
            </h2>
          </div>
          <div>
            {FAQ_ITEMS.map((item, i) => {
              const open = faqOpen === i
              return (
                <div key={item.q} className="cm-qa">
                  <h3>
                    <button
                      type="button"
                      className="cm-q"
                      aria-expanded={open}
                      aria-controls={"cm-faq-a-" + i}
                      onClick={() => setFaqOpen(open ? null : i)}
                    >
                      <span>{item.q}</span>
                      <span className="cm-plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={"cm-faq-a-" + i}
                    className="cm-a"
                    data-open={open ? "true" : "false"}
                    aria-hidden={!open}
                  >
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cm-sec cm-sec--tight" aria-label="Book a consultation">
        <div className="cm-wrap">
          <div className="cm-joinbox">
            {HERO_VISUAL === "smoke" ? (
              <SmokeCanvas className="cm-layer" variant="cta" theme={theme} />
            ) : (
              <>
                <MeadowCanvas className="cm-layer" layer={CTA_LAYERS[0]} seed={71} colors={meadowColors} />
                <MeadowCanvas className="cm-layer" layer={CTA_LAYERS[1]} seed={83} colors={meadowColors} />
                <MeadowCanvas className="cm-layer" layer={CTA_LAYERS[2]} seed={97} colors={meadowColors} />
              </>
            )}
            <div className="cm-joincopy">
              <h2 className="cm-h2">Start with a 30-minute walkthrough</h2>
              <p>
                Tell us where cash, stock, or enquiries feel messy today and we will map out the first steps together.
              </p>
              <button
                type="button"
                className="cm-btn cm-btn--lg"
                onClick={() => onNavigate("/book")}
              >
                Book a free 1-1 call
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
