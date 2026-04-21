import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireAuth, requireRole } from '../../../src/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      // Public: list events with optional filters
      const { category, status = 'UPCOMING', q } = req.query as Record<string, string>;
      const events = await prisma.event.findMany({
        where: {
          ...(status && status !== 'all' ? { status } : {}),
          ...(category ? { category } : {}),
          ...(q ? { OR: [{ title: { contains: q } }, { description: { contains: q } }] } : {}),
        },
        include: {
          coordinator: { select: { id: true, name: true, role: true } },
          _count: { select: { registrations: true } },
        },
        orderBy: { date: 'asc' },
      });
      return res.status(200).json(
        events.map((e) => ({
          ...e,
          requiredSkills: JSON.parse(e.requiredSkills || '[]'),
          tags: JSON.parse(e.tags || '[]'),
          registrationCount: e._count.registrations,
        }))
      );
    }

    if (req.method === 'POST') {
      // Coordinator only: create event
      const payload = requireRole(req, res, 'COORDINATOR');
      if (!payload) return;

      const { title, description, category, date, time, location, remote, requiredSkills, volunteersNeeded, tags } = req.body;
      if (!title || !description || !category || !date || !location) {
        return res.status(400).json({ error: 'title, description, category, date, location are required' });
      }

      const event = await prisma.event.create({
        data: {
          title,
          description,
          category,
          date: new Date(date),
          time: time || '09:00',
          location,
          remote: !!remote,
          requiredSkills: JSON.stringify(Array.isArray(requiredSkills) ? requiredSkills : []),
          volunteersNeeded: Number(volunteersNeeded) || 10,
          coordinatorId: payload.userId,
          tags: JSON.stringify(Array.isArray(tags) ? tags : []),
          status: 'UPCOMING',
        },
        include: { coordinator: { select: { id: true, name: true } } },
      });

      return res.status(201).json({
        ...event,
        requiredSkills: JSON.parse(event.requiredSkills || '[]'),
        tags: JSON.parse(event.tags || '[]'),
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('[events] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
