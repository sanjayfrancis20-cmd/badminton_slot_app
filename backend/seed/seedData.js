const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Court = require('../models/Court');
const Equipment = require('../models/Equipment');
const Coach = require('../models/Coach');
const PricingRule = require('../models/PricingRule');
const User = require('../models/User');

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    await Court.deleteMany();
    await Equipment.deleteMany();
    await Coach.deleteMany();
    await PricingRule.deleteMany();
    await User.deleteMany();

    // Users
    const users = await User.insertMany([
      { name: 'Test User', email: 'user@example.com', role: 'user' },
      { name: 'Admin User', email: 'admin@example.com', role: 'admin' }
    ]);

    console.log('Users seeded');

    // Courts: 4 (2 indoor, 2 outdoor)
    await Court.insertMany([
      { name: 'Court 1', type: 'indoor', basePricePerHour: 300 },
      { name: 'Court 2', type: 'indoor', basePricePerHour: 300 },
      { name: 'Court 3', type: 'outdoor', basePricePerHour: 200 },
      { name: 'Court 4', type: 'outdoor', basePricePerHour: 200 }
    ]);

    console.log('Courts seeded');

    // Equipment
    await Equipment.insertMany([
      { name: 'Racket', totalStock: 20, pricePerUnit: 50 },
      { name: 'Shoes', totalStock: 15, pricePerUnit: 80 }
    ]);

    console.log('Equipment seeded');

    // Coaches: 3
    await Coach.insertMany([
      {
        name: 'Coach A',
        availability: [
          { dayOfWeek: 1, startHour: 16, endHour: 21 },
          { dayOfWeek: 3, startHour: 16, endHour: 21 },
          { dayOfWeek: 5, startHour: 16, endHour: 21 }
        ]
      },
      {
        name: 'Coach B',
        availability: [
          { dayOfWeek: 2, startHour: 16, endHour: 21 },
          { dayOfWeek: 4, startHour: 16, endHour: 21 },
          { dayOfWeek: 6, startHour: 16, endHour: 21 }
        ]
      },
      {
        name: 'Coach C',
        availability: [
          { dayOfWeek: 0, startHour: 10, endHour: 18 },
          { dayOfWeek: 6, startHour: 10, endHour: 18 }
        ]
      }
    ]);

    console.log('Coaches seeded');

    // Pricing Rules
    await PricingRule.insertMany([
      {
        name: 'Peak Hours',
        type: 'PEAK_HOUR',
        startHour: 18,
        endHour: 21,
        multiplier: 1.5,
        flatFee: 0,
        description: 'Peak hour surcharge from 6 PM to 9 PM'
      },
      {
        name: 'Weekend',
        type: 'WEEKEND',
        daysOfWeek: [0, 6],
        multiplier: 1.2,
        flatFee: 0,
        description: 'Weekend surcharge'
      },
      {
        name: 'Indoor Premium',
        type: 'COURT_TYPE',
        courtType: 'indoor',
        multiplier: 1.3,
        flatFee: 0,
        description: 'Indoor court premium'
      },
      {
        name: 'Coach Fee',
        type: 'COACH',
        multiplier: 1,
        flatFee: 200,
        description: 'Fixed coach fee per booking'
      }
    ]);

    console.log('Pricing rules seeded');

    console.log('Seeding completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
