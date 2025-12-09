const Court = require('../models/Court');
const Coach = require('../models/Coach');
const Equipment = require('../models/Equipment');
const PricingRule = require('../models/PricingRule');

function ensureAdmin(req, res) {
  if (req.user.role !== 'admin') {
    res.status(403).json({ message: 'Admin only' });
    return false;
  }
  return true;
}

// Courts
exports.createCourt = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const court = await Court.create(req.body);
    res.status(201).json(court);
  } catch (err) {
    next(err);
  }
};

exports.updateCourt = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const court = await Court.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(court);
  } catch (err) {
    next(err);
  }
};

exports.toggleCourt = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const court = await Court.findById(req.params.id);
    if (!court) return res.status(404).json({ message: 'Court not found' });
    court.isActive = !court.isActive;
    await court.save();
    res.json(court);
  } catch (err) {
    next(err);
  }
};

// Equipment
exports.createEquipment = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const equipment = await Equipment.create(req.body);
    res.status(201).json(equipment);
  } catch (err) {
    next(err);
  }
};

exports.updateEquipment = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const equipment = await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(equipment);
  } catch (err) {
    next(err);
  }
};

// Coaches
exports.createCoach = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const coach = await Coach.create(req.body);
    res.status(201).json(coach);
  } catch (err) {
    next(err);
  }
};

exports.updateCoach = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const coach = await Coach.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(coach);
  } catch (err) {
    next(err);
  }
};

exports.toggleCoach = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const coach = await Coach.findById(req.params.id);
    if (!coach) return res.status(404).json({ message: 'Coach not found' });
    coach.isActive = !coach.isActive;
    await coach.save();
    res.json(coach);
  } catch (err) {
    next(err);
  }
};

// Pricing Rules
exports.getPricingRules = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const rules = await PricingRule.find();
    res.json(rules);
  } catch (err) {
    next(err);
  }
};

exports.createPricingRule = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const rule = await PricingRule.create(req.body);
    res.status(201).json(rule);
  } catch (err) {
    next(err);
  }
};

exports.updatePricingRule = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const rule = await PricingRule.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(rule);
  } catch (err) {
    next(err);
  }
};

exports.togglePricingRule = async (req, res, next) => {
  try {
    if (!ensureAdmin(req, res)) return;
    const rule = await PricingRule.findById(req.params.id);
    if (!rule) return res.status(404).json({ message: 'Rule not found' });
    rule.isActive = !rule.isActive;
    await rule.save();
    res.json(rule);
  } catch (err) {
    next(err);
  }
};
