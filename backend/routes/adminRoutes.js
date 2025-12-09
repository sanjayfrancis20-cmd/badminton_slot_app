const express = require('express');
const router = express.Router();
const {
  createCourt,
  updateCourt,
  toggleCourt,
  createEquipment,
  updateEquipment,
  createCoach,
  updateCoach,
  toggleCoach,
  getPricingRules,
  createPricingRule,
  updatePricingRule,
  togglePricingRule
} = require('../controllers/adminController');

// Courts
router.post('/courts', createCourt);
router.put('/courts/:id', updateCourt);
router.patch('/courts/:id/toggle', toggleCourt);

// Equipment
router.post('/equipment', createEquipment);
router.put('/equipment/:id', updateEquipment);

// Coaches
router.post('/coaches', createCoach);
router.put('/coaches/:id', updateCoach);
router.patch('/coaches/:id/toggle', toggleCoach);

// Pricing Rules
router.get('/pricing-rules', getPricingRules);
router.post('/pricing-rules', createPricingRule);
router.put('/pricing-rules/:id', updatePricingRule);
router.patch('/pricing-rules/:id/toggle', togglePricingRule);

module.exports = router;
