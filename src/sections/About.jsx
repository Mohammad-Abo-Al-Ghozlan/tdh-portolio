import '../styles/About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p className="fade-in-text">
              Highly motivated and competitive Full Stack Web & Mobile Developer with hands-on experience in freelance projects and real-world business applications. Passionate about continuous learning and solving modern security challenges.
            </p>
            <p className="fade-in-text">
              Proven success in competitive environments, with achievements in regional martial arts competitions and a strong discipline toward delivering high-quality work.
            </p>

            <div className="personal-info">
              <div className="info-item info-item-1">
                <div className="info-icon location-icon">📍</div>
                <div className="info-content">
                  <span className="info-title">Location</span>
                  <span className="info-value">Lebanon</span>
                </div>
              </div>
              <div className="info-item info-item-2">
                <div className="info-icon resume-icon">📄</div>
                <div className="info-content">
                  <span className="info-title">Resume</span>
                  <button className="button" type="button">
                    <span className="button__text">Download CV</span>
                    <span className="button__icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 35 35" className="svg">
                        <path d="M17.5,22.131a1.249,1.249,0,0,1-1.25-1.25V2.187a1.25,1.25,0,0,1,2.5,0V20.881A1.25,1.25,0,0,1,17.5,22.131Z"></path>
                        <path d="M17.5,22.693a3.189,3.189,0,0,1-2.262-.936L8.487,15.006a1.249,1.249,0,0,1,1.767-1.767l6.751,6.751a.7.7,0,0,0,.99,0l6.751-6.751a1.25,1.25,0,0,1,1.768,1.767l-6.752,6.751A3.191,3.191,0,0,1,17.5,22.693Z"></path>
                        <path d="M31.436,34.063H3.564A3.318,3.318,0,0,1,.25,30.749V22.011a1.25,1.25,0,0,1,2.5,0v8.738a.815.815,0,0,0,.814.814H31.436a.815.815,0,0,0,.814-.814V22.011a1.25,1.25,0,1,1,2.5,0v8.738A3.318,3.318,0,0,1,31.436,34.063Z"></path>
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
              <div className="info-item info-item-3">
                <div className="info-icon opportunities-icon">🚀</div>
                <div className="info-content">
                  <span className="info-title">Open To</span>
                  <span className="info-value">Freelance, Remote & On-Site</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
