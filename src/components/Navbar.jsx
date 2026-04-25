import { memo, useState, useEffect, useCallback } from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = memo(function Navbar({ onBookNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen(p => !p), []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-inner">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">⚽</span>
          <span className="logo-text">Turf<span>Zone</span></span>
        </a>

        <ul className="nav-links">
          <li><a href="#sports">Sports</a></li>
          <li><a href="#locations">Locations</a></li>
          <li><a href="#booking">Book Now</a></li>
        </ul>

        <div className="nav-actions">
          <ThemeToggle />
          <a href="#booking" className="glass-btn glass-btn-orange btn-nav">Reserve a Slot</a>
        </div>

        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <a href="#sports"    onClick={closeMenu}>⚽ Sports</a>
        <a href="#locations" onClick={closeMenu}>📍 Locations</a>
        <a href="#booking"   onClick={closeMenu}>📅 Book Now</a>
        <div style={{ paddingTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <ThemeToggle />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-m)' }}>Toggle Theme</span>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;
