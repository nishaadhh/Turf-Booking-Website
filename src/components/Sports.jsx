import { memo, useCallback } from 'react';
import { SPORTS } from '../data/sportsData';

const Sports = memo(function Sports({ activeSport, onSelect }) {
  return (
    <section className="section sports-section" id="sports">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">What We Offer</span>
          <h2 className="section-title">Choose Your Sport</h2>
          <p className="section-sub">World-class facilities for every kind of player</p>
        </div>

        <div className="sports-grid">
          {SPORTS.map(sport => (
            <SportCard
              key={sport.id}
              sport={sport}
              isActive={activeSport === sport.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

const SportCard = memo(function SportCard({ sport, isActive, onSelect }) {
  const handleBook = useCallback((e) => {
    e.stopPropagation();
    onSelect(sport.id);
    document.getElementById('booking')?.scrollIntoView();
  }, [sport.id, onSelect]);

  const handleSelect = useCallback(() => {
    onSelect(sport.id);
  }, [sport.id, onSelect]);

  return (
    <div
      className={`sport-card${isActive ? ' active-card' : ''}`}
      onClick={handleSelect}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && handleSelect()}
    >
      <div className={`sport-icon-wrap ${sport.iconClass}`}>{sport.icon}</div>
      <h3>{sport.name}</h3>
      <p>{sport.desc}</p>
      <div className="sport-meta">
        {sport.meta.map(m => <span key={m}>{m}</span>)}
      </div>
      <button className="glass-btn glass-btn-orange sport-book-btn" onClick={handleBook}>
        Book {sport.name}
      </button>
    </div>
  );
});

export default Sports;
