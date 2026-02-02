import '../styles/Header.css';
import { useTheme } from '../contexts/ThemeContext';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">MoGhozDEV</div>
        <nav className="navbar">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title={isDark ? 'Light Mode' : 'Dark Mode'}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
