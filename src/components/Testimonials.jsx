import "../Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <h2>What Our Clients Say</h2>
      <p>
        We take pride in delivering quality construction projects that exceed
        expectations.
      </p>

      <div className="testimonial-grid">
        <div className="testimonial-card" data-aos="zoom-in">
          <p>
            "BuildMaster transformed our dream into reality. Their team was
            professional, punctual, and delivered exceptional quality."
          </p>
          <h4>— Rahul Menon</h4>
        </div>

        <div className="testimonial-card" data-aos="zoom-in">
          <p>
            "Excellent workmanship and transparent communication throughout the
            project. Highly recommended!"
          </p>
          <h4>— Priya Nair</h4>
        </div>

        <div className="testimonial-card" data-aos="zoom-in">
          <p>
            "From planning to completion, everything was handled perfectly.
            We couldn't be happier."
          </p>
          <h4>— Arun Thomas</h4>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;