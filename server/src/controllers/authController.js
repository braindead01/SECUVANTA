import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { env } from '../config/env.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.validatedBody;
    const admin = await Admin.findOne({ email }).select('+passwordHash');

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: admin._id, role: admin.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    res.cookie('secuvanta_token', token, {
      httpOnly: true,
      secure: env.isProd,
      sameSite: env.isProd ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
};

export const logout = (_req, res) => {
  res.clearCookie('secuvanta_token', {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
  });
  res.json({ success: true, message: 'Logged out successfully' });
};

export const me = (req, res) => {
  res.json({ success: true, admin: req.admin });
};
