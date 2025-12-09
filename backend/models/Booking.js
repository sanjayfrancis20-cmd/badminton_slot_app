const mongoose = require('mongoose');
const { Schema } = mongoose;

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  court: { type: Schema.Types.ObjectId, ref: 'Court', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  resources: {
    equipment: [
      {
        equipment: { type: Schema.Types.ObjectId, ref: 'Equipment' },
        quantity: { type: Number, default: 0 }
      }
    ],
    coach: { type: Schema.Types.ObjectId, ref: 'Coach', required: false }
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'waitlist'],
    default: 'confirmed'
  },
  pricingBreakdown: {
    base: { type: Number, default: 0 },
    peakFee: { type: Number, default: 0 },
    weekendFee: { type: Number, default: 0 },
    courtTypeFee: { type: Number, default: 0 },
    equipmentFee: { type: Number, default: 0 },
    coachFee: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);
