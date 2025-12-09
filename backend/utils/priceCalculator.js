const Court = require('../models/Court');
const PricingRule = require('../models/PricingRule');
const Equipment = require('../models/Equipment');

async function calculatePricing({ courtId, startTime, equipmentRequests = [], coachId }) {
  const court = await Court.findById(courtId);
  if (!court) throw new Error('Court not found');

  const rules = await PricingRule.find({ isActive: true });
  let base = court.basePricePerHour;
  let peakFee = 0;
  let weekendFee = 0;
  let courtTypeFee = 0;
  let equipmentFee = 0;
  let coachFee = 0;

  const hour = startTime.getHours();
  const day = startTime.getDay(); // 0 Sunday ... 6 Saturday

  for (const rule of rules) {
    switch (rule.type) {
      case 'PEAK_HOUR':
        if (rule.startHour != null && rule.endHour != null) {
          if (hour >= rule.startHour && hour < rule.endHour) {
            peakFee += base * (rule.multiplier - 1) + rule.flatFee;
          }
        }
        break;
      case 'WEEKEND':
        if (rule.daysOfWeek && rule.daysOfWeek.includes(day)) {
          weekendFee += base * (rule.multiplier - 1) + rule.flatFee;
        }
        break;
      case 'COURT_TYPE':
        if (rule.courtType === court.type) {
          courtTypeFee += base * (rule.multiplier - 1) + rule.flatFee;
        }
        break;
      case 'COACH':
        // Applied only if coach is selected
        if (coachId) {
          coachFee += base * (rule.multiplier - 1) + rule.flatFee;
        }
        break;
      default:
        break;
    }
  }

  // Equipment prices
  for (const req of equipmentRequests) {
    const eq = await Equipment.findById(req.equipment);
    if (eq) {
      equipmentFee += eq.pricePerUnit * (req.quantity || 0);
    }
  }

  const total = base + peakFee + weekendFee + courtTypeFee + equipmentFee + coachFee;

  return { base, peakFee, weekendFee, courtTypeFee, equipmentFee, coachFee, total };
}

module.exports = { calculatePricing };
