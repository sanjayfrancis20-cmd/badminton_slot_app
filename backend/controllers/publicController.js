const Court = require('../models/Court');
const Coach = require('../models/Coach');
const Equipment = require('../models/Equipment');
const Booking = require('../models/Booking');

exports.getCourts = async (req, res, next) => {
  try {
    const courts = await Court.find({ isActive: true });
    res.json(courts);
  } catch (err) {
    next(err);
  }
};

exports.getCoaches = async (req, res, next) => {
  try {
    const coaches = await Coach.find({ isActive: true });
    res.json(coaches);
  } catch (err) {
    next(err);
  }
};

exports.getEquipment = async (req, res, next) => {
  try {
    const equipment = await Equipment.find({ isActive: true });
    res.json(equipment);
  } catch (err) {
    next(err);
  }
};

exports.getMyBookings = async (req, res, next) => {
  try {
    const userId = req.query.userId; // coming from frontend
    const bookings = await Booking.find({ user: userId })
      .populate('court')
      .populate('resources.coach')
      .populate('resources.equipment.equipment')
      .sort({ startTime: -1 });

    res.json(bookings);
  } catch (err) {
    next(err);
  }
};
