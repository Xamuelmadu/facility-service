import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Professional Cleaning",
    category: "Industrial & domestic",
    description:
      "Experience the confidence of a clean, welcoming and professionally maintained space. From homes to industrial facilities, Nexara brings care, consistency and attention to detail to every cleaning assignment.",
    href: "/cleaning",
    symbol: "✦",
  },
  {
    number: "02",
    title: "Grounds Maintenance",
    category: "Commercial lawn care",
    description:
      "Make a lasting impression with well-kept outdoor spaces. We help estates, corporate compounds and facilities maintain the beauty, order and professional appearance their properties deserve.",
    href: "/grounds-maintenance",
    symbol: "↗",
  },
  {
    number: "03",
    title: "Fumigation & Pest Control",
    category: "Specialist pest management",
    description:
      "Protect the comfort and integrity of your property with targeted pest-management solutions, guided by professional assessment, appropriate treatment planning and responsible service.",
    href: "/fumigation",
    symbol: "◎",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <Link
            href="/"
            className="brand"
            aria-label="Nexara home"
          >
            <span className="brand-mark">N</span>
            <span className="brand-name">
              NEXARA
              <small>FACILITY & PROPERTY SERVICES</small>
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
          <div className="art-caption">
            NEXARA <span> / </span> PROPERTY CARE
          </div>
        </div>

        <div className="shell hero-inner">
          <div className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            NEXARA / FACILITY & PROPERTY SERVICES
          </div>

          <h1>
            Exceptional care for
            <br />
            <em>exceptional spaces.</em>
          </h1>

          <p className="hero-copy">
            Your property deserves more than a service. It deserves
            a partner committed to quality, professionalism and
            lasting results. Nexara brings cleaning, grounds
            maintenance and specialist pest control together
            under one standard of care.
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
            <span>PROFESSIONAL CARE</span>
            <span className="foot-divider" />
            <span>QUALITY YOU CAN TRUST</span>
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

              <h2>
                One trusted partner.
                <br />
                <em>Three essential services.</em>
              </h2>
            </div>

            <p>
              Whether you manage a home, an estate or a commercial
              facility, Nexara is committed to delivering professional
              property care built around your needs and expectations.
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
              THE NEXARA STANDARD
            </div>

            <h2>
              Built on trust.
              <br />
              <em>Defined by excellence.</em>
            </h2>
          </div>

          <div className="approach-copy">
            <p>
              We believe exceptional service begins with listening.
              We take time to understand your property, your
              expectations and the standards you want to maintain.
            </p>

            <p>
              From the first enquiry to service completion, our
              approach is built around responsible personnel,
              clear communication, agreed service standards and
              customer satisfaction.
            </p>

            <p>
              Our goal is to earn your confidence through consistent
              delivery, thoughtful property care and a partnership
              that grows with your needs.
            </p>

            <Link href="/request-quote" className="button button-dark">
              Start an enquiry <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>NEXARA</span>
          <span>Cleaning · Grounds · Fumigation</span>
          <Link href="/request-quote">Request a quote ↗</Link>
        </div>
      </footer>
    </main>
  );
}