import React, { useEffect, useState } from 'react';
import {
  fetchCourts,
  fetchCoaches,
  fetchEquipment,
  pricePreview,
  createBooking
} from '../services/bookingApi';
import SlotGrid from '../components/SlotGrid';
import CourtSelector from '../components/CourtSelector';
import EquipmentSelector from '../components/EquipmentSelector';
import CoachSelector from '../components/CoachSelector';
import PriceBreakdown from '../components/PriceBreakdown';
import BookingForm from '../components/BookingForm';

const BookingPage = () => {
  const [date, setDate] = useState(() => {
    const today = new Date().toISOString().split('T')[0];
    return today;
  });
  const [selectedHour, setSelectedHour] = useState(null);
  const [courts, setCourts] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedCourtId, setSelectedCourtId] = useState(null);
  const [selectedCoachId, setSelectedCoachId] = useState(null);
  const [equipmentSelections, setEquipmentSelections] = useState([]);
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceBreakdown, setPriceBreakdown] = useState(null);
  const [userId, setUserId] = useState('000000000000000000000001');
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, coachRes, eqRes] = await Promise.all([
          fetchCourts(),
          fetchCoaches(),
          fetchEquipment()
        ]);
        setCourts(cRes.data);
        setCoaches(coachRes.data);
        setEquipmentList(eqRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  // Recalculate price when necessary fields change
  useEffect(() => {
    const canPrice =
      date && selectedHour !== null && selectedCourtId;

    if (!canPrice) {
      setPriceBreakdown(null);
      return;
    }

    const run = async () => {
      try {
        setPriceLoading(true);
        const startTime = new Date(date);
        startTime.setHours(selectedHour, 0, 0, 0);
        const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);

        const payload = {
          courtId: selectedCourtId,
          startTime,
          endTime,
          equipment: equipmentSelections,
          coachId: selectedCoachId || null
        };

        const res = await pricePreview(payload);
        setPriceBreakdown(res.data);
      } catch (err) {
        console.error(err);
        setPriceBreakdown(null);
      } finally {
        setPriceLoading(false);
      }
    };

    run();
  }, [date, selectedHour, selectedCourtId, selectedCoachId, equipmentSelections]);

  const handleSubmit = async () => {
    setSubmitMessage('');
    if (!date || selectedHour === null || !selectedCourtId) {
      setSubmitMessage('Please choose date, time and court before booking.');
      return;
    }

    try {
      const startTime = new Date(date);
      startTime.setHours(selectedHour, 0, 0, 0);
      const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);

      const payload = {
        userId,
        courtId: selectedCourtId,
        startTime,
        endTime,
        equipment: equipmentSelections,
        coachId: selectedCoachId || null,
        waitlist: true // allow waitlist if not available
      };

      const res = await createBooking(payload);
      setSubmitMessage(
        res.data.message === 'Added to waitlist'
          ? 'Slot was busy; you have been added to waitlist.'
          : 'Booking confirmed!'
      );
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 409) {
        setSubmitMessage('Resources not available for this slot.');
      } else {
        setSubmitMessage('Something went wrong. Please try again.');
      }
    }
  };

  return (
  <div className="space-y-6 page-enter">
    <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
      Book a Badminton Court
    </h1>
    {/* rest same */}

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left side: inputs */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white border rounded-xl p-4 shadow-sm space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <CourtSelector
                courts={courts}
                selectedCourtId={selectedCourtId}
                onChange={setSelectedCourtId}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Time Slot (1 hour)
              </label>
              <SlotGrid
                selectedHour={selectedHour}
                onSelect={setSelectedHour}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <EquipmentSelector
              equipmentList={equipmentList}
              selections={equipmentSelections}
              onChange={setEquipmentSelections}
            />
            <CoachSelector
              coaches={coaches}
              selectedCoachId={selectedCoachId}
              onChange={setSelectedCoachId}
            />
          </div>
        </div>

        {/* Right side: price + submit */}
        <div className="space-y-4">
          <PriceBreakdown
            breakdown={priceBreakdown}
            loading={priceLoading}
          />
          <BookingForm
            userId={userId}
            onUserIdChange={setUserId}
            onSubmit={handleSubmit}
            disabled={!date || selectedHour === null || !selectedCourtId}
            message={submitMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
