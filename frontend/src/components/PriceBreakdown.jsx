import React from 'react';

const Row = ({ label, value }) => (
  <div className="flex justify-between text-xs md:text-sm text-slate-700">
    <span>{label}</span>
    <span>₹{value.toFixed(0)}</span>
  </div>
);

const PriceBreakdown = ({ breakdown, loading }) => {
  if (loading) {
    return (
      <div className="card-enter bg-white/85 border border-sky-200 rounded-2xl p-4 shadow-md shadow-sky-200/60 skeleton">
        <div className="h-4 w-32 bg-slate-200 rounded mb-3" />
        <div className="space-y-2">
          <div className="h-3 bg-slate-200 rounded" />
          <div className="h-3 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-200 rounded w-1/2" />
        </div>
      </div>
    );
  }

  if (!breakdown || breakdown.total === 0) {
    return (
      <div className="card-enter bg-white/85 border border-slate-200 rounded-2xl p-4 shadow-md shadow-slate-300/60">
        <div className="text-xs md:text-sm text-slate-600">
          Select date, time slot and court to see the live price breakdown.
        </div>
      </div>
    );
  }

  const { base, peakFee, weekendFee, courtTypeFee, equipmentFee, coachFee, total } =
    breakdown;

  return (
    <div className="card-enter bg-white/90 border border-transparent rounded-2xl p-4 shadow-xl shadow-sky-200/70 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[conic-gradient(at_top,_#22c55e55,_#3b82f655,_#eab30855,_#ec489955,_#22c55e55)] opacity-60" />
      <div className="absolute inset-[1px] bg-white/95 rounded-2xl" />

      <div className="relative z-10">
        <h3 className="font-semibold mb-3 text-sm text-slate-800 flex items-center gap-2">
          <span className="inline-flex h-5 px-2 items-center rounded-full bg-sky-100 text-[11px] text-sky-700 border border-sky-200">
            Live Price
          </span>
        </h3>
        <div className="space-y-1.5 mb-3">
          <Row label="Base" value={base} />
          {peakFee > 0 && <Row label="Peak hour" value={peakFee} />}
          {weekendFee > 0 && <Row label="Weekend" value={weekendFee} />}
          {courtTypeFee > 0 && <Row label="Indoor premium" value={courtTypeFee} />}
          {equipmentFee > 0 && <Row label="Equipment" value={equipmentFee} />}
          {coachFee > 0 && <Row label="Coach" value={coachFee} />}
        </div>
        <div className="border-t border-slate-200 pt-3 mt-2 flex justify-between items-center">
          <span className="text-xs md:text-sm text-slate-700">Total</span>
          <span className="text-lg font-semibold bg-gradient-to-r from-sky-500 via-violet-500 to-amber-500 bg-clip-text text-transparent">
            ₹{total.toFixed(0)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PriceBreakdown;
