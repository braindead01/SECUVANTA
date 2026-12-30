import bcrypt from 'bcrypt';
import readline from 'readline';
import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((resolve) => rl.question(q, resolve));

const run = async () => {
  await connectDB();
  const name = (await ask('Admin Name: ')).trim();
  const email = (await ask('Admin Email: ')).trim().toLowerCase();
  const password = await ask('Admin Password (min 8 chars): ');

  if (!name || !email || password.length < 8) {
    console.error('Invalid inputs. Password must be at least 8 characters.');
    process.exit(1);
  }

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('Admin with that email already exists.');
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.create({ name, email, passwordHash, role: 'admin' });
  console.log(`Admin account created for ${email}`);
  process.exit(0);
};

run().finally(() => rl.close());
