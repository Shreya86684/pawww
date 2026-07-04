import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { seedDataInternal } from './src/utils/seedHelper.js';

dotenv.config();

const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/paww';

console.log(`Connecting to database for seeding: ${connStr}`);

const runSeed = async () => {
  try {
    await mongoose.connect(connStr);
    console.log('Database connected.');
    await seedDataInternal();
    process.exit(0);
  } catch (error) {
    console.error('Seeding command failure:', error);
    process.exit(1);
  }
};

runSeed();
