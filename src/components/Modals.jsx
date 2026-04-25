import { memo } from 'react';
import { formatDate, capitalize } from '../data/sportsData';

/* ── Booked-slot popup ── */
export const BookedPopup = memo(function BookedPopup({ data, time, onClose }) {
  if (!data) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-icon">🔴</div>
        <h3>Slot Already Booked</h3>
        <p>
          The <strong>{time}</strong> slot is already taken by:
        </p>
        <div className="confirm-details">
          <div>👤 Name &nbsp;: <strong>{data.name}</strong></div>
          <div>🏆 Team &nbsp;: <strong style={{ color: 'var(--accent)' }}>{data.team}</strong></div>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-d)' }}>
          Please choose another available time slot.
        </p>
        <button className="btn-modal-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
});

/* ── Success confirmation modal ── */
export const SuccessModal = memo(function SuccessModal({ booking, onClose }) {
  if (!booking) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-icon bounce">✅</div>
        <h3>Booking Confirmed!</h3>
        <p>Your slot has been reserved. See you on the turf!</p>
        <div className="confirm-details">
          <div>👤 Name &emsp;: <strong>{booking.name}</strong></div>
          <div>🏆 Team &emsp;: <strong>{booking.team}</strong></div>
          <div>📞 Phone &ensp;: <strong>{booking.phone}</strong></div>
          <div>🏅 Sport &ensp;: <strong>{capitalize(booking.sport)}</strong></div>
          <div>📅 Date &emsp;: <strong>{formatDate(booking.date)}</strong></div>
          <div>⏰ Slot &emsp;: <strong>{booking.time}</strong></div>
        </div>
        <button className="btn-modal-close" onClick={onClose}>Done 🎉</button>
      </div>
    </div>
  );
});
