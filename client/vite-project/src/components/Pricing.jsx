import SectionHeader from "./SectionHeader.jsx";

const PLANS = [
  {
    name: "Classic Cut",
    price: "$35",
    items: ["Consultation", "Precision haircut", "Style & product finish"],
    cta: "Book Classic",
  },
  {
    name: "Cut & Beard Combo",
    price: "$55",
    items: ["Signature haircut", "Beard trim & line‑up", "Hot towel finish"],
    tag: "Most Popular",
    featured: true,
    cta: "Book Combo",
  },
  {
    name: "Luxury Experience",
    price: "$80",
    items: ["Cut, beard & hot shave", "Scalp massage", "Complimentary drink"],
    cta: "Book Luxury",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section section-dark">
      <div className="container">
        <SectionHeader
          eyebrow="Pricing"
          title="Straightforward Packages."
          subtitle="Premium service with transparent pricing."
        />

        <div className="pricing-grid">
          {PLANS.map((p) => (
            <article
              className={`card pricing-card ${
                p.featured ? "pricing-card-featured" : ""
              }`}
              key={p.name}
            >
              {p.tag ? <div className="tag">{p.tag}</div> : null}
              <p className="pricing-label">{p.name}</p>
              <p className="pricing-price">{p.price}</p>
              <ul className="pricing-list">
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn ${p.featured ? "btn-primary" : "btn-outline"} block`}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

