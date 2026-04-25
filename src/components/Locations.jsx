import { memo } from 'react';
import { LOCATIONS } from '../data/sportsData';

const Locations = memo(function Locations() {
  return (
    <section className="section locations-section" id="locations">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Find Us Near You</span>
          <h2 className="section-title">Our Locations</h2>
          <p className="section-sub">6 premium facilities across Bangalore</p>
        </div>
        <div className="locations-grid">
          {LOCATIONS.map((loc, i) => (
            <div className="location-card" key={i}>
              <span className={`loc-badge ${loc.badge}`}>{loc.label}</span>
              <h4>{loc.name}</h4>
              <p>📍 {loc.city}</p>
              <p className="loc-meta">{loc.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Locations;
