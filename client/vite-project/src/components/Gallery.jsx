import SectionHeader from "./SectionHeader.jsx";

const IMAGES = [
  "https://images.pexels.com/photos/3992879/pexels-photo-3992879.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/3998425/pexels-photo-3998425.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/7697390/pexels-photo-7697390.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/7691497/pexels-photo-7691497.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/3993307/pexels-photo-3993307.jpeg?auto=compress&cs=tinysrgb&w=1200",
];

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Gallery"
          title="A Premium Atmosphere."
          subtitle="A glimpse of the details, craft, and calm energy inside our shop."
        />

        <div className="gallery2-grid">
          {IMAGES.map((src, idx) => (
            <div
              key={src}
              className={`gallery2-item ${idx === 0 ? "span2" : ""}`}
              style={{ backgroundImage: `url("${src}")` }}
              role="img"
              aria-label="Barber shop gallery image"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

