// ── TurfZone localStorage "Backend" ─────────────────────────
// Simulates a persistent backend using localStorage.
// In production, replace saveBookings/loadBookings with API calls.

const BOOKINGS_KEY = 'turfzone_bookings_v2';
const USER_KEY     = 'turfzone_user_phone';

/** Load all bookings from localStorage */
export function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Persist all bookings to localStorage */
export function saveBookings(bookings) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    return true;
  } catch (e) {
    console.warn('[TurfZone] Could not save bookings:', e);
    return false;
  }
}

/** Get current user's phone from localStorage */
export function loadUserPhone() {
  try {
    return localStorage.getItem(USER_KEY) || '';
  } catch {
    return '';
  }
}

/** Persist current user's phone to localStorage */
export function saveUserPhone(phone) {
  try {
    localStorage.setItem(USER_KEY, phone);
  } catch {}
}

/** Clear all booking data (useful for dev/reset) */
export function clearAll() {
  try {
    localStorage.removeItem(BOOKINGS_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {}
}
