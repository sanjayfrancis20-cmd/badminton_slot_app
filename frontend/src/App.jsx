import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BookingPage from './pages/BookingPage';
import BookingHistoryPage from './pages/BookingHistoryPage';
import AdminDashboard from './pages/AdminDashboard';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex justify-center px-3 py-6 md:py-10">
        <div className="page-enter w-full max-w-6xl rounded-3xl border border-white/30 bg-white/80 bg-clip-padding shadow-[0_18px_45px_rgba(15,23,42,0.7)] backdrop-blur-xl px-4 py-5 md:px-6 md:py-7">
          <Routes>
            <Route path="/" element={<BookingPage />} />
            <Route path="/history" element={<BookingHistoryPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
