import { memo, useCallback } from 'react';
import { TIME_SLOTS, bookingKey, formatDate, capitalize, LOCATION_NAMES } from '../data/sportsData';

const SlotGrid = memo(function SlotGrid({
  sport, date, bookings,
  onSelectSlot, onShowBooked,
  filterSport, filterDate, filterLocation,
  onFilterChange,
}) {
  const slots = TIME_SLOTS[sport] || [];

  return (
    <section className="section booking-section" id="booking">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Reserve Your Slot</span>
          <h2 className="section-title">Book a Turf</h2>
          <p className="section-sub">Select sport, pick a date, grab your time slot</p>
        </div>

        {/* Filters */}
        <div className="glass-card booking-filters">
          <div className="filter-group">
            <label htmlFor="filterSport">🏅 Sport</label>
            <select
              id="filterSport"
              value={filterSport}
              onChange={e => onFilterChange('sport', e.target.value)}
            >
              <option value="football">⚽ Football</option>
              <option value="badminton">🏸 Badminton</option>
              <option value="cricket">🏏 Cricket</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filterDate">📅 Date</label>
            <input
              type="date"
              id="filterDate"
              value={filterDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={e => onFilterChange('date', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="filterLocation">📍 Location</label>
            <select
              id="filterLocation"
              value={filterLocation}
              onChange={e => onFilterChange('location', e.target.value)}
            >
              {LOCATION_NAMES.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Slot legend */}
        <div className="slots-header">
          <h3 className="slots-title">Available Time Slots — {capitalize(sport)}</h3>
          <div className="slots-legend">
            <span className="legend-item">
              <span className="legend-dot dot-green" />Available
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-red" />Booked
            </span>
          </div>
        </div>

        {/* Slot buttons */}
        <div className="slots-grid">
          {slots.map(time => {
            const key     = bookingKey(sport, date, time);
            const isBooked = !!bookings[key];
            const [start, end] = time.split(' – ');

            return (
              <SlotButton
                key={time}
                time={time}
                start={start}
                end={end}
                isBooked={isBooked}
                onBook={() => onSelectSlot({ sport, date, time })}
                onShowBooked={() => onShowBooked(bookings[key], time)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
});

const SlotButton = memo(function SlotButton({ start, end, isBooked, onBook, onShowBooked }) {
  return (
    <button
      className={`slot-btn glass-btn ${isBooked ? 'glass-btn-red' : 'glass-btn-green'}`}
      onClick={isBooked ? onShowBooked : onBook}
    >
      <span className={`slot-dot ${isBooked ? 'red' : 'green'}`} />
      <span className="slot-time">{start}</span>
      <span className="slot-end">to {end}</span>
      <span className="slot-label">{isBooked ? '🔴 Booked' : '🟢 Book Now'}</span>
    </button>
  );
});

export default SlotGrid;
