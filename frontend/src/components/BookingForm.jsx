import React from 'react';

const BookingForm = ({
  userId,
  onUserIdChange,
  onSubmit,
  disabled,
  message
}) => {
  return (
    <div className="card-enter bg-white/90 border border-slate-200 rounded-2xl p-4 shadow-lg shadow-slate-300/60 space-y-3">
      <div>
        <label className="block text-xs font-medium mb-1 text-slate-800">
          User ID (demo)
        </label>
        <input
          type="text"
          className="w-full border border-slate-300 bg-slate-50 rounded-lg px-3 py-2 text-xs md:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition"
          value={userId}
          onChange={(e) => onUserIdChange(e.target.value)}
          placeholder="Any Mongo ObjectId for demo"
        />
        <p className="text-[11px] text-slate-500 mt-1">
          For the assignment, this just groups bookings. In a real app it comes from auth.
        </p>
      </div>
      <button
        type={disabled ? 'button' : 'submit'}
        disabled={disabled}
        onClick={onSubmit}
        className={`w-full py-2.5 rounded-xl text-sm font-medium hover-lift relative overflow-hidden ${
          disabled
            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-sky-500 via-violet-500 to-amber-400 text-white shadow-lg shadow-sky-300/40'
        }`}
      >
        {!disabled && (
          <span className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-white/40 via-transparent to-white/40" />
        )}
        <span className="relative z-10 tracking-wide">
          {disabled ? 'Select date, time & court' : 'Confirm Booking'}
        </span>
      </button>
      {message && (
        <div
          className={`text-[11px] md:text-xs rounded-lg px-3 py-2 border flex items-center gap-2 ${
            message.toLowerCase().includes('confirmed')
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
            : message.toLowerCase().includes('waitlist')
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-rose-50 border-rose-300 text-rose-800'
          }`}
        >
          <span>
            {message.toLowerCase().includes('confirmed') && '✅'}
            {message.toLowerCase().includes('waitlist') && '⌛'}
            {!message.toLowerCase().includes('confirmed') &&
              !message.toLowerCase().includes('waitlist') &&
              'ℹ️'}
          </span>
          <span>{message}</span>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
