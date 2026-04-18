import Header from "../Header";
import "./contact.css";

const Contact = () => {
  return (
    <>
      <Header />

      <div className="contact-wrapper">

        {/* HERO */}
        <section className="contact-hero">
          <div className="contact-overlay"></div>
          <div className="hero-content">
            <h1>
              Get in <span>Touch</span>
            </h1>
            <p>
              Have questions or feedback? Our team is here to help you grow.
            </p>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="contact-container">

          {/* INFO */}
          <div className="contact-info">
            <h2>Contact Information</h2>

            <div className="info-item">
              <span>📧</span>
              <p>support@hirehub.com</p>
            </div>

            <div className="info-item">
              <span>📞</span>
              <p>+91 98765 43210</p>
            </div>

            <div className="info-item">
              <span>📍</span>
              <p>Nagpur, Maharashtra, India</p>
            </div>
          </div>

          {/* FORM */}
          <div className="contact-form">
            <h2>Send Us a Message</h2>

            <div className="input-group">
              <input type="text" placeholder="Your Name" />
            </div>

            <div className="input-group">
              <input type="email" placeholder="Your Email" />
            </div>

            <div className="input-group">
              <textarea placeholder="Your Message"></textarea>
            </div>

            <button>Send Message</button>
          </div>

        </section>
      </div>
    </>
  );
};

export default Contact;

