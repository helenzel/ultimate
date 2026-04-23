import SectionHeader from "./SectionHeader.jsx";

const SERVICES = [
  {
    icon: "✂️",
    name: "Haircut",
    desc: "Classic, fade, or modern styles with a premium finish.",
    time: "30–45 min",
  },
  {
    icon: "🧔",
    name: "Beard Trim",
    desc: "Detailed shaping, line‑up, and conditioning for sharp results.",
    time: "20–30 min",
  },
  {
    icon: "🪒",
    name: "Hot Towel Shave",
    desc: "Traditional straight razor shave with hot towels and balm.",
    time: "30–40 min",
  },
  {
    icon: "💈",
    name: "Styling",
    desc: "Blow‑dry and styling consultation for an event‑ready look.",
    time: "15–25 min",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="Clean. Sharp. Effortless."
          subtitle="Minimal, premium grooming crafted with precision and care."
        />
        <div className="service-grid">
          {SERVICES.map((s) => (
            <article className="card service-card" key={s.name}>
              <div className="card-icon" aria-hidden="true">
                {s.icon}
              </div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <span className="pill">{s.time}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

