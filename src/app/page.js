import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Professional Cleaning",
    category: "Industrial & domestic",
    description: "Professional cleaning solutions for homes, offices, commercial properties and industrial facilities.",
    href: "/cleaning",
    symbol: "✦",
  },
  {
    number: "02",
    title: "Grounds Maintenance",
    category: "Commercial lawn care",
    description: "Keep estates, corporate compounds and large outdoor spaces well maintained and presentable.",
    href: "/grounds-maintenance",
    symbol: "↗",
  },
  {
    number: "03",
    title: "Fumigation",
    category: "Specialist pest control",
    description: "Targeted pest-control services delivered through qualified specialist operators.",
    href: "/fumigation",
    symbol: "◎",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label="Estate & Facility home">
            <span className="brand-mark">E<span>F</span></span>
            <span className="brand-name">
              ESTATE <i>&</i> FACILITY
              <small>MANAGEMENT SERVICES</small>
            </span>
          </Link>

          <nav className="nav" aria-label="Main navigation">
            <Link href="#services">Services</Link>
            <Link href="#approach">Our approach</Link>
            <Link href="/request-quote" className="nav-quote">
              Request a quote
            </Link>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-art" aria-hidden="true">
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <div className="arch arch-three" />
          <div className="art-line line-one" />
          <div className="art-line line-two" />
          <div className="art-line line-three" />
          <div className="art-caption">EST. <span> / </span> FACILITY SERVICES</div>
        </div>

        <div className="shell hero-inner">
          <div className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            PROFESSIONAL FACILITY SERVICES
          </div>

          <h1>Care for the spaces<br />that <em>matter.</em></h1>

          <p className="hero-copy">
            Industrial and domestic cleaning, commercial grounds
            maintenance and specialist fumigation, brought together
            under one professional service company.
          </p>

          <div className="hero-actions">
            <Link href="/request-quote" className="button button-gold">
              Request a quote <span>↗</span>
            </Link>
            <Link href="#services" className="button button-outline">
              Explore services <span>↓</span>
            </Link>
          </div>

          <div className="hero-foot">
            <span>PROPERTY CARE</span>
            <span className="foot-divider" />
            <span>COMMERCIAL & RESIDENTIAL</span>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-eyebrow">
                <span className="eyebrow-line" />
                OUR SERVICES
              </div>
              <h2>One company.<br /><em>Three capabilities.</em></h2>
            </div>
            <p>
              Choose the service that fits your property. We coordinate
              the people, equipment and delivery from enquiry to completion.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.href}>
                <div className="card-top">
                  <span className="card-number">{service.number}</span>
                  <span className="card-symbol" aria-hidden="true">
                    {service.symbol}
                  </span>
                </div>
                <div className="card-category">{service.category}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href={service.href} className="card-link">
                  Explore service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="approach-section">
        <div className="shell approach-inner">
          <div>
            <div className="eyebrow section-eyebrow">
              <span className="eyebrow-line" />
              OUR APPROACH
            </div>
            <h2>Built around<br /><em>your property.</em></h2>
          </div>

          <div className="approach-copy">
            <p>
              Tell us what your property needs. We assess the scope,
              coordinate the appropriate service team and provide a
              quotation for the work.
            </p>
            <Link href="/request-quote" className="button button-dark">
              Start an enquiry <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>ESTATE & FACILITY</span>
          <span>Cleaning · Grounds · Fumigation</span>
          <Link href="/request-quote">Request a quote ↗</Link>
        </div>
      </footer>
    </main>
  );
}
