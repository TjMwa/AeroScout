const designTargets = [
  {
    value: '34 min',
    title: 'Maximum endurance',
    note: 'Design target under stated nominal conditions.',
  },
  {
    value: '55 ha',
    title: 'Mapped per battery',
    note: 'Projected at 120 m altitude and 70% overlap.',
  },
  {
    value: '1.65 kg',
    title: 'Maximum takeoff mass',
    note: 'Concept specification; verify against a tested build.',
  },
  {
    value: '2.5 cm/px',
    title: 'Ground sampling distance',
    note: 'Calculated target at 100 m, not a flight-test result.',
  },
]

const workflow = [
  {
    number: 'A',
    title: 'Plan the survey',
    body: 'Set a field, capture goals and overlap before a sortie. Mission planning here is a product direction, not a flight command.',
  },
  {
    number: 'B',
    title: 'Capture consistently',
    body: 'The Aero Scout X concept is designed around repeatable RGB and near-infrared image collection.',
  },
  {
    number: 'C',
    title: 'Review the record',
    body: 'Bring flight notes, imagery and field context together so teams can compare observations over time.',
  },
]

function DroneIllustration() {
  return (
    <div className="hero-figure">
      <svg className="field-graphic" viewBox="0 0 680 520" aria-hidden="true">
        <defs>
          <pattern id="field-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".13" />
          </pattern>
          <linearGradient id="field-wash" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#dce8a3" stopOpacity=".78" />
            <stop offset="1" stopColor="#8eb6a1" stopOpacity=".38" />
          </linearGradient>
        </defs>
        <rect x="34" y="24" width="612" height="468" rx="26" fill="#163a3c" />
        <rect x="34" y="24" width="612" height="468" rx="26" fill="url(#field-grid)" />
        <path d="M63 362 212 309l90 47 125-126 181 29v192H63z" fill="url(#field-wash)" opacity=".86" />
        <path d="m75 396 145-51m-125 75 153-55m-119 88 151-56m28-84 74 40m-41-70 74 39m-42-68 73 39m-43-70 74 40m-38-70 71 38m-39-70 72 39"
          fill="none" stroke="#f0edcf" strokeOpacity=".38" strokeWidth="2" />
        <path d="M115 170c102-89 191-59 258 11s127 92 218 5" fill="none" stroke="#d7e87d" strokeDasharray="5 9" strokeWidth="2" />
        <circle cx="115" cy="170" r="6" fill="#d7e87d" />
        <circle cx="591" cy="186" r="6" fill="#d7e87d" />
        <g transform="translate(356 215)">
          <path d="M-126-60-33-13m159-47L33-13M-126 60-33 13m159 47L33 13" fill="none" stroke="#e8ecdc" strokeLinecap="round" strokeWidth="12" />
          <path d="M-39-16 0-27l39 11 8 25-8 18L0 34l-39-18-8-18z" fill="#e2e8d4" />
          <path d="M-7 32h14l12 35h-38z" fill="#b9cf79" />
          <path d="M-147-70h42m210 0h42m-294 140h42m210 0h42" fill="none" stroke="#d7e87d" strokeLinecap="round" strokeWidth="5" />
          <ellipse cx="-126" cy="-60" rx="32" ry="7" fill="none" stroke="#d7e87d" strokeOpacity=".78" strokeWidth="3" />
          <ellipse cx="126" cy="-60" rx="32" ry="7" fill="none" stroke="#d7e87d" strokeOpacity=".78" strokeWidth="3" />
          <ellipse cx="-126" cy="60" rx="32" ry="7" fill="none" stroke="#d7e87d" strokeOpacity=".78" strokeWidth="3" />
          <ellipse cx="126" cy="60" rx="32" ry="7" fill="none" stroke="#d7e87d" strokeOpacity=".78" strokeWidth="3" />
        </g>
        <g fill="#e7eddb" fontFamily="sans-serif" fontSize="11">
          <text x="66" y="62">FIELD SCAN / CONCEPT</text>
          <text x="495" y="458">LOCAL GRID ONLY</text>
        </g>
        <path d="M75 458h70m-70 0v-70" fill="none" stroke="#d7e87d" strokeWidth="2" />
        <circle cx="356" cy="215" r="130" fill="none" stroke="#d7e87d" strokeOpacity=".2" />
        <circle cx="356" cy="215" r="166" fill="none" stroke="#d7e87d" strokeOpacity=".12" />
      </svg>
      <div className="figure-caption">
        <span className="figure-dot" />
        Concept illustration · schematic field grid
      </div>
    </div>
  )
}

