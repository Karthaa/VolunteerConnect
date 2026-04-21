import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';
import { requireRole } from '../../../src/lib/auth';

// POST /api/attendance/scan — coordinator scans a QR code
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const payload = requireRole(req, res, 'COORDINATOR');
  if (!payload) return;

  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'QR code is required' });

  try {
    const qr = await prisma.qRCode.findUnique({
      where: { code },
      include: {
        user: { select: { id: true, name: true, email: true, trustScore: true } },
        event: { select: { id: true, title: true, coordinatorId: true } },
      },
    });

    if (!qr) return res.status(404).json({ error: 'Invalid QR code' });
    if (qr.event.coordinatorId !== payload.userId && payload.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Forbidden: not your event' });
    }
    if (qr.scannedAt) {
      return res.status(409).json({ error: 'QR code already scanned', scannedAt: qr.scannedAt });
    }

    const [updatedQR] = await prisma.$transaction([
      prisma.qRCode.update({ where: { code }, data: { scannedAt: new Date() } }),
      prisma.eventRegistration.update({
        where: { userId_eventId: { userId: qr.userId, eventId: qr.eventId } },
        data: { status: 'ATTENDED' },
      }),
    ]);

    return res.status(200).json({
      success: true,
      volunteer: qr.user,
      event: qr.event,
      scannedAt: updatedQR.scannedAt,
    });
  } catch (err) {
    console.error('[attendance/scan] error:', err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
}
