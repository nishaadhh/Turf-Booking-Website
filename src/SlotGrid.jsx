import { memo, useCallback } from 'react';
import { TIME_SLOTS, bookingKey, capitalize, LOCATION_NAMES } from '../data/sportsData';

const SlotGrid = memo(function SlotGrid({
  sport, date, bookings, userPhone,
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

        {/* ── Filters ── */}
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

        {/* ── Legend ── */}
        <div className="slots-header">
          <h3 className="slots-title">
            Available Time Slots — {capitalize(sport)}
          </h3>
          <div className="slots-legend">
            <span className="legend-item">
              <span className="legend-dot dot-green" /> Available
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-red" /> Booked
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-gold" /> Your Slot
            </span>
          </div>
        </div>

        {/* ── Slot Buttons ── */}
        <div className="slots-grid">
          {slots.map(time => {
            const key         = bookingKey(sport, date, time);
            const bookingData = bookings[key] || null;
            const isBooked    = !!bookingData;
            // "Your slot" = booked by the current device's phone number
            const isYours     = isBooked && !!userPhone && bookingData.phone === userPhone;
            const [start, end] = time.split(' – ');

            return (
              <SlotButton
                key={time}
                start={start}
                end={end}
                isBooked={isBooked}
                isYours={isYours}
                onBook={() => onSelectSlot({ sport, date, time })}
                onShowBooked={() => onShowBooked(bookingData, time)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
});

/* ── Individual slot button ── */
const SlotButton = memo(function SlotButton({
  start, end, isBooked, isYours, onBook, onShowBooked,
}) {
  let extraClass, dotClass, label;

  if (isYours) {
    extraClass = 'glass-btn-gold';
    dotClass   = 'gold';
    label      = '⭐ Your Slot';
  } else if (isBooked) {
    extraClass = 'glass-btn-red';
    dotClass   = 'red';
    label      = '🔴 Booked';
  } else {
    extraClass = 'glass-btn-green';
    dotClass   = 'green';
    label      = '🟢 Book Now';
  }

  return (
    <button
      className={`slot-btn glass-btn ${extraClass}`}
      onClick={isBooked ? onShowBooked : onBook}
      title={isYours ? 'This slot is booked by you' : undefined}
    >
      <span className={`slot-dot ${dotClass}`} />
      <span className="slot-time">{start}</span>
      <span className="slot-end">to {end}</span>
      <span className="slot-label">{label}</span>
    </button>
  );
});

export default SlotGrid;
