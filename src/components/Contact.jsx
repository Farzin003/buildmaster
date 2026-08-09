import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import "../Contact.css";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {

  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setSending(true);

    emailjs
      .sendForm(
        "service_nvdas64",
        "template_hual4sl",
        form.current,
        {
          publicKey: "p5zMJ_M4pJNadu1gF",
        }
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
          setSending(false);
        },
        (error) => {
          console.log("FAILED...", error);
          alert("Something went wrong. Please try again.");
          setSending(false);
        }
      );
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <h2>Contact Us</h2>
        <p>Let's discuss your next construction project.</p>
      </div>

      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">

          <div className="info-box">
            <FaMapMarkerAlt className="info-icon" />

            <div>
              <h3>Address</h3>
              <p>Wayanad, Kerala, India</p>
            </div>
          </div>


          <div className="info-box">
            <FaPhoneAlt className="info-icon" />

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>


          <div className="info-box">
            <FaEnvelope className="info-icon" />

            <div>
              <h3>Email</h3>
              <p>info@buildmaster.com</p>
            </div>
          </div>


          <div className="info-box">
            <FaClock className="info-icon" />

            <div>
              <h3>Working Hours</h3>
              <p>Mon - Sat : 9:00 AM - 6:00 PM</p>
            </div>
          </div>

        </div>


        {/* Right Side */}
        <form
          ref={form}
          className="contact-form"
          onSubmit={sendEmail}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Tell us about your project..."
            required
          ></textarea>

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;