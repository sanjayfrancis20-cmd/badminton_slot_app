const mongoose = require('mongoose');

const PricingRuleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ['PEAK_HOUR', 'WEEKEND', 'COURT_TYPE', 'COACH'],
    required: true
  },
  isActive: { type: Boolean, default: true },

  // Conditions
  startHour: { type: Number, min: 0, max: 23 },
  endHour: { type: Number, min: 1, max: 24 },
  daysOfWeek: [{ type: Number, min: 0, max: 6 }],
  courtType: { type: String, enum: ['indoor', 'outdoor'] },

  // Effect
  multiplier: { type: Number, default: 1 },
  flatFee: { type: Number, default: 0 },
  description: String
});

module.exports = mongoose.model('PricingRule', PricingRuleSchema);
