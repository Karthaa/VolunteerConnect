import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireAuth } from '../../../src/lib/auth';

// GET /api/users/registrations — returns current user's event registrations with event details
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const payload = requireAuth(req, res);
  if (!payload) return;

  try {
    const registrations = await prisma.eventRegistration.findMany({
      where: { userId: payload.userId },
      include: {
        event: {
          select: {
            id: true, title: true, category: true, date: true, time: true,
            location: true, remote: true, status: true,
            coordinator: { select: { name: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json(
      registrations.map((r) => ({
        id: r.id,
        status: r.status,
        matchScore: r.matchScore,
        createdAt: r.createdAt,
        event: r.event,
      }))
    );
  } catch (err) {
    console.error('[users/registrations] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
