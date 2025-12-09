import React from 'react';

const generateSlots = () => {
  const slots = [];
  for (let hour = 6; hour < 22; hour++) {
    const startLabel = `${hour.toString().padStart(2, '0')}:00`;
    const endLabel = `${(hour + 1).toString().padStart(2, '0')}:00`;
    slots.push({
      value: hour,
      label: `${startLabel} - ${endLabel}`
    });
  }
  return slots;
};

const colours = [
  'from-sky-400 to-cyan-400',
  'from-violet-400 to-indigo-400',
  'from-emerald-400 to-lime-400',
  'from-amber-400 to-orange-400'
];

const SlotGrid = ({ selectedHour, onSelect }) => {
  const slots = generateSlots();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {slots.map((slot, index) => {
        const isActive = selectedHour === slot.value;
        const color = colours[index % colours.length];

        return (
          <button
            key={slot.value}
            type="button"
            onClick={() => onSelect(slot.value)}
            className={`group relative overflow-hidden rounded-xl px-3 py-2 text-xs md:text-sm text-left hover-lift transition-all border ${
              isActive
                ? `border-transparent text-slate-900 shadow-lg shadow-slate-400/40 bg-gradient-to-r ${color}`
                : 'border-slate-200/70 bg-white/70 text-slate-700 hover:border-sky-300 hover:bg-sky-50/80'
            }`}
          >
            <span className="relative z-10">{slot.label}</span>
            {!isActive && (
              <span className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-sky-100 via-transparent to-amber-100" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default SlotGrid;
