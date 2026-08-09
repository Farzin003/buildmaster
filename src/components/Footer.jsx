import "../Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">
          <h2>🏗️ BuildMaster</h2>

          <p>
            Building Dreams, Creating Reality.
            We deliver modern homes with quality
            craftsmanship and innovative designs.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaEnvelope /> info@buildmaster.com</p>
          <p><FaMapMarkerAlt /> Kerala, India</p>
        </div>

        <div className="footer-column follow-us">
            <h3>Follow Us</h3>

            <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <FaFacebookF />
                </a>

                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                </a>

                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                    <FaLinkedinIn />
                </a>
            </div>
        </div>

      </div>

      <hr />

      <div className="copyright">
        © 2026 BuildMaster. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;