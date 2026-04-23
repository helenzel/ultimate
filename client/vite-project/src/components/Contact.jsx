import SocialLinks from "./SocialLinks.jsx";

export default function Contact() {
  const onSubmit = (e) => {
    e.preventDefault();
    // simple UI-only demo action
    // eslint-disable-next-line no-alert
    alert("Thanks! We'll contact you shortly to confirm your appointment.");
  };

  return (
    <section id="contact" className="section contact2">
      <div className="container contact-grid">
        <div className="contact-info">
          <p className="eyebrow">Contact</p>
          <h2>Book Your Appointment.</h2>
          <p className="section-subtitle">
            Reserve your seat in advance. Walk‑ins are welcome when available,
            but appointments are recommended.
          </p>

          <div className="contact-details">
            <div className="contact-row">
              <span className="contact-label">Call</span>
              <a href="tel:+1234567890" className="contact-value">
                +1 (234) 567‑890
              </a>
            </div>
            <div className="contact-row">
              <span className="contact-label">Visit</span>
              <span className="contact-value">Mexico City, Mexico</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Hours</span>
              <span className="contact-value">
                Mon – Fri: 9am – 8pm
                <br />
                Sat: 10am – 6pm
                <br />
                Sun: Closed
              </span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Social</span>
              <div className="contact-value">
                <SocialLinks variant="compact" />
              </div>
            </div>
          </div>
        </div>

        <form className="card contact-form" onSubmit={onSubmit}>
          <h3>Request An Appointment</h3>
          <div className="field-group">
            <label htmlFor="name">Name</label>
            <input id="name" type="text" placeholder="Your full name" required />
          </div>
          <div className="field-row">
            <div className="field-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                placeholder="+1 (___) ___‑____"
                required
              />
            </div>
            <div className="field-group">
              <label htmlFor="service">Service</label>
              <select id="service" defaultValue="Haircut">
                <option>Haircut</option>
                <option>Beard Trim</option>
                <option>Hot Towel Shave</option>
                <option>Cut &amp; Beard Combo</option>
                <option>Styling</option>
              </select>
            </div>
          </div>
          <div className="field-row">
            <div className="field-group">
              <label htmlFor="date">Preferred Date</label>
              <input id="date" type="date" />
            </div>
            <div className="field-group">
              <label htmlFor="time">Preferred Time</label>
              <input id="time" type="time" />
            </div>
          </div>
          <div className="field-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              rows="3"
              placeholder="Any preferences or notes for your barber"
            />
          </div>
          <button type="submit" className="btn btn-primary block">
            Submit Request
          </button>
          <p className="form-note">
            We will call or text to confirm your appointment time.
          </p>
        </form>
      </div>
    </section>
  );
}

