import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';

// GET /api/certificates/[eventId] — public certificate verification by hash value
// The dynamic segment is named eventId to match the sibling [eventId]/ directory,
// but it accepts a certificate hash value (e.g. /api/certificates/<sha256-hash>)
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { eventId: hash } = req.query as { eventId: string };

  try {
    const cert = await prisma.certificate.findUnique({
      where: { hash },
      include: {
        user: { select: { id: true, name: true, email: true } },
        event: { select: { id: true, title: true, date: true, category: true, location: true, coordinator: { select: { name: true } } } },
      },
    });

    if (!cert) return res.status(404).json({ error: 'Certificate not found or invalid hash' });

    return res.status(200).json({
      valid: cert.approved,
      certificate: {
        id: cert.id,
        hash: cert.hash,
        hours: cert.hours,
        issuedAt: cert.issuedAt,
        approved: cert.approved,
        volunteer: cert.user,
        event: cert.event,
      },
    });
  } catch (err) {
    console.error('[certificates/hash] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
