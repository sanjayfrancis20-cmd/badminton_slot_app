import React, { useEffect, useState } from 'react';
import {
  adminCreateCourt,
  adminCreateEquipment,
  adminCreateCoach,
  adminGetPricingRules,
  adminCreatePricingRule,
  adminTogglePricingRule
} from '../services/adminApi';

const AdminDashboard = () => {
  const [message, setMessage] = useState('');
  const [rules, setRules] = useState([]);

  const [courtForm, setCourtForm] = useState({
    name: '',
    type: 'indoor',
    basePricePerHour: 300
  });

  const [equipmentForm, setEquipmentForm] = useState({
    name: '',
    totalStock: 10,
    pricePerUnit: 50
  });

  const [coachForm, setCoachForm] = useState({
    name: '',
    availabilityJson:
      '[{"dayOfWeek":1,"startHour":16,"endHour":21}]'
  });

  const [ruleForm, setRuleForm] = useState({
    name: '',
    type: 'PEAK_HOUR',
    startHour: 18,
    endHour: 21,
    daysOfWeek: '0,6',
    courtType: 'indoor',
    multiplier: 1.5,
    flatFee: 0
  });

  const loadRules = async () => {
    try {
      const res = await adminGetPricingRules();
      setRules(res.data);
    } catch (err) {
      console.error(err);
    }
  };

 useEffect(() => {
  const fetchRules = async () => {
    try {
      const res = await adminGetPricingRules();
      setRules(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchRules();
}, []);

  const handleCreateCourt = async () => {
    try {
      await adminCreateCourt({
        ...courtForm,
        basePricePerHour: Number(courtForm.basePricePerHour)
      });
      setMessage('Court created');
      setCourtForm({ name: '', type: 'indoor', basePricePerHour: 300 });
    } catch (err) {
      console.error(err);
      setMessage('Error creating court');
    }
  };

  const handleCreateEquipment = async () => {
    try {
      await adminCreateEquipment({
        ...equipmentForm,
        totalStock: Number(equipmentForm.totalStock),
        pricePerUnit: Number(equipmentForm.pricePerUnit)
      });
      setMessage('Equipment created');
      setEquipmentForm({ name: '', totalStock: 10, pricePerUnit: 50 });
    } catch (err) {
      console.error(err);
      setMessage('Error creating equipment');
    }
  };

 const handleCreateCoach = async () => {
  try {
    const availability = [
      { dayOfWeek: 1, startHour: 16, endHour: 21 }
    ];

    await adminCreateCoach({ name: coachForm.name, availability });
    setMessage('Coach created');
    setCoachForm({
      name: '',
      availabilityJson:
        '[{"dayOfWeek":1,"startHour":16,"endHour":21}]'
    });
  } catch (err) {
    console.error(err);
    setMessage('Error creating coach');
  }
};


  const handleCreateRule = async () => {
    try {
      const payload = {
        name: ruleForm.name,
        type: ruleForm.type,
        multiplier: Number(ruleForm.multiplier),
        flatFee: Number(ruleForm.flatFee)
      };

      if (ruleForm.type === 'PEAK_HOUR') {
        payload.startHour = Number(ruleForm.startHour);
        payload.endHour = Number(ruleForm.endHour);
      }

      if (ruleForm.type === 'WEEKEND') {
        payload.daysOfWeek = ruleForm.daysOfWeek
          .split(',')
          .map((v) => Number(v.trim()))
          .filter((v) => !Number.isNaN(v));
      }

      if (ruleForm.type === 'COURT_TYPE') {
        payload.courtType = ruleForm.courtType;
      }

      await adminCreatePricingRule(payload);
      setMessage('Pricing rule created');
      setRuleForm({
        name: '',
        type: 'PEAK_HOUR',
        startHour: 18,
        endHour: 21,
        daysOfWeek: '0,6',
        courtType: 'indoor',
        multiplier: 1.5,
        flatFee: 0
      });
      await loadRules();
    } catch (err) {
      console.error(err);
      setMessage('Error creating pricing rule');
    }
  };

  const handleToggleRule = async (id) => {
    try {
      await adminTogglePricingRule(id);
      await loadRules();
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <div className="space-y-6 page-enter">
    <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
      Admin Dashboard
    </h1>
    {/* rest unchanged */}

      {message && (
        <div className="bg-blue-50 text-blue-800 text-sm border border-blue-200 rounded-lg px-3 py-2">
          {message}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Courts */}
        <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold">Add Court</h2>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Court name"
            value={courtForm.name}
            onChange={(e) =>
              setCourtForm((f) => ({ ...f, name: e.target.value }))
            }
          />
          <select
            className="w-full border rounded-lg px-3 py-2 text-sm"
            value={courtForm.type}
            onChange={(e) =>
              setCourtForm((f) => ({ ...f, type: e.target.value }))
            }
          >
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
          </select>
          <input
            type="number"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Base price per hour"
            value={courtForm.basePricePerHour}
            onChange={(e) =>
              setCourtForm((f) => ({
                ...f,
                basePricePerHour: e.target.value
              }))
            }
          />
          <button
            type="button"
            onClick={handleCreateCourt}
            className="w-full py-2 rounded-lg bg-slate-800 text-white text-sm"
          >
            Create Court
          </button>
        </div>

        {/* Equipment */}
        <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold">Add Equipment</h2>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Equipment name"
            value={equipmentForm.name}
            onChange={(e) =>
              setEquipmentForm((f) => ({ ...f, name: e.target.value }))
            }
          />
          <input
            type="number"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Total stock"
            value={equipmentForm.totalStock}
            onChange={(e) =>
              setEquipmentForm((f) => ({
                ...f,
                totalStock: e.target.value
              }))
            }
          />
          <input
            type="number"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Price per unit"
            value={equipmentForm.pricePerUnit}
            onChange={(e) =>
              setEquipmentForm((f) => ({
                ...f,
                pricePerUnit: e.target.value
              }))
            }
          />
          <button
            type="button"
            onClick={handleCreateEquipment}
            className="w-full py-2 rounded-lg bg-slate-800 text-white text-sm"
          >
            Create Equipment
          </button>
        </div>

        {/* Coach */}
        <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold">Add Coach</h2>
          <input
            type="text"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Coach name"
            value={coachForm.name}
            onChange={(e) =>
              setCoachForm((f) => ({ ...f, name: e.target.value }))
            }
          />
          <label className="block text-xs font-medium mt-2 mb-1">
            Availability JSON
          </label>
          <textarea
            className="w-full border rounded-lg px-3 py-2 text-xs h-24"
            value={coachForm.availabilityJson}
            onChange={(e) =>
              setCoachForm((f) => ({
                ...f,
                availabilityJson: e.target.value
              }))
            }
          />
          <p className="text-[11px] text-slate-500">
            Example: [{"{"}"dayOfWeek":1,"startHour":16,"endHour":21{"}"}]
          </p>
          <button
            type="button"
            onClick={handleCreateCoach}
            className="w-full py-2 rounded-lg bg-slate-800 text-white text-sm"
          >
            Create Coach
          </button>
        </div>

        {/* Pricing Rules */}
        <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold">Pricing Rules</h2>
          <div className="space-y-2 text-xs border-b pb-3 mb-3">
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="Rule name"
              value={ruleForm.name}
              onChange={(e) =>
                setRuleForm((f) => ({ ...f, name: e.target.value }))
              }
            />
            <select
              className="w-full border rounded-lg px-3 py-2 text-sm"
              value={ruleForm.type}
              onChange={(e) =>
                setRuleForm((f) => ({ ...f, type: e.target.value }))
              }
            >
              <option value="PEAK_HOUR">PEAK_HOUR</option>
              <option value="WEEKEND">WEEKEND</option>
              <option value="COURT_TYPE">COURT_TYPE</option>
              <option value="COACH">COACH</option>
            </select>

            {ruleForm.type === 'PEAK_HOUR' && (
              <div className="flex gap-2">
                <input
                  type="number"
                  className="w-1/2 border rounded-lg px-3 py-2 text-sm"
                  placeholder="Start hour"
                  value={ruleForm.startHour}
                  onChange={(e) =>
                    setRuleForm((f) => ({
                      ...f,
                      startHour: e.target.value
                    }))
                  }
                />
                <input
                  type="number"
                  className="w-1/2 border rounded-lg px-3 py-2 text-sm"
                  placeholder="End hour"
                  value={ruleForm.endHour}
                  onChange={(e) =>
                    setRuleForm((f) => ({
                      ...f,
                      endHour: e.target.value
                    }))
                  }
                />
              </div>
            )}

            {ruleForm.type === 'WEEKEND' && (
              <input
                type="text"
                className="w-full border rounded-lg px-3 py-2 text-sm"
                placeholder="Days of week (comma, e.g. 0,6)"
                value={ruleForm.daysOfWeek}
                onChange={(e) =>
                  setRuleForm((f) => ({ ...f, daysOfWeek: e.target.value }))
                }
              />
            )}

            {ruleForm.type === 'COURT_TYPE' && (
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm"
                value={ruleForm.courtType}
                onChange={(e) =>
                  setRuleForm((f) => ({ ...f, courtType: e.target.value }))
                }
              >
                <option value="indoor">Indoor</option>
                <option value="outdoor">Outdoor</option>
              </select>
            )}

            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="Multiplier"
              value={ruleForm.multiplier}
              onChange={(e) =>
                setRuleForm((f) => ({ ...f, multiplier: e.target.value }))
              }
            />
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2 text-sm"
              placeholder="Flat fee"
              value={ruleForm.flatFee}
              onChange={(e) =>
                setRuleForm((f) => ({ ...f, flatFee: e.target.value }))
              }
            />

            <button
              type="button"
              onClick={handleCreateRule}
              className="w-full py-2 rounded-lg bg-slate-800 text-white text-sm"
            >
              Create Pricing Rule
            </button>
          </div>

          <div className="space-y-2 max-h-56 overflow-auto text-xs">
            {rules.map((r) => (
              <div
                key={r._id}
                className="border rounded-lg px-2 py-2 flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[11px] text-slate-500">
                    Type: {r.type} · Mult: {r.multiplier} · Fee: {r.flatFee}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Active: {r.isActive ? 'Yes' : 'No'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleRule(r._id)}
                  className="px-2 py-1 rounded-lg border text-xs"
                >
                  Toggle
                </button>
              </div>
            ))}
            {rules.length === 0 && (
              <div className="text-[11px] text-slate-500">
                No pricing rules yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
