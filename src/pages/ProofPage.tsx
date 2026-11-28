import { CLIENT_ZERO_SYSTEMS, type PageRoute } from "../data/camphorData"

type ProofPageProps = {
  onNavigate: (route: PageRoute) => void
}

export function ProofPage({ onNavigate }: ProofPageProps) {
  return (
    <main>
      <section className="cm-page-head">
        <div className="cm-wrap">
          <h1 className="cm-h1">Built inside JBB, our manufacturing client zero</h1>
          <p className="cm-body">
            Camphor started inside an active manufacturing business under our previous name, crimson, solving daily operational leaks on the floor.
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
            {CLIENT_ZERO_SYSTEMS.map((sys) => (
              <article key={sys.name} className="cm-row-item">
                <div>
                  <h2>{sys.name}</h2>
                </div>
                <div>
                  <p>{sys.problem}</p>
                  <p style={{ marginTop: "14px", color: "var(--cm-fg)" }}>{sys.solution}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="cm-table-wrap">
            <h2 className="cm-h2" style={{ marginBottom: "18px" }}>
              Why MSME operations need structure
            </h2>
            <table className="cm-table">
              <thead>
                <tr>
                  <th scope="col">Indicator</th>
                  <th scope="col">Figure</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MSME enterprises in India</td>
                  <td>7.47 Cr</td>
                  <td>PIB, Economic Survey 2025-26</td>
                </tr>
                <tr>
                  <td>Share of national GDP</td>
                  <td>31.1%</td>
                  <td>PIB, Economic Survey 2025-26</td>
                </tr>
                <tr>
                  <td>People employed</td>
                  <td>32.82 Cr</td>
                  <td>PIB, Economic Survey 2025-26</td>
                </tr>
                <tr>
                  <td>Share of national exports</td>
                  <td>48.58%</td>
                  <td>PIB, Economic Survey 2025-26</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cm-sec cm-sec--tight">
        <div className="cm-wrap cm-statement-grid">
          <div>
            <h2 className="cm-h2">Owner-signed baselines before any change</h2>
          </div>
          <div>
            <p className="cm-body">
              Every audit produces a Proof Report where the owner signs off on baseline figures before cutover. Follow-up readings label every figure as measured, sampled, owner-stated, or inferred so nothing is overstated.
            </p>
            <div className="cm-statement-actions">
              <button
                type="button"
                className="cm-btn cm-btn--secondary"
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
