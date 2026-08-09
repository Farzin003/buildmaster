import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      className="hero" id="home" 
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="overlay">
        <div className="hero-content">
          <h1>Building Your Dream Home</h1>

          <p>
            We design and construct beautiful homes with quality craftsmanship
            and modern engineering.
          </p>

          <button>Get Started</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;