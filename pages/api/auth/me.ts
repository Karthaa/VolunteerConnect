import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireAuth } from '../../../src/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const payload = requireAuth(req, res);
  if (!payload) return;

  try {
    if (req.method === 'GET') {
      const user = await prisma.user.findUnique({
        where: { id: payload.userId },
        select: {
          id: true, name: true, email: true, role: true,
          skills: true, bio: true, location: true, phone: true,
          verified: true, trustScore: true, createdAt: true,
          _count: { select: { events: true, certificates: true } },
        },
      });
      if (!user) return res.status(404).json({ error: 'User not found' });
      return res.status(200).json({
        ...user,
        skills: JSON.parse(user.skills || '[]'),
      });
    }

    if (req.method === 'PATCH') {
      const { name, skills, bio, location, phone } = req.body;
      const updated = await prisma.user.update({
        where: { id: payload.userId },
        data: {
          ...(name && { name }),
          ...(skills !== undefined && { skills: JSON.stringify(Array.isArray(skills) ? skills : []) }),
          ...(bio !== undefined && { bio }),
          ...(location !== undefined && { location }),
          ...(phone !== undefined && { phone }),
        },
        select: {
          id: true, name: true, email: true, role: true,
          skills: true, bio: true, location: true, phone: true,
          verified: true, trustScore: true,
        },
      });
      return res.status(200).json({ ...updated, skills: JSON.parse(updated.skills || '[]') });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[me] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
