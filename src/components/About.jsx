import aboutImage from "../assets/about.png";

function About() {
  return (
    <section className="about" id="about" data-aos="fade-up">

      <div className="about-image">
        <img src={aboutImage} alt="Construction" />
      </div>

      <div className="about-content">
        <h2>About BuildMaster</h2>

        <p>
          At BuildMaster, we specialize in creating modern,
          durable, and elegant residential spaces that combine
          innovative engineering with exceptional craftsmanship.
        </p>

        <p>
          With years of experience in construction and home
          design, our team is committed to delivering projects
          on time, within budget, and beyond expectations.
        </p>

        <button>Learn More</button>

      </div>

    </section>
  );
}

export default About;