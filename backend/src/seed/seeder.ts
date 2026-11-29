import { connectDB } from '../config/database.js';
import Admin from '../modules/admin/admin.model.js';
import { AdminDocument } from '../modules/admin/admin.types.js';
import { adminSeedData } from './seedData.js';

async function seedAdmin() {
  await connectDB();

  const existingAdmin = await (Admin as any).findOne({ email: adminSeedData.email }).lean().exec() as AdminDocument | null;
  if (existingAdmin) {
    console.log('Admin already exists');
    process.exit(0);
  }

  const admin = new Admin(adminSeedData);
  await admin.save();
  console.log('Admin created successfully');
  process.exit(0);
}

async function destroyAdmin() {
  await connectDB();

  const result = await (Admin as any).deleteMany({});
  console.log(`${result.deletedCount} admin(s) deleted`);
  process.exit(0);
}

const args = process.argv.slice(2);
if (args.includes('-d') || args.includes('--destroy')) {
  destroyAdmin();
} else {
  seedAdmin();
}