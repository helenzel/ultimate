export default function Hero() {
  return (
    <section id="hero" className="hero2">
      <div className="hero2-bg" aria-hidden="true" />
      <div className="hero2-overlay" aria-hidden="true" />

      <div className="container hero2-inner">
        <p className="hero2-kicker">
          <span className="line" aria-hidden="true" />
          Ultimate
          <span className="line" aria-hidden="true" />
        </p>

        <h1 className="hero2-title">Ultimate Barber</h1>
        <p className="hero2-subtitle">
          Sharp cuts, clean fades, and a premium experience — crafted with
          precision and care.
        </p>

        <div className="hero2-actions">
          <a href="#contact" className="btn btn-primary">
            Book Appointment
          </a>
          <a href="#services" className="btn btn-outline">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}

