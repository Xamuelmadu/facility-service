import Link from "next/link";

const services = {
  cleaning: {
    label: "Industrial & Domestic Cleaning",
    eyebrow: "NEXARA / PROFESSIONAL CLEANING",
    headline: "A higher standard of clean.",
    intro:
      "Nexara delivers professional cleaning for homes, offices and industrial facilities. Our service approach combines trusted personnel, structured work procedures and attention to detail to maintain clean, hygienic and well-presented environments.",
    accent: "cleaning",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=85",
    audience: "Homes, offices & industrial facilities",

    offerings: [
      [
        "Domestic cleaning",
        "Professional routine cleaning, deep cleaning and move-in or move-out preparation. We treat your home with care, respect and close attention to detail.",
      ],
      [
        "Commercial cleaning",
        "Scheduled cleaning for offices, retail spaces and hospitality properties, planned around your operations and agreed presentation standards.",
      ],
      [
        "Industrial cleaning",
        "Scope-based cleaning for warehouses, facilities and operational environments, with work planned around site requirements and access conditions.",
      ],
      [
        "Post-construction cleaning",
        "Detailed removal of dust, debris and construction residue to prepare newly completed or renovated properties for occupancy.",
      ],
    ],

    process: [
      [
        "Assess",
        "We establish the property type, size, cleaning requirements and service expectations.",
      ],
      [
        "Plan",
        "We agree the work scope, schedule, resources and relevant site requirements.",
      ],
      [
        "Deliver & review",
        "We coordinate the agreed service and review completion against the defined scope.",
      ],
    ],

    cta: "Let's discuss your cleaning requirements.",
  },

  grounds: {
    label: "Commercial Grounds Maintenance",
    eyebrow: "NEXARA / GROUNDS MAINTENANCE",
    headline: "Make your property stand apart.",
    intro:
      "Nexara provides professional grounds maintenance for estates, corporate compounds, schools and commercial properties. We help clients maintain attractive, orderly outdoor environments through planned maintenance and consistent service delivery.",
    accent: "grounds",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1600&q=85",
    audience: "Estates, schools & commercial properties",

    offerings: [
      [
        "Commercial mowing",
        "Scheduled mowing for large lawns, estates and commercial compounds, with service frequency tailored to the property's needs.",
      ],
      [
        "Grounds maintenance",
        "Routine trimming, edging and upkeep of landscaped outdoor areas to maintain a neat and professional appearance.",
      ],
      [
        "Compound clearing",
        "Vegetation clearing and general outdoor property preparation, with the work scope established before service begins.",
      ],
      [
        "Maintenance plans",
        "Recurring maintenance schedules designed around site conditions, property priorities and agreed service expectations.",
      ],
    ],

    process: [
      [
        "Survey",
        "We assess the grounds, access conditions and maintenance requirements.",
      ],
      [
        "Schedule",
        "We establish the proposed service scope, frequency and quotation.",
      ],
      [
        "Maintain & review",
        "We coordinate the agreed maintenance work and review completion against the planned scope.",
      ],
    ],

    cta: "Let's discuss your grounds maintenance needs.",
  },

  fumigation: {
    label: "Fumigation & Pest Control",
    eyebrow: "NEXARA / PEST CONTROL",
    headline: "Protect the spaces you value.",
    intro:
      "Nexara coordinates professional pest-control services for residential and commercial properties. Our approach starts with understanding the pest concern and property conditions, then recommending an appropriate treatment and prevention plan.",
    accent: "pest",
    image:
      "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1600&q=85",
    audience: "Residential & commercial properties",

    offerings: [
      [
        "Residential pest control",
        "Assessment and treatment planning for common household pests, with clear communication about preparation and follow-up requirements.",
      ],
      [
        "Commercial pest control",
        "Pest management for offices, commercial premises and facilities, planned around property use and operational requirements.",
      ],
      [
        "Targeted treatments",
        "Treatment options based on the pest type, affected area and suitability of the proposed approach.",
      ],
      [
        "Preventive programmes",
        "Scheduled inspections and ongoing pest management where appropriate, supported by agreed service expectations.",
      ],
    ],

    process: [
      [
        "Inspect",
        "We establish the pest concern, affected areas and relevant property conditions.",
      ],
      [
        "Recommend",
        "A qualified specialist determines the appropriate treatment approach and required precautions.",
      ],
      [
        "Coordinate & review",
        "We arrange the agreed work, communicate safety instructions and establish any required follow-up.",
      ],
    ],

    cta: "Let's discuss your pest-control requirements.",
  },
};

const nexaraStandards = [
  [
    "Professional personnel",
    "We prioritise responsible personnel, clear work assignments, respectful conduct and appropriate supervision on every site.",
  ],
  [
    "Consistent service standards",
    "We establish the scope of work in advance and use service checklists and completion reviews to support consistent results.",
  ],
  [
    "Customer satisfaction",
    "We listen to your requirements, communicate clearly and address service concerns through an agreed feedback process.",
  ],
  [
    "Quality partnerships",
    "We believe in building lasting client relationships through transparent communication, agreed service expectations and continuous improvement.",
  ],
];

export default function ServicePage({ serviceKey }) {
  const service = services[serviceKey];

  if (!service) {
    return null;
  }

  return (
    <main className={`service-page service-${service.accent}`}>
      <header className="service-header">
        <div className="shell service-header-inner">
          <Link href="/" className="service-wordmark">
            NEXARA <span>·</span> FACILITY SERVICES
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
          <div className="service-section-label">
            OUR SERVICES
          </div>

          <div className="service-overview-heading">
            <h2>{service.label}</h2>
            <p>{service.audience}</p>
          </div>

          <div className="service-offerings">
            {service.offerings.map(([title, description], index) => (
              <article className="service-offering" key={title}>
                <span className="service-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-process">
        <div className="shell">
          <div className="service-section-label">
            HOW WE WORK
          </div>

          <h2>From enquiry to delivery.</h2>

          <div className="service-process-grid">
            {service.process.map(([title, description], index) => (
              <div className="service-process-step" key={title}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-overview">
        <div className="shell">
          <div className="service-section-label">
            OUR COMMITMENT
          </div>

          <div className="service-overview-heading">
            <h2>The Nexara standard.</h2>
            <p>Professional service. Accountable delivery.</p>
          </div>

          <div className="service-offerings">
            {nexaraStandards.map(([title, description], index) => (
              <article className="service-offering" key={title}>
                <span className="service-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-bottom-cta">
        <div className="shell service-bottom-inner">
          <div>
            <div className="service-section-label">
              NEXT STEP
            </div>

            <h2>{service.cta}</h2>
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