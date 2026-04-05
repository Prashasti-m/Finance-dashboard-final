'use strict';

require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/user.model');
const FinancialRecord = require('../models/record.model');

const USERS = [
  { name: 'Admin User',    email: 'admin@example.com',   password: 'Admin@123',   role: 'admin' },
  { name: 'Analyst User',  email: 'analyst@example.com', password: 'Analyst@123', role: 'analyst' },
  { name: 'Viewer User',   email: 'viewer@example.com',  password: 'Viewer@123',  role: 'viewer' },
];

const RECORD_TEMPLATES = [
  { amount: 5000,  type: 'income',  category: 'Salary',        notes: 'Monthly salary' },
  { amount: 1200,  type: 'expense', category: 'Rent',          notes: 'Monthly rent' },
  { amount: 300,   type: 'expense', category: 'Groceries',     notes: 'Weekly groceries' },
  { amount: 2500,  type: 'income',  category: 'Freelance',     notes: 'Web project payment' },
  { amount: 150,   type: 'expense', category: 'Utilities',     notes: 'Electricity bill' },
  { amount: 80,    type: 'expense', category: 'Transport',     notes: 'Monthly bus pass' },
  { amount: 3000,  type: 'income',  category: 'Salary',        notes: 'Bonus payment' },
  { amount: 500,   type: 'expense', category: 'Entertainment', notes: 'Streaming + dining' },
  { amount: 200,   type: 'expense', category: 'Healthcare',    notes: 'Doctor visit' },
  { amount: 1800,  type: 'income',  category: 'Investments',   notes: 'Dividend income' },
  { amount: 400,   type: 'expense', category: 'Clothing',      notes: 'Seasonal shopping' },
  { amount: 100,   type: 'expense', category: 'Subscriptions', notes: 'Software subscriptions' },
  { amount: 750,   type: 'income',  category: 'Freelance',     notes: 'Logo design project' },
  { amount: 60,    type: 'expense', category: 'Transport',     notes: 'Fuel' },
  { amount: 250,   type: 'expense', category: 'Groceries',     notes: 'Monthly bulk buy' },
  { amount: 4500,  type: 'income',  category: 'Salary',        notes: 'Monthly salary' },
  { amount: 1200,  type: 'expense', category: 'Rent',          notes: 'Monthly rent' },
  { amount: 320,   type: 'expense', category: 'Utilities',     notes: 'Water + internet' },
  { amount: 900,   type: 'income',  category: 'Investments',   notes: 'Stock sale' },
  { amount: 180,   type: 'expense', category: 'Healthcare',    notes: 'Pharmacy' },
];

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await Promise.all([User.deleteMany(), FinancialRecord.deleteMany()]);

  console.log('Creating users...');
  const createdUsers = [];
  for (const u of USERS) {
    const hashedPassword = await bcrypt.hash(u.password, 12);
    const user = await User.create({ ...u, password: hashedPassword });
    createdUsers.push(user);
    console.log(`  ✓ ${user.role}: ${user.email} (password: ${u.password})`);
  }

  const adminUser = createdUsers.find((u) => u.role === 'admin');

  console.log('Creating financial records...');
  const now = new Date();
  const records = RECORD_TEMPLATES.map((r, i) => {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 5); // spread records over time
    return { ...r, date, createdBy: adminUser._id };
  });

  await FinancialRecord.insertMany(records);
  console.log(`  ✓ ${records.length} financial records created`);

  console.log('\nSeeding complete.');
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seeder error:', err.message);
  process.exit(1);
});
