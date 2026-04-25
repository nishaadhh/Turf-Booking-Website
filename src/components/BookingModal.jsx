import { memo, useState, useCallback } from 'react';
import { formatDate, capitalize } from '../data/sportsData';

const BookingModal = memo(function BookingModal({ slot, onConfirm, onCancel }) {
  const [form, setForm] = useState({ name: '', team: '', phone: '' });
  const [error, setError] = useState('');

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
    if (error) setError('');
  }, [error]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const { name, team, phone } = form;
    if (!name.trim() || !team.trim() || !phone.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!/^[+\d\s\-()\d]{7,15}$/.test(phone.trim())) {
      setError('Please enter a valid phone number (7–15 digits).');
      return;
    }
    onConfirm({ ...form, ...slot });
  }, [form, slot, onConfirm]);

  if (!slot) return null;

  return (
    <div className="glass-card booking-form-card">
      <div className="form-head">
        <h3>📋 Complete Your Booking</h3>
        <p className="form-slot-info">
          ⚡ {capitalize(slot.sport)} · {formatDate(slot.date)} · {slot.time}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">👤 Your Name *</label>
            <input
              ref={nameRef}
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="team">🏆 Team Name *</label>
            <input
              id="team"
              type="text"
              placeholder="Enter your team name"
              value={form.team}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">📞 Phone Number *</label>
            <input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />
          </div>

          <div className="form-group">
            <label>🏅 Sport</label>
            <input type="text" value={capitalize(slot.sport)} readOnly />
          </div>

          <div className="form-group">
            <label>📅 Date</label>
            <input type="text" value={formatDate(slot.date)} readOnly />
          </div>

          <div className="form-group">
            <label>⏰ Time Slot</label>
            <input type="text" value={slot.time} readOnly />
          </div>
        </div>

        {error && (
          <p style={{ color: 'var(--red)', fontSize: '0.88rem', marginBottom: 16, fontWeight: 600 }}>
            ⚠️ {error}
          </p>
        )}

        <div className="form-actions">
          <button type="button" className="btn-cancel-form" onClick={onCancel}>
            ✕ Cancel
          </button>
          <button type="submit" className="btn-confirm">
            ✅ Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
});

export default BookingModal;
