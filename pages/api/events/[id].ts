import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireAuth, getTokenFromRequest } from '../../../src/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query as { id: string };

  try {
    if (req.method === 'GET') {
      const event = await prisma.event.findUnique({
        where: { id },
        include: {
          coordinator: { select: { id: true, name: true, email: true } },
          _count: { select: { registrations: true, certificates: true } },
        },
      });
      if (!event) return res.status(404).json({ error: 'Event not found' });

      const payload = getTokenFromRequest(req);
      let userRegistration = null;
      let userQR = null;
      if (payload) {
        userRegistration = await prisma.eventRegistration.findUnique({
          where: { userId_eventId: { userId: payload.userId, eventId: id } },
        });
        if (userRegistration) {
          userQR = await prisma.qRCode.findUnique({
            where: { userId_eventId: { userId: payload.userId, eventId: id } },
          });
        }
      }

      return res.status(200).json({
        ...event,
        requiredSkills: JSON.parse(event.requiredSkills || '[]'),
        tags: JSON.parse(event.tags || '[]'),
        registrationCount: event._count.registrations,
        certificateCount: event._count.certificates,
        userRegistration,
        userQRCode: userQR?.code ?? null,
      });
    }

    if (req.method === 'PATCH') {
      const payload = requireAuth(req, res);
      if (!payload) return;

      const event = await prisma.event.findUnique({ where: { id } });
      if (!event) return res.status(404).json({ error: 'Event not found' });
      if (event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const { title, description, category, date, time, location, remote, requiredSkills, volunteersNeeded, status, tags } = req.body;
      const updated = await prisma.event.update({
        where: { id },
        data: {
          ...(title && { title }),
          ...(description && { description }),
          ...(category && { category }),
          ...(date && { date: new Date(date) }),
          ...(time && { time }),
          ...(location && { location }),
          ...(remote !== undefined && { remote }),
          ...(requiredSkills !== undefined && { requiredSkills: JSON.stringify(Array.isArray(requiredSkills) ? requiredSkills : []) }),
          ...(volunteersNeeded !== undefined && { volunteersNeeded: Number(volunteersNeeded) }),
          ...(status && { status }),
          ...(tags !== undefined && { tags: JSON.stringify(Array.isArray(tags) ? tags : []) }),
        },
      });
      return res.status(200).json({ ...updated, requiredSkills: JSON.parse(updated.requiredSkills || '[]'), tags: JSON.parse(updated.tags || '[]') });
    }

    if (req.method === 'DELETE') {
      const payload = requireAuth(req, res);
      if (!payload) return;

      const event = await prisma.event.findUnique({ where: { id } });
      if (!event) return res.status(404).json({ error: 'Event not found' });
      if (event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Forbidden' });
      }

      await prisma.event.delete({ where: { id } });
      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[events/id] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
