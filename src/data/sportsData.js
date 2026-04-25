// ── Sports data & time slots ─────────────────────────
export const SPORTS = [
  {
    id: 'football',
    icon: '⚽',
    name: 'Football',
    desc: 'Full-size & 5-a-side synthetic grass pitches with floodlights for day & night play.',
    meta: ['⏱ 1hr / 2hr slots', '👥 5v5 · 11v11'],
    iconClass: 'icon-football',
  },
  {
    id: 'badminton',
    icon: '🏸',
    name: 'Badminton',
    desc: 'Indoor wooden & synthetic courts with proper lighting and ventilation for peak performance.',
    meta: ['⏱ 1hr slots', '👥 Singles · Doubles'],
    iconClass: 'icon-badminton',
  },
  {
    id: 'cricket',
    icon: '🏏',
    name: 'Cricket',
    desc: 'Practice nets, box cricket arenas, and open grounds for all formats of the game.',
    meta: ['⏱ 1hr / 2hr slots', '👥 Box · Open Ground'],
    iconClass: 'icon-cricket',
  },
];

export const LOCATIONS = [
  { sport: 'football',  badge: 'badge-football',  label: '⚽ Football',  name: 'GreenPark Arena',      city: 'Koramangala, Bangalore', meta: '2 pitches · Floodlit · Parking' },
  { sport: 'badminton', badge: 'badge-badminton', label: '🏸 Badminton', name: 'Smash Court',           city: 'Indiranagar, Bangalore',  meta: '4 courts · AC Hall · Café' },
  { sport: 'cricket',   badge: 'badge-cricket',   label: '🏏 Cricket',   name: 'The Wicket Ground',     city: 'HSR Layout, Bangalore',   meta: '3 nets · Box arena · Open pitch' },
  { sport: 'football',  badge: 'badge-football',  label: '⚽ Football',  name: 'GoalPost Stadium',      city: 'Whitefield, Bangalore',   meta: '1 full pitch · Night games · Locker room' },
  { sport: 'badminton', badge: 'badge-badminton', label: '🏸 Badminton', name: 'Rally Hub',             city: 'JP Nagar, Bangalore',     meta: '6 courts · Open 6am–11pm' },
  { sport: 'cricket',   badge: 'badge-cricket',   label: '🏏 Cricket',   name: 'Premier Cricket Zone',  city: 'Electronic City, Bangalore', meta: 'Box cricket + nets · Coaching' },
];

export const LOCATION_NAMES = ['All Locations', 'GreenPark Arena', 'GoalPost Stadium', 'Smash Court', 'Rally Hub', 'The Wicket Ground', 'Premier Cricket Zone'];

export const TIME_SLOTS = {
  football: [
    '06:00 AM – 07:00 AM', '07:00 AM – 08:00 AM', '08:00 AM – 09:00 AM',
    '09:00 AM – 10:00 AM', '10:00 AM – 11:00 AM', '12:00 PM – 01:00 PM',
    '02:00 PM – 03:00 PM', '03:00 PM – 04:00 PM', '05:00 PM – 06:00 PM',
    '06:00 PM – 07:00 PM', '07:00 PM – 08:00 PM', '08:00 PM – 09:00 PM',
  ],
  badminton: [
    '06:00 AM – 07:00 AM', '07:00 AM – 08:00 AM', '08:00 AM – 09:00 AM',
    '09:00 AM – 10:00 AM', '10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM',
    '01:00 PM – 02:00 PM', '02:00 PM – 03:00 PM', '04:00 PM – 05:00 PM',
    '05:00 PM – 06:00 PM', '07:00 PM – 08:00 PM', '08:00 PM – 09:00 PM',
  ],
  cricket: [
    '06:00 AM – 07:00 AM', '07:00 AM – 08:00 AM', '08:00 AM – 09:00 AM',
    '10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM', '01:00 PM – 02:00 PM',
    '02:00 PM – 03:00 PM', '03:00 PM – 04:00 PM', '04:00 PM – 05:00 PM',
    '06:00 PM – 07:00 PM', '07:00 PM – 08:00 PM', '08:00 PM – 09:00 PM',
  ],
};

// Pre-seeded demo bookings
export const DEMO_BOOKINGS = [
  { sport: 'football',  time: '06:00 AM – 07:00 AM', name: 'Ravi Kumar',    team: 'Thunder FC',        phone: 'N/A' },
  { sport: 'football',  time: '09:00 AM – 10:00 AM', name: 'Arjun Singh',   team: 'Green Lions',       phone: 'N/A' },
  { sport: 'football',  time: '07:00 PM – 08:00 PM', name: 'Kiran Sharma',  team: 'Night Wolves',      phone: 'N/A' },
  { sport: 'badminton', time: '07:00 AM – 08:00 AM', name: 'Priya Meena',   team: 'Smash Squad',       phone: 'N/A' },
  { sport: 'badminton', time: '11:00 AM – 12:00 PM', name: 'Anil Reddy',    team: 'Rally Kings',       phone: 'N/A' },
  { sport: 'cricket',   time: '08:00 AM – 09:00 AM', name: 'Suresh Patil',  team: 'Boundary Boys',     phone: 'N/A' },
  { sport: 'cricket',   time: '04:00 PM – 05:00 PM', name: 'Mohan Das',     team: 'Wicket Warriors',   phone: 'N/A' },
];

export function toISO(date) {
  return date.toISOString().split('T')[0];
}

export function todayISO() {
  return toISO(new Date());
}

export function bookingKey(sport, date, time) {
  return `${sport}|${date}|${time}`;
}

export function formatDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${d} ${months[+m - 1]} ${y}`;
}

export function capitalize(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}
