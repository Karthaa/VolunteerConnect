import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../../src/lib/prisma';
import { requireRole } from '../../../../src/lib/auth';
import { computeMatchScore } from '../../../../src/lib/matching';

// GET /api/events/[id]/matches — returns AI-ranked list of volunteers for the event
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { id: eventId } = req.query as { id: string };
  const payload = requireRole(req, res, 'COORDINATOR');
  if (!payload) return;

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const registered = await prisma.eventRegistration.findMany({
      where: { eventId },
      select: { userId: true, matchScore: true, status: true, user: { select: { name: true, email: true, skills: true, location: true, trustScore: true } } },
    });

    const requiredSkills: string[] = JSON.parse(event.requiredSkills || '[]');
    const volunteers = registered.map((r) => {
      const skills: string[] = JSON.parse(r.user.skills || '[]');
      const score = computeMatchScore({
        volunteerSkills: skills,
        requiredSkills,
        volunteerLocation: r.user.location,
        eventLocation: event.location,
        eventRemote: event.remote,
        volunteerTrustScore: r.user.trustScore,
      });
      return {
        userId: r.userId,
        name: r.user.name,
        email: r.user.email,
        skills,
        location: r.user.location,
        trustScore: r.user.trustScore,
        matchScore: score,
        registrationStatus: r.status,
      };
    });

    volunteers.sort((a, b) => b.matchScore - a.matchScore);
    return res.status(200).json(volunteers);
  } catch (err) {
    console.error('[events/matches] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
