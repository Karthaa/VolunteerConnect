import type { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import prisma from '../../../src/lib/prisma';
import { signToken } from '../../../src/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, email, password, role = 'VOLUNTEER', skills = [], location = '', phone = '' } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        role: ['VOLUNTEER', 'COORDINATOR', 'ADMIN'].includes(role) ? role : 'VOLUNTEER',
        skills: JSON.stringify(Array.isArray(skills) ? skills : []),
        location,
        phone,
      },
    });

    const token = signToken({ userId: user.id, email: user.email, role: user.role, name: user.name });
    return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error('[register] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
