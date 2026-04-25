import { useState, useCallback, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sports from './components/Sports';
import Locations from './components/Locations';
import SlotGrid from './components/SlotGrid';
import BookingModal from './components/BookingModal';
import { BookedPopup, SuccessModal } from './components/Modals';
import Footer from './components/Footer';
import { bookingKey, todayISO, DEMO_BOOKINGS } from './data/sportsData';
import { loadBookings, saveBookings, loadUserPhone, saveUserPhone } from './data/storage';

// ── Seed demo bookings only on first load ──────────────────
function buildInitialBookings() {
  const stored = loadBookings();
  if (stored && Object.keys(stored).length > 0) return stored;

  const today = todayISO();
  const map = {};
  DEMO_BOOKINGS.forEach(b => {
    map[bookingKey(b.sport, today, b.time)] = {
      name: b.name,
      team: b.team,
      phone: b.phone,
      payment: null,
    };
  });
  saveBookings(map);
  return map;
}

export default function App() {
  // ── Filter state ───────────────────────────────────────
  const [filterSport,    setFilterSport]    = useState('football');
  const [filterDate,     setFilterDate]     = useState(todayISO);
  const [filterLocation, setFilterLocation] = useState('All Locations');

  // ── Booking data (localStorage-backed) ────────────────
  const [bookings,  setBookings]  = useState(buildInitialBookings);

  // ── Current user identity (persisted across sessions) ─
  const [userPhone, setUserPhone] = useState(loadUserPhone);

  // ── Modal state ───────────────────────────────────────
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookedInfo,   setBookedInfo]   = useState(null);
  const [successData,  setSuccessData]  = useState(null);

  // ── Sync bookings to localStorage whenever they change ─
  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  // ── Callbacks ─────────────────────────────────────────
  const handleFilterChange = useCallback((field, val) => {
    if (field === 'sport')    { setFilterSport(val);    setSelectedSlot(null); }
    if (field === 'date')     { setFilterDate(val);     setSelectedSlot(null); }
    if (field === 'location') { setFilterLocation(val); }
  }, []);

  const handleSportSelect = useCallback((sport) => {
    setFilterSport(sport);
    setSelectedSlot(null);
  }, []);

  const handleSelectSlot = useCallback((slot) => {
    setSelectedSlot(slot);
    setTimeout(() => {
      document.getElementById('booking-form-anchor')?.scrollIntoView();
    }, 80);
  }, []);

  const handleShowBooked = useCallback((data, time) => {
    setBookedInfo({ data, time });
  }, []);

  const handleBookingConfirm = useCallback((formData) => {
    const key = bookingKey(formData.sport, formData.date, formData.time);
    const entry = {
      name:    formData.name,
      team:    formData.team,
      phone:   formData.phone,
      payment: formData.payment,
    };

    // Update bookings (this triggers the useEffect to save to localStorage)
    setBookings(prev => ({ ...prev, [key]: entry }));

    // Remember this device's user by phone number
    setUserPhone(formData.phone);
    saveUserPhone(formData.phone);

    setSelectedSlot(null);
    setSuccessData(formData);
  }, []);

  const handleCancelForm   = useCallback(() => setSelectedSlot(null), []);
  const handleCloseBooked  = useCallback(() => setBookedInfo(null),   []);
  const handleCloseSuccess = useCallback(() => setSuccessData(null),  []);

  return (
    <ThemeProvider>
      <Navbar />

      <main>
        <Hero />

        <Sports
          activeSport={filterSport}
          onSelect={handleSportSelect}
        />

        <Locations />

        <SlotGrid
          sport={filterSport}
          date={filterDate}
          bookings={bookings}
          userPhone={userPhone}
          filterSport={filterSport}
          filterDate={filterDate}
          filterLocation={filterLocation}
          onFilterChange={handleFilterChange}
          onSelectSlot={handleSelectSlot}
          onShowBooked={handleShowBooked}
        />

        {/* Booking form anchor */}
        <div id="booking-form-anchor" style={{ scrollMarginTop: 90 }} />
        {selectedSlot && (
          <div className="container" style={{ paddingBottom: 80 }}>
            <BookingModal
              slot={selectedSlot}
              onConfirm={handleBookingConfirm}
              onCancel={handleCancelForm}
            />
          </div>
        )}

        <Footer />
      </main>

      {/* Overlays */}
      {bookedInfo && (
        <BookedPopup
          data={bookedInfo.data}
          time={bookedInfo.time}
          onClose={handleCloseBooked}
        />
      )}
      {successData && (
        <SuccessModal
          booking={successData}
          onClose={handleCloseSuccess}
        />
      )}
    </ThemeProvider>
  );
}
