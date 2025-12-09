const Booking = require('../models/Booking');
const Equipment = require('../models/Equipment');
const Coach = require('../models/Coach');
const { calculatePricing } = require('../utils/priceCalculator');

// Helper: overlap query
function buildOverlapQuery(startTime, endTime) {
  return {
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } },
      { startTime: { $lte: startTime }, endTime: { $gte: endTime } }
    ],
    status: 'confirmed'
  };
}

async function isCourtFree(courtId, startTime, endTime) {
  const existing = await Booking.findOne({
    court: courtId,
    ...buildOverlapQuery(startTime, endTime)
  });
  return !existing;
}

async function isEquipmentAvailable(equipmentRequests, startTime, endTime) {
  for (const req of equipmentRequests || []) {
    const eq = await Equipment.findById(req.equipment);
    if (!eq) return false;

    const overlapping = await Booking.find({
      ...buildOverlapQuery(startTime, endTime),
      'resources.equipment.equipment': eq._id
    });

    let totalBooked = 0;
    for (const b of overlapping) {
      for (const e of b.resources.equipment) {
        if (e.equipment.toString() === eq._id.toString()) {
          totalBooked += e.quantity;
        }
      }
    }

    if (totalBooked + req.quantity > eq.totalStock) {
      return false;
    }
  }
  return true;
}

function isWithinCoachSchedule(coach, startTime) {
  const day = startTime.getDay();
  const hour = startTime.getHours();
  const slot = coach.availability.find(a => a.dayOfWeek === day);
  if (!slot) return false;
  return hour >= slot.startHour && hour < slot.endHour;
}

async function isCoachFree(coachId, startTime, endTime) {
  if (!coachId) return true;
  const coach = await Coach.findById(coachId);
  if (!coach || !coach.isActive) return false;
  if (!isWithinCoachSchedule(coach, startTime)) return false;

  const existing = await Booking.findOne({
    'resources.coach': coachId,
    ...buildOverlapQuery(startTime, endTime)
  });
  return !existing;
}

// Price preview
exports.pricePreview = async (req, res, next) => {
  try {
    const { courtId, startTime, endTime, equipment = [], coachId } = req.body;
    const start = new Date(startTime);
    const end = new Date(endTime);

    const pricingBreakdown = await calculatePricing({
      courtId,
      startTime: start,
      equipmentRequests: equipment,
      coachId
    });

    res.json(pricingBreakdown);
  } catch (err) {
    next(err);
  }
};

// Create booking
exports.createBooking = async (req, res, next) => {
  try {
    const { userId, courtId, startTime, endTime, equipment = [], coachId, waitlist } = req.body;

    const start = new Date(startTime);
    const end = new Date(endTime);

    const courtFree = await isCourtFree(courtId, start, end);
    const equipmentFree = await isEquipmentAvailable(equipment, start, end);
    const coachFree = await isCoachFree(coachId, start, end);

    if (!courtFree || !equipmentFree || !coachFree) {
      if (waitlist) {
        const booking = await Booking.create({
          user: userId,
          court: courtId,
          startTime: start,
          endTime: end,
          resources: { equipment, coach: coachId || null },
          status: 'waitlist',
          pricingBreakdown: {
            base: 0,
            peakFee: 0,
            weekendFee: 0,
            courtTypeFee: 0,
            equipmentFee: 0,
            coachFee: 0,
            total: 0
          }
        });
        return res.status(201).json({ message: 'Added to waitlist', booking });
      }

      return res.status(409).json({ message: 'Resources not available' });
    }

    const pricingBreakdown = await calculatePricing({
      courtId,
      startTime: start,
      equipmentRequests: equipment,
      coachId
    });

    const booking = await Booking.create({
      user: userId,
      court: courtId,
      startTime: start,
      endTime: end,
      resources: { equipment, coach: coachId || null },
      status: 'confirmed',
      pricingBreakdown
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

// Cancel booking & promote waitlist (simple version)
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = 'cancelled';
    await booking.save();

    // Try to promote someone from waitlist (same court, overlapping time)
    const waitlist = await Booking.find({
      court: booking.court,
      status: 'waitlist',
      startTime: booking.startTime,
      endTime: booking.endTime
    }).sort({ createdAt: 1 });

    if (waitlist.length > 0) {
      const candidate = waitlist[0];
      // Check availability again
      const courtFree = await isCourtFree(candidate.court, candidate.startTime, candidate.endTime);
      const equipmentFree = await isEquipmentAvailable(candidate.resources.equipment, candidate.startTime, candidate.endTime);
      const coachFree = await isCoachFree(candidate.resources.coach, candidate.startTime, candidate.endTime);

      if (courtFree && equipmentFree && coachFree) {
        const pricingBreakdown = await calculatePricing({
          courtId: candidate.court,
          startTime: candidate.startTime,
          equipmentRequests: candidate.resources.equipment,
          coachId: candidate.resources.coach
        });

        candidate.status = 'confirmed';
        candidate.pricingBreakdown = pricingBreakdown;
        await candidate.save();
        console.log('Waitlist booking promoted:', candidate._id);
      }
    }

    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    next(err);
  }
};
