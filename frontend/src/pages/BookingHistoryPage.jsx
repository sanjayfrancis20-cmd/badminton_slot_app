import React, { useEffect, useState } from 'react';
import { getMyBookings, cancelBooking } from '../services/bookingApi';

const BookingHistoryPage = () => {
  const [userId, setUserId] = useState('000000000000000000000001');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const loadBookings = async () => {
    try {
      setLoading(true);
      const res = await getMyBookings(userId);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);
      setMessage('Booking cancelled. Waitlist may be promoted.');
      await loadBookings();
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="space-y-6 page-enter">
    <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
      My Bookings
    </h1>
    {/* rest unchanged */}

      <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">
            User ID (must match booking page)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 border rounded-lg px-3 py-2 text-sm"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
            <button
              type="button"
              onClick={loadBookings}
              className="px-3 py-2 rounded-lg bg-slate-800 text-white text-sm"
            >
              Refresh
            </button>
          </div>
        </div>
        {message && (
          <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
            {message}
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-sm text-slate-500">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="text-sm text-slate-500">
          No bookings found for this user.
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => {
            const start = new Date(b.startTime);
            const end = new Date(b.endTime);
            return (
              <div
                key={b._id}
                className="bg-white border rounded-xl p-3 shadow-sm flex justify-between items-center text-sm"
              >
                <div>
                  <div className="font-semibold">
                    {b.court?.name} ·{' '}
                    <span className="uppercase text-xs border rounded-full px-2 py-0.5 ml-1">
                      {b.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {start.toLocaleDateString()}{' '}
                    {start.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}{' '}
                    -{' '}
                    {end.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                  <div className="text-xs text-slate-500">
                    Total: ₹{b.pricingBreakdown?.total ?? 0}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {b.status === 'confirmed' && (
                    <button
                      type="button"
                      onClick={() => handleCancel(b._id)}
                      className="px-3 py-1 rounded-lg border border-red-500 text-red-600 text-xs hover:bg-red-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BookingHistoryPage;
