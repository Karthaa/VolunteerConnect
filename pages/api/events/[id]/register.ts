import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';
import prisma from '../../../../src/lib/prisma';
import { requireAuth } from '../../../../src/lib/auth';
import { computeMatchScore } from '../../../../src/lib/matching';

// POST /api/events/[id]/register  — volunteer registers for event
// DELETE /api/events/[id]/register — volunteer withdraws
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id: eventId } = req.query as { id: string };
  const payload = requireAuth(req, res);
  if (!payload) return;

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ error: 'Event not found' });

    if (req.method === 'POST') {
      const existing = await prisma.eventRegistration.findUnique({
        where: { userId_eventId: { userId: payload.userId, eventId } },
      });
      if (existing) return res.status(409).json({ error: 'Already registered' });

      const user = await prisma.user.findUnique({ where: { id: payload.userId } });
      if (!user) return res.status(404).json({ error: 'User not found' });

      const matchScore = computeMatchScore({
        volunteerSkills: JSON.parse(user.skills || '[]'),
        requiredSkills: JSON.parse(event.requiredSkills || '[]'),
        volunteerLocation: user.location,
        eventLocation: event.location,
        eventRemote: event.remote,
        volunteerTrustScore: user.trustScore,
      });

      const registration = await prisma.eventRegistration.create({
        data: { userId: payload.userId, eventId, matchScore, status: 'PENDING' },
      });

      const qrCode = crypto.randomBytes(16).toString('hex');
      await prisma.qRCode.create({ data: { userId: payload.userId, eventId, code: qrCode } });

      return res.status(201).json({ registration, qrCode, matchScore });
    }

    if (req.method === 'DELETE') {
      await prisma.eventRegistration.deleteMany({ where: { userId: payload.userId, eventId } });
      await prisma.qRCode.deleteMany({ where: { userId: payload.userId, eventId } });
      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[events/register] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
