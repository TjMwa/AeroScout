import { useEffect, useState } from 'react'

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

const heroSlides = [
  {
    src: '/AeroScout1.png',
    alt: 'Illustrated Aero Scout bird',
    label: 'Bird-inspired concept',
    theme: 'bird',
    kicker: 'Agricultural mapping · Aero Scout X',
    title: 'Read the whole field, not just a sample.',
    lede: 'A modular quadcopter concept for repeatable crop imagery, field notes and a clearer view of what is changing between visits.',
  },
  {
    src: '/AeroscoutDrone.jpeg',
    alt: 'Illustration of the Aero Scout quadcopter',
    label: 'Modular aircraft concept',
    theme: 'drone',
    kicker: 'A repeatable survey platform',
    title: 'Plan the flight. Review the evidence.',
    lede: 'Pair mission planning, consistent image capture and post-flight records in a single field operations workflow.',
  },
]

function HeroCarousel({ activeIndex, setActiveIndex }) {
  const activeImage = heroSlides[activeIndex]
  const secondaryImage = heroSlides[(activeIndex + 1) % heroSlides.length]

  return (
    <div className="hero-figure hero-carousel" role="group" aria-roledescription="carousel" aria-label="Aero Scout artwork">
      <div className={`hero-image-card hero-image-card--${secondaryImage.theme} secondary`} aria-hidden="true">
        <img src={secondaryImage.src} alt="" width="1024" height="1024" />
      </div>
      <div
        className={`hero-image-card hero-image-card--${activeImage.theme} primary`}
        id="hero-slide"
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeImage.label}, ${activeIndex + 1} of ${heroSlides.length}`}
      >
        <img src={activeImage.src} alt={activeImage.alt} width="1024" height="1024" />
      </div>
      <div className="hero-carousel-controls" role="group" aria-label="Artwork carousel controls">
        <span className="hero-image-label" aria-live="polite">{activeImage.label}</span>
        <button
          type="button"
          aria-label="Previous artwork"
          aria-controls="hero-slide"
          onClick={() => setActiveIndex((activeIndex + heroSlides.length - 1) % heroSlides.length)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          aria-label="Next artwork"
          aria-controls="hero-slide"
          onClick={() => setActiveIndex((activeIndex + 1) % heroSlides.length)}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="figure-caption" aria-live="polite">
        <span className="figure-dot" />
        Concept artwork · {activeImage.label}
      </div>
    </div>
  )
}

export default function PublicSite() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [carouselPaused, setCarouselPaused] = useState(false)
  const activeSlide = heroSlides[activeIndex]

  useEffect(() => {
    if (carouselPaused) return undefined
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % heroSlides.length)
    }, 6_000)
    return () => window.clearInterval(interval)
  }, [carouselPaused])

  return (
    <div className="public-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="public-header">
        <a className="public-brand" href="/" aria-label="Aero Scout home">
          <img className="brand-logo" src="/AeroScout2.svg" alt="" />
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
        <section
          className="public-hero"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onFocus={() => setCarouselPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false)
          }}
        >
          <div className="hero-copy">
            <p className="hero-kicker"><span /> {activeSlide.kicker}</p>
            <h1 key={`title-${activeIndex}`}>{activeSlide.title}</h1>
            <p className="hero-lede" key={`lede-${activeIndex}`}>{activeSlide.lede}</p>
            <div className="hero-actions">
              <a className="button button-green" href="#platform">Explore the aircraft</a>
              <a className="text-link" href="/operations">View the operations demo <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-disclaimer">Concept-stage platform · figures below are targets and projections, not verified field results.</p>
          </div>
          <HeroCarousel activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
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
          <img className="brand-logo" src="/AeroScout2.svg" alt="" />
          <span><strong>Aero Scout</strong><small>Field systems</small></span>
        </a>
        <p>Concept information only. No flight-control service is provided by this site.</p>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </div>
  )
}
