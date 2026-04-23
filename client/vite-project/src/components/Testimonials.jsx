import SectionHeader from "./SectionHeader.jsx";

const TESTIMONIALS = [
  {
    quote:
      "“The cleanest fade and best straight razor shave in the city. Premium vibe.”",
    name: "David K.",
    role: "Architect",
  },
  {
    quote:
      "“Perfect details, great products, and consistent results every visit.”",
    name: "Mason T.",
    role: "Product Manager",
  },
  {
    quote:
      "“Feels like a luxury lounge. Booked for my wedding week — flawless.”",
    name: "Luis A.",
    role: "Groom",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-dark">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          title="Clients Love The Experience."
          subtitle="Real words from guests who come back for the craft."
        />

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <article className="card testimonial-card" key={t.name}>
              <p className="testimonial-quote">{t.quote}</p>
              <p className="testimonial-name">{t.name}</p>
              <p className="testimonial-role">{t.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

