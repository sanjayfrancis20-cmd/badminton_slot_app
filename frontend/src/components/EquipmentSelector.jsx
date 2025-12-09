import React from 'react';

const EquipmentSelector = ({ equipmentList, selections, onChange }) => {
  const handleQuantityChange = (equipmentId, quantity) => {
    const qty = Number(quantity);
    const updated = selections.filter((s) => s.equipment !== equipmentId);
    if (qty > 0) {
      updated.push({ equipment: equipmentId, quantity: qty });
    }
    onChange(updated);
  };

  const getQuantity = (equipmentId) => {
    const found = selections.find((s) => s.equipment === equipmentId);
    return found ? found.quantity : 0;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="block text-sm font-medium">Equipment</span>
        <span className="text-xs text-slate-500">Optional</span>
      </div>
      <div className="space-y-2">
        {equipmentList.map((eq) => (
          <div
            key={eq._id}
            className="flex items-center justify-between bg-white border rounded-lg px-3 py-2 text-sm"
          >
            <div>
              <div className="font-medium">{eq.name}</div>
              <div className="text-xs text-slate-500">
                Stock: {eq.totalStock} · ₹{eq.pricePerUnit} each
              </div>
            </div>
            <input
              type="number"
              min={0}
              max={eq.totalStock}
              value={getQuantity(eq._id)}
              onChange={(e) => handleQuantityChange(eq._id, e.target.value)}
              className="w-20 border rounded-md px-2 py-1 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquipmentSelector;
