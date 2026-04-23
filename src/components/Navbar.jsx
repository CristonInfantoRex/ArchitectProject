import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__logo" onClick={() => scrollTo('home')}>
        <img src="/logo.png" alt="YourArchitect" className="navbar__logo-img" />
        <span className="navbar__logo-text">YOURARCHITECT</span>
      </div>

      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        <li><button onClick={() => scrollTo('home')}>Home</button></li>
        <li><button onClick={() => scrollTo('purpose')}>Purpose</button></li>
        <li><button onClick={() => scrollTo('projects')}>Projects</button></li>
        <li><button onClick={() => scrollTo('contact')}>Contact</button></li>
      </ul>

      <button
        className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
