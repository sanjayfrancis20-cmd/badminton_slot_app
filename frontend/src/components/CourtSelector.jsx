import React from 'react';

const CourtSelector = ({ courts, selectedCourtId, onChange }) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">Court</label>
      <select
        className="w-full border rounded-lg px-3 py-2 text-sm"
        value={selectedCourtId || ''}
        onChange={(e) => onChange(e.target.value || null)}
      >
        <option value="">Select a court</option>
        {courts.map((court) => (
          <option key={court._id} value={court._id}>
            {court.name} ({court.type}) - ₹{court.basePricePerHour}/hr
          </option>
        ))}
      </select>
    </div>
  );
};

export default CourtSelector;
