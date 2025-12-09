import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `relative px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all ${
      isActive(path)
        ? 'text-slate-900 bg-gradient-to-r from-amber-300 via-rose-300 to-sky-300 shadow-md shadow-amber-300/40'
        : 'text-slate-100/90 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-slate-900/70 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="h-9 w-9 md:h-10 md:w-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-sky-500 flex items-center justify-center text-xl shadow-lg shadow-rose-500/40 animate-bounce-slow">
            🏸
          </div>
          <div className="flex flex-col">
            <span className="text-sm md:text-base font-semibold text-white tracking-tight">
              Badminton Booking
            </span>
            <span className="text-[11px] text-slate-200/80">
              Courts · Equipment · Coaches · Dynamic Pricing
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 md:gap-2 bg-white/5 rounded-full px-1.5 py-1 border border-white/10">
          <Link to="/" className={linkClass('/')}>
            Book Court
          </Link>
          <Link to="/history" className={linkClass('/history')}>
            My Bookings
          </Link>
          <Link to="/admin" className={linkClass('/admin')}>
            Admin
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
