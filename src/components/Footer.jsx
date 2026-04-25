import { memo } from 'react';

const Footer = memo(function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="logo-text">Turf<span>Zone</span></span>
            <p>Premium sports turf booking made simple. Play anywhere, anytime.</p>
          </div>
          <div className="footer-links">
            <h5>Quick Links</h5>
            <a href="#sports">Sports</a>
            <a href="#locations">Locations</a>
            <a href="#booking">Book a Slot</a>
          </div>
          <div className="footer-contact">
            <h5>Contact Us</h5>
            <p>📞 +91 98765 43210</p>
            <p>📧 hello@turfzone.in</p>
            <p>📍 Bangalore, Karnataka</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 TurfZone. All rights reserved. Built for sports lovers 🏆</p>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
