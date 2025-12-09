import React from 'react';

const CoachSelector = ({ coaches, selectedCoachId, onChange }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="block text-sm font-medium">Coach</span>
        <span className="text-xs text-slate-500">Optional</span>
      </div>
      <select
        className="w-full border rounded-lg px-3 py-2 text-sm"
        value={selectedCoachId || ''}
        onChange={(e) => onChange(e.target.value || null)}
      >
        <option value="">No coach</option>
        {coaches.map((coach) => (
          <option key={coach._id} value={coach._id}>
            {coach.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CoachSelector;
