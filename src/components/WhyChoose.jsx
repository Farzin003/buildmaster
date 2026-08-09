import { FaCheckCircle } from "react-icons/fa";
import "../WhyChoose.css";

function WhyChoose() {
  return (
    <section className="why" id="why" data-aos="fade-up">
      <h2>Why Choose BuildMaster?</h2>

      <p>
        We combine innovation, experience, and quality craftsmanship to deliver
        homes that exceed expectations.
      </p>

      <div className="why-grid">
        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>15+ Years Experience</span>
        </div>

        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>Certified Engineers</span>
        </div>

        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>Premium Materials</span>
        </div>

        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>On-Time Delivery</span>
        </div>

        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>Affordable Pricing</span>
        </div>

        <div className="why-item" data-aos="fade-up">
          <FaCheckCircle className="why-icon" />
          <span>24/7 Support</span>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;