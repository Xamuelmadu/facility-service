import Link from "next/link";

const services = {
  cleaning: {
    label: "Industrial & Domestic Cleaning",
    eyebrow: "PROPERTY CARE / CLEANING",
    headline: "A higher standard of clean.",
    intro:
      "Professional cleaning for homes, offices, commercial properties and industrial facilities. Designed around your space, your schedule and your standards.",
    accent: "cleaning",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Professional cleaning equipment in a bright interior",
    audience: "Homes, offices & industrial facilities",
    offerings: [
      ["Domestic cleaning", "Routine home cleaning, deep cleaning and move-in or move-out preparation."],
      ["Commercial cleaning", "Office, retail and hospitality cleaning with scheduled service plans."],
      ["Industrial cleaning", "Scope-based cleaning for warehouses, facilities and operational spaces."],
      ["Post-construction cleaning", "Detailed removal of dust and debris after renovation or construction work."],
    ],
    process: [
      ["Assess", "We establish the property type, size and cleaning requirements."],
      ["Plan", "We define the scope, schedule and resources needed."],
      ["Deliver", "The agreed service is coordinated and reviewed for completion."],
    ],
  },

  grounds: {
    label: "Commercial Grounds Maintenance",
    eyebrow: "PROPERTY CARE / GROUNDS",
    headline: "Make your property stand apart.",
    intro:
      "Commercial lawn mowing and grounds maintenance for estates, corporate compounds, schools and large outdoor spaces.",
    accent: "grounds",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Well-maintained green landscaped grounds",
    audience: "Estates, schools & commercial properties",
    offerings: [
      ["Commercial mowing", "Scheduled mowing for large lawns, estates and commercial compounds."],
      ["Grounds maintenance", "Routine trimming, edging and upkeep of landscaped outdoor areas."],
      ["Compound clearing", "Vegetation clearing and general outdoor property preparation."],
      ["Maintenance plans", "Recurring service schedules based on the property's needs."],
    ],
    process: [
      ["Survey", "We assess the grounds, access and maintenance requirements."],
      ["Schedule", "We propose a service frequency and quotation."],
      ["Maintain", "The agreed maintenance work is coordinated and reviewed."],
    ],
  },

  fumigation: {
    label: "Fumigation & Pest Control",
    eyebrow: "PROPERTY CARE / PEST CONTROL",
    headline: "Protect the spaces you value.",
    intro:
      "Specialist pest-control services for residential and commercial properties, with treatment plans based on the pest and property involved.",
    accent: "pest",
    image:
      "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Professional property care equipment",
    audience: "Residential & commercial properties",
    offerings: [
      ["Residential pest control", "Assessment and treatment planning for common household pests."],
      ["Commercial pest control", "Pest management for offices, commercial premises and facilities."],
      ["Targeted treatments", "Treatment options based on the pest type and affected area."],
      ["Preventive programmes", "Scheduled inspections and ongoing pest management where appropriate."],
    ],
    process: [
      ["Inspect", "We establish the pest concern and property conditions."],
      ["Recommend", "A qualified specialist determines the suitable treatment."],
      ["Coordinate", "We arrange the agreed work and communicate safety instructions."],
    ],
  },
};

export default function ServicePage({ serviceKey }) {
  const service = services[serviceKey];

  return (
    <main className={`service-page service-${service.accent}`}>
      <header className="service-header">
        <div className="shell service-header-inner">
          <Link href="/" className="service-wordmark">
            ESTATE <span>&</span> FACILITY
          </Link>
          <nav aria-label="Service navigation">
            <Link href="/">Home</Link>
            <Link href="/#services">Services</Link>
            <Link href="/request-quote" className="service-nav-cta">
              Request a quote
            </Link>
          </nav>
        </div>
      </header>

      <section className="service-hero">
        <div className="service-hero-image" aria-hidden="true">
          <img src={service.image} alt="" />
        </div>
        <div className="shell service-hero-inner">
          <div className="service-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{service.label}</span>
          </div>
          <div className="service-eyebrow">{service.eyebrow}</div>
          <h1>{service.headline}</h1>
          <p>{service.intro}</p>
          <Link
            className="service-primary"
            href={`/request-quote?service=${serviceKey}`}
          >
            Request a tailored quote <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="service-overview">
        <div className="shell">
          <div className="service-section-label">THE SERVICE</div>
          <div className="service-overview-heading">
            <h2>{service.label}</h2>
            <p>{service.audience}</p>
          </div>

          <div className="service-offerings">
            {service.offerings.map(([title, description], index) => (
              <article className="service-offering" key={title}>
                <span className="service-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-process">
        <div className="shell">
          <div className="service-section-label">HOW IT WORKS</div>
          <h2>From enquiry to delivery.</h2>
          <div className="service-process-grid">
            {service.process.map(([title, description], index) => (
              <div className="service-process-step" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-bottom-cta">
        <div className="shell service-bottom-inner">
          <div>
            <div className="service-section-label">NEXT STEP</div>
            <h2>Let's discuss your property.</h2>
          </div>
          <Link
            className="service-primary"
            href={`/request-quote?service=${serviceKey}`}
          >
            Get a quote <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
