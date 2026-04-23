const FEATURES = [
  {
    title: "Beard & Shave",
    text: "Straight razor precision with hot towels and soothing balm.",
    img: "https://images.pexels.com/photos/3998421/pexels-photo-3998421.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Hair Cutting",
    text: "Clean fades, classic cuts, modern texture—tailored to your face.",
    img: "https://images.pexels.com/photos/3993307/pexels-photo-3993307.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Premium Care",
    text: "High-end products, calm atmosphere, consistent results.",
    img: "https://images.pexels.com/photos/7691497/pexels-photo-7691497.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function FeatureCards() {
  return (
    <section className="section section-dark feature-strip">
      <div className="container">
        <div className="feature-grid">
          {FEATURES.map((it) => (
            <article className="feature-card" key={it.title}>
              <div
                className="feature-img"
                style={{ backgroundImage: `url("${it.img}")` }}
                aria-hidden="true"
              />
              <div className="feature-body">
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <a className="feature-link" href="#contact">
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

