import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2026 Mohammad Abo Al Ghozlan. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://github.com/MoHG" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/assets/Mohammad Abo Al Ghozlan - resume.pdf" download>Download CV</a>
        </div>
      </div>
    </footer>
  );
}
