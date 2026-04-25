import { memo } from 'react';

const Hero = memo(function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />
        <div className="grid-overlay" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">🏆 Premium Sports Facility — Bangalore</div>

        <h1 className="hero-title">
          Book Your{' '}
          <span className="gradient-text">Perfect Turf</span>
          <br />Play Your Best Game
        </h1>

        <p className="hero-sub">
          Reserve football pitches, badminton courts &amp; cricket grounds
          in seconds. Real-time slot availability. Zero hassle.
        </p>

        <div className="hero-actions">
          <a href="#booking" className="btn-hero-primary">Book a Slot Now</a>
          <a href="#sports"  className="glass-btn glass-btn btn-hero-ghost">Explore Sports</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">3</span>
            <span className="stat-label">Sports</span>
          </div>
          <div className="stat-div" />
          <div className="stat">
            <span className="stat-num">6</span>
            <span className="stat-label">Locations</span>
          </div>
          <div className="stat-div" />
          <div className="stat">
            <span className="stat-num">500+</span>
            <span className="stat-label">Happy Players</span>
          </div>
          <div className="stat-div" />
          <div className="stat">
            <span className="stat-num">24/7</span>
            <span className="stat-label">Support</span>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Hero;
