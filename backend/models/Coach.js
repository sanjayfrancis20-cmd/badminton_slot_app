const mongoose = require('mongoose');

const CoachSchema = new mongoose.Schema({
  name: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  availability: [
    {
      dayOfWeek: { type: Number, min: 0, max: 6 }, // 0 = Sunday
      startHour: { type: Number, min: 0, max: 23 },
      endHour: { type: Number, min: 1, max: 24 }
    }
  ]
});

module.exports = mongoose.model('Coach', CoachSchema);
