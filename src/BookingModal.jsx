import { memo, useState, useCallback, useRef } from 'react';
import { formatDate, capitalize } from '../data/sportsData';

const PAYMENT_METHODS = [
  { id: 'gpay',    label: 'Google Pay', emoji: '🔵' },
  { id: 'phonepe', label: 'PhonePe',    emoji: '🟣' },
  { id: 'paytm',   label: 'Paytm',      emoji: '🔷' },
];

const BookingModal = memo(function BookingModal({ slot, onConfirm, onCancel }) {
  const [form, setForm] = useState({ name: '', team: '', phone: '', payment: '' });
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const nameRef = useRef(null);

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
    if (error) setError('');
  }, [error]);

  const handlePaymentSelect = useCallback((id) => {
    setForm(prev => ({ ...prev, payment: id }));
    if (error) setError('');
  }, [error]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const { name, phone, payment } = form;

    if (!name.trim()) {
      setError('Please enter your full name.');
      nameRef.current?.focus();
      return;
    }
    if (!phone.trim()) {
      setError('Phone number is required.');
      return;
    }
    if (!/^[+\d\s\-()\d]{7,15}$/.test(phone.trim())) {
      setError('Please enter a valid phone number (7–15 digits).');
      return;
    }
    if (!payment) {
      setError('Please select a payment method to continue.');
      return;
    }

    setError('');
    setShowConfirm(true);
  }, [form]);

  const handleConfirmYes = useCallback(() => {
    onConfirm({ ...form, ...slot });
  }, [form, slot, onConfirm]);

  const handleConfirmNo = useCallback(() => {
    setShowConfirm(false);
  }, []);

  if (!slot) return null;

  const selectedPayment = PAYMENT_METHODS.find(p => p.id === form.payment);

  return (
    <>
      {/* ── Booking Form ── */}
      <div className="glass-card booking-form-card">
        <div className="form-head">
          <h3>📋 Complete Your Booking</h3>
          <p className="form-slot-info">
            ⚡ {capitalize(slot.sport)} · {formatDate(slot.date)} · {slot.time}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">
                👤 Your Name <span className="req">*</span>
              </label>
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

            {/* Team — optional */}
            <div className="form-group">
              <label htmlFor="team">
                🏆 Team Name <span className="opt">(Optional)</span>
              </label>
              <input
                id="team"
                type="text"
                placeholder="Enter your team name"
                value={form.team}
                onChange={handleChange}
              />
            </div>

            {/* Phone — required */}
            <div className="form-group">
              <label htmlFor="phone">
                📞 Phone Number <span className="req">*</span>
              </label>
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

            {/* Read-only slot info */}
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

          {/* ── Payment Methods ── */}
          <div className="payment-section">
            <p className="payment-label">
              💳 Payment Method <span className="req">*</span>
            </p>
            <div className="payment-grid">
              {PAYMENT_METHODS.map(pm => (
                <button
                  key={pm.id}
                  type="button"
                  className={`payment-btn glass-btn${form.payment === pm.id ? ' payment-active' : ''}`}
                  onClick={() => handlePaymentSelect(pm.id)}
                  aria-pressed={form.payment === pm.id}
                >
                  <span className="pm-emoji">{pm.emoji}</span>
                  <span className="pm-label">{pm.label}</span>
                  {form.payment === pm.id && (
                    <span className="pm-check">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Error message */}
          {error && (
            <p className="form-error">⚠️ {error}</p>
          )}

          <div className="form-actions">
            <button type="button" className="btn-cancel-form" onClick={onCancel}>
              ✕ Cancel
            </button>
            <button type="submit" className="btn-confirm">
              🔒 Book My Slot
            </button>
          </div>
        </form>
      </div>

      {/* ── Confirmation Popup ── */}
      {showConfirm && (
        <div
          className="modal-overlay"
          onClick={e => e.target === e.currentTarget && handleConfirmNo()}
        >
          <div className="modal-card confirm-popup">
            <div className="modal-icon">📋</div>
            <h3>Are Your Details Correct?</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-m)' }}>
              Please review before confirming. This cannot be undone.
            </p>

            <div className="confirm-details">
              <div>👤 Name &emsp;: <strong>{form.name}</strong></div>
              {form.team && (
                <div>🏆 Team &emsp;: <strong style={{ color: 'var(--accent)' }}>{form.team}</strong></div>
              )}
              <div>📞 Phone &ensp;: <strong>{form.phone}</strong></div>
              <div>🏅 Sport &ensp;: <strong>{capitalize(slot.sport)}</strong></div>
              <div>📅 Date &emsp;: <strong>{formatDate(slot.date)}</strong></div>
              <div>⏰ Slot &emsp;: <strong>{slot.time}</strong></div>
              {selectedPayment && (
                <div>💳 Pay &emsp;&ensp;: <strong>{selectedPayment.emoji} {selectedPayment.label}</strong></div>
              )}
            </div>

            <div className="confirm-actions">
              <button className="btn-cancel-form" onClick={handleConfirmNo}>
                ✏️ Edit
              </button>
              <button className="btn-confirm" onClick={handleConfirmYes}>
                ✅ Yes, Confirm!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

export default BookingModal;
