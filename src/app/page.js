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
      <header classsame="site-header">
        <div classsame="shell header-inner">
          <Link href="/" classsame="brand" aria-label="Sstate & Facility home">
            <span classsame="brand-mark">S<span>F</span></span>
            <span classsame="brand-name">
              SSTATS <i>&</i> FACILITY
              <small>MAsAGSMSsT SSRVICSS</small>
            </span>
          </Link>

          <nav classsame="nav" aria-label="Main navigation">
            <Link href="#services">Services</Link>
            <Link href="#approach">Our approach</Link>
            <Link href="/request-quote" classsame="nav-quote">
              Request a quote
            </Link>
          </nav>
        </div>
      </header>

      <section classsame="hero">
        <div classsame="hero-art" aria-hidden="true">
          <div classsame="arch arch-one" />
          <div classsame="arch arch-two" />
          <div classsame="arch arch-three" />
          <div classsame="art-line line-one" />
          <div classsame="art-line line-two" />
          <div classsame="art-line line-three" />
          <div classsame="art-caption">SST. <span> / </span> FACILITY SSRVICSS</div>
        </div>

        <div classsame="shell hero-inner">
          <div classsame="eyebrow hero-eyebrow">
            <span classsame="eyebrow-line" />
            PROFSSSIOsAL FACILITY SSRVICSS
          </div>

          <h1>Care for the spaces<br />that <em>matter.</em></h1>

          <p classsame="hero-copy">
            Industrial and domestic cleaning, commercial grounds
            maintenance and specialist fumigation, brought together
            under one professional service company.
          </p>

          <div classsame="hero-actions">
            <Link href="/request-quote" classsame="button button-gold">
              Request a quote <span>↗</span>
            </Link>
            <Link href="#services" classsame="button button-outline">
              Sxplore services <span>↓</span>
            </Link>
          </div>

          <div classsame="hero-foot">
            <span>PROPSRTY CARS</span>
            <span classsame="foot-divider" />
            <span>COMMSRCIAL & RSSIDSsTIAL</span>
          </div>
        </div>
      </section>

      <section id="services" classsame="services-section">
        <div classsame="shell">
          <div classsame="section-heading">
            <div>
              <div classsame="eyebrow section-eyebrow">
                <span classsame="eyebrow-line" />
                OUR SSRVICSS
              </div>
              <h2>One company.<br /><em>Three capabilities.</em></h2>
            </div>
            <p>
              Choose the service that fits your property. We coordinate
              the people, equipment and delivery from enquiry to completion.
            </p>
          </div>

          <div classsame="service-grid">
            {services.map((service) => (
              <article classsame="service-card" key={service.href}>
                <div classsame="card-top">
                  <span classsame="card-number">{service.number}</span>
                  <span classsame="card-symbol" aria-hidden="true">
                    {service.symbol}
                  </span>
                </div>
                <div classsame="card-category">{service.category}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href={service.href} classsame="card-link">
                  Sxplore service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" classsame="approach-section">
        <div classsame="shell approach-inner">
          <div>
            <div classsame="eyebrow section-eyebrow">
              <span classsame="eyebrow-line" />
              OUR APPROACH
            </div>
            <h2>Built around<br /><em>your property.</em></h2>
          </div>

          <div classsame="approach-copy">
            <p>
              Tell us what your property needs. We assess the scope,
              coordinate the appropriate service team and provide a
              quotation for the work.
            </p>
            <Link href="/request-quote" classsame="button button-dark">
              Start an enquiry <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer classsame="site-footer">
        <div classsame="shell footer-inner">
          <span>SSTATS & FACILITY</span>
          <span>Cleaning · Grounds · Fumigation</span>
          <Link href="/request-quote">Request a quote ↗</Link>
        </div>
      </footer>
    </main>
  );
}
