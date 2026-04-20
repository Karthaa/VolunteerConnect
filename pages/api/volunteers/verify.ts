import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireAuth } from '../../../src/lib/auth';

// POST /api/volunteers/verify — submit Aadhaar/DigiLocker ID (simulated)
// GET  /api/volunteers/[id] — get a volunteer's public profile
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    // Identity verification (simulated Aadhaar integration)
    const payload = requireAuth(req, res);
    if (!payload) return;

    const { aadhaarId } = req.body;
    if (!aadhaarId || typeof aadhaarId !== 'string' || !/^\d{12}$/.test(aadhaarId.replace(/\s/g, ''))) {
      return res.status(400).json({ error: 'Valid 12-digit Aadhaar number is required' });
    }

    // Simulate Aadhaar verification (in production: call DigiLocker API)
    const cleaned = aadhaarId.replace(/\s/g, '');
    const user = await prisma.user.update({
      where: { id: payload.userId },
      data: { aadhaarId: cleaned, verified: true, trustScore: { increment: 20 } },
      select: { id: true, name: true, verified: true, trustScore: true },
    });

    return res.status(200).json({ success: true, user, message: 'Identity verified successfully' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
