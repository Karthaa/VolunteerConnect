import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../../src/lib/prisma';
import { requireRole } from '../../../../src/lib/auth';

// GET  /api/events/[id]/registrations — list all registrations (coordinator only)
// PATCH /api/events/[id]/registrations — update a registration status
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id: eventId } = req.query as { id: string };
  const payload = requireRole(req, res, 'COORDINATOR');
  if (!payload) return;

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (req.method === 'GET') {
      const regs = await prisma.eventRegistration.findMany({
        where: { eventId },
        include: { user: { select: { id: true, name: true, email: true, skills: true, location: true, trustScore: true, verified: true } } },
        orderBy: { matchScore: 'desc' },
      });
      return res.status(200).json(
        regs.map((r) => ({
          ...r,
          user: { ...r.user, skills: JSON.parse(r.user.skills || '[]') },
        }))
      );
    }

    if (req.method === 'PATCH') {
      const { userId, status } = req.body;
      const allowed = ['PENDING', 'ACCEPTED', 'REJECTED', 'ATTENDED', 'COMPLETED'];
      if (!userId || !allowed.includes(status)) {
        return res.status(400).json({ error: 'userId and valid status are required' });
      }
      const updated = await prisma.eventRegistration.update({
        where: { userId_eventId: { userId, eventId } },
        data: { status },
      });

      if (status === 'COMPLETED') {
        await prisma.user.update({
          where: { id: userId },
          data: { trustScore: { increment: 5 } },
        });
      }
      return res.status(200).json(updated);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[events/registrations] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
