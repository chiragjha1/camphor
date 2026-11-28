import { PROCESS_STEPS, type PageRoute } from "../data/camphorData"

type ProcessPageProps = {
  onNavigate: (route: PageRoute) => void
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <main>
      <section className="cm-page-head">
        <div className="cm-wrap">
          <h1 className="cm-h1">One repeatable process for every client</h1>
          <p className="cm-body">
            The audit method stays universal while the deployed module fits the exact bottleneck on your floor.
          </p>
          <div className="cm-statement-actions">
            <button
              type="button"
              className="cm-btn cm-btn--lg"
              onClick={() => onNavigate("/book")}
            >
              Book a free 1-1 call
            </button>
          </div>
        </div>
      </section>

      <section className="cm-sec">
        <div className="cm-wrap">
          <div className="cm-rows">
            {PROCESS_STEPS.map((step) => (
              <article key={step.title} className="cm-row-item">
                <div>
                  <h2>{step.title}</h2>
                </div>
                <div>
                  <p>{step.summary}</p>
                  <ul className="cm-bullets">
                    {step.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
