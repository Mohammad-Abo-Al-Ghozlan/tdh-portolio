import '../styles/Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1 className="hero-title">Mohammad Abo Al Ghozlan</h1>
          <p className="hero-role">Software Developer</p>
          <p className="hero-summary">
            Building innovative digital solutions with passion and precision.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/assets/mine.jpg" alt="Mohammad Abo Al Ghozlan" />
        </div>
      </div>
    </section>
  );
}
