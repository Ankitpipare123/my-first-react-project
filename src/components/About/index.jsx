
import Header from "../Header";
import "./about.css";

const About = () => {
  return (
    <>
      <Header />

      <div className="about-wrapper">

        {/* HERO */}
        <section className="about-hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>
              We Build Careers at <span>HireHub</span>
            </h1>
            <p>
              A modern hiring platform where talent meets opportunity through
              trust, technology, and transparency.
            </p>
          </div>
        </section>

        {/* FLOATING STATS */}
        <section className="about-stats">
          <div className="stat-card">
            <h2>10K+</h2>
            <p>Live Jobs</p>
          </div>
          <div className="stat-card">
            <h2>5K+</h2>
            <p>Top Companies</p>
          </div>
          <div className="stat-card">
            <h2>1M+</h2>
            <p>Job Seekers</p>
          </div>
        </section>

        {/* STORY */}
        <section className="about-story">
          <h2>Our Story</h2>
          <p>
            HireHub was created to solve one problem — hiring should not be
            complicated. We bring job seekers and employers together on one
            secure, intelligent, and transparent platform.
          </p>
        </section>

        {/* GLASS CARDS */}
        <section className="about-features">
          <div className="glass-card">
            <h3>Mission</h3>
            <p>Empowering professionals with verified opportunities.</p>
          </div>

          <div className="glass-card">
            <h3>Vision</h3>
            <p>To redefine how hiring works globally.</p>
          </div>

          <div className="glass-card">
            <h3>Values</h3>
            <p>Trust, innovation, inclusivity, and growth.</p>
          </div>
        </section>

        {/* WHY HIREHUB */}
        <section className="about-why">
          <h2>Why HireHub Stands Out</h2>

          <div className="why-grid">
            <div className="why-item">Verified Jobs Only</div>
            <div className="why-item">AI-Driven Search</div>
            <div className="why-item">Instant Job Alerts</div>
            <div className="why-item">Secure Profiles</div>
            <div className="why-item">Fast Applications</div>
            <div className="why-item">Recruiter Dashboards</div>
          </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <h2>Your Career Journey Starts Here</h2>
          <p>Join thousands of professionals growing with HireHub.</p>
          <button>Get Started</button>
        </section>

      </div>
    </>
  );
};

export default About;


