import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';

// GET /api/certificates/[hash] — public certificate verification
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { hash } = req.query as { hash: string };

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
}
