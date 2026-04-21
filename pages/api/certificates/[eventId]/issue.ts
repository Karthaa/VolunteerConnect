import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';
import prisma from '../../../../src/lib/prisma';
import { requireRole } from '../../../../src/lib/auth';

// POST /api/certificates/[eventId]/issue — coordinator issues certificates
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { eventId } = req.query as { eventId: string };
  const payload = requireRole(req, res, 'COORDINATOR');
  if (!payload) return;

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const attended = await prisma.eventRegistration.findMany({
      where: { eventId, status: { in: ['ATTENDED', 'COMPLETED'] } },
      include: { user: { select: { id: true, name: true, email: true } } },
    });

    const { hours = 4 } = req.body;
    const issued: { userId: string; name: string; hash: string }[] = [];

    for (const reg of attended) {
      const existing = await prisma.certificate.findUnique({
        where: { userId_eventId: { userId: reg.userId, eventId } },
      });
      if (existing) {
        issued.push({ userId: reg.userId, name: reg.user.name, hash: existing.hash });
        continue;
      }

      const nonce = crypto.randomBytes(8).toString('hex');
      const hash = crypto
        .createHash('sha256')
        .update(`${reg.userId}:${eventId}:${event.title}:${payload.userId}:${hours}:${nonce}`)
        .digest('hex');

      const cert = await prisma.certificate.create({
        data: { userId: reg.userId, eventId, hours: Number(hours), hash, approved: true },
      });

      await prisma.eventRegistration.update({
        where: { userId_eventId: { userId: reg.userId, eventId } },
        data: { status: 'COMPLETED' },
      });

      await prisma.user.update({ where: { id: reg.userId }, data: { trustScore: { increment: 5 } } });

      issued.push({ userId: reg.userId, name: reg.user.name, hash: cert.hash });
    }

    return res.status(200).json({ issued, count: issued.length });
  } catch (err) {
    console.error('[certificates/issue] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
