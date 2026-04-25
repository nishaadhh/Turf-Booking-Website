const BOOKINGS_KEY = 'turfzone_bookings_v2';
const USER_KEY = 'turfzone_user_phone';

export function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveBookings(bookings) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    return true;
  } catch (e) {
    console.warn('[TurfZone] Could not save bookings:', e);
    return false;
  }
}

export function loadUserPhone() {
  try {
    return localStorage.getItem(USER_KEY) || '';
  } catch {
    return '';
  }
}

export function saveUserPhone(phone) {
  try {
    localStorage.setItem(USER_KEY, phone);
  } catch {}
}

export function clearAll() {
  try {
    localStorage.removeItem(BOOKINGS_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {}
}