export default function PublicSite() {
  return (
    <div className="public-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="public-header">
        <a className="public-brand" href="/" aria-label="Aero Scout home">
          <span className="brand-symbol" aria-hidden="true">A</span>
          <span><strong>Aero Scout</strong><small>Field systems</small></span>
        </a>
        <nav className="public-nav" aria-label="Main navigation">
          <a href="#platform">The aircraft</a>
          <a href="#workflow">How it fits</a>
          <a href="#commerce">Availability</a>
        </nav>
        <a className="button button-dark header-ops-link" href="/operations">Operations preview</a>
      </header>

      <main id="main-content">
        <section className="public-hero">
          <div className="hero-copy">
            <p className="hero-kicker"><span /> Agricultural mapping · Aero Scout X</p>
            <h1>Read the whole field, <em>not just a sample.</em></h1>
            <p className="hero-lede">
              A modular quadcopter concept for repeatable crop imagery, field notes
              and a clearer view of what is changing between visits.
            </p>
            <div className="hero-actions">
              <a className="button button-green" href="#platform">Explore the aircraft</a>
              <a className="text-link" href="/operations">View the operations demo <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-disclaimer">Concept-stage platform · figures below are targets and projections, not verified field results.</p>
          </div>
          <DroneIllustration />
        </section>

        <section className="public-intro" aria-labelledby="intro-title">
          <p className="section-index">Aerial data, with a field context</p>
          <h2 id="intro-title">From image capture to a useful record.</h2>
          <p>
            Aero Scout is being shaped around practical survey work: a serviceable
            airframe, repeatable capture plans and room for crop-sensing payloads.
            The goal is to make each visit easier to compare—not to promise a crop
            diagnosis from a single flight.
          </p>
        </section>

        <section className="platform-section" id="platform" aria-labelledby="platform-title">
          <div className="platform-heading">
            <div>
              <p className="section-index">The platform</p>
              <h2 id="platform-title">Aero Scout X</h2>
            </div>
            <p className="platform-description">
              A compact agricultural mapping concept with a modular payload mount
              and serviceable components. Configuration and performance remain
              subject to engineering validation.
            </p>
          </div>
          <div className="target-grid">
            {designTargets.map((item) => (
              <article className="target-item" key={item.title}>
                <p className="target-value">{item.value}</p>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
          <p className="specs-note">
            Reference figures are reproduced from the concept brief. Validate
            mass, endurance, coverage and image resolution on a tested aircraft
            before making purchase or operating decisions.
          </p>
        </section>

        <section className="workflow-section" id="workflow" aria-labelledby="workflow-title">
          <div className="workflow-heading">
            <p className="section-index">A survey, made legible</p>
            <h2 id="workflow-title">Designed around the work before and after a flight.</h2>
          </div>
          <div className="workflow-grid">
            {workflow.map((step) => (
              <article className="workflow-item" key={step.number}>
                <span className="workflow-marker">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="commerce-section" id="commerce" aria-labelledby="commerce-title">
          <div className="commerce-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div>
            <p className="section-index">Availability</p>
            <h2 id="commerce-title">A product page today. A shop when the platform is ready.</h2>
            <p>
              Aero Scout X is a concept, not a product available for order.
              Pricing, validated configurations and a future online store will
              follow only when those details are ready to publish.
            </p>
          </div>
          <a className="button button-outline" href="/operations">Explore the dashboard preview</a>
        </section>
      </main>

      <footer className="public-footer">
        <a className="public-brand footer-brand" href="/">
          <span className="brand-symbol" aria-hidden="true">A</span>
          <span><strong>Aero Scout</strong><small>Field systems</small></span>
        </a>
        <p>Concept information only. No flight-control service is provided by this site.</p>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </div>
  )
}
