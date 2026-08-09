import { FaHome, FaTools, FaDraftingCompass } from "react-icons/fa";

function Services() {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>

      <p className="services-subtitle">
        We provide complete construction solutions with quality,
        innovation, and reliability.
      </p>

      <div className="service-cards">

        <div className="service-card" data-aos="zoom-in">
          <div className="service-icon">
            <FaHome />
          </div>
          <h3>House Construction</h3>
          <p>
            Premium residential construction with modern architecture
            and high-quality materials.
          </p>
        </div>

        <div className="service-card" data-aos="zoom-in">
          <div className="service-icon">
            <FaDraftingCompass />
          </div>
          <h3>Architectural Design</h3>
          <p>
            Creative and functional home designs tailored to your
            lifestyle and budget.
          </p>
        </div>

        <div className="service-card" data-aos="zoom-in">
          <div className="service-icon">
            <FaTools />
          </div>
          <h3>Renovation</h3>
          <p>
            Upgrade your existing home with stylish remodeling and
            structural improvements.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Services;