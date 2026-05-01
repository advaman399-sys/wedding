import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const [wedding, sideSettings, family, events, gallery, messages] = await Promise.all([
      prisma.weddingDetails.findFirst(),
      prisma.sideSettings.findFirst(),
      prisma.familyDetails.findFirst(),
      prisma.event.findMany({ where: { isVisible: true }, orderBy: { displayOrder: 'asc' } }),
      prisma.galleryImage.findMany({ orderBy: { displayOrder: 'asc' } }),
      prisma.guestMessage.findMany({
        where: { isApproved: true },
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: { id: true, guestSide: true, guestName: true, message: true, createdAt: true },
      }),
    ])
    return NextResponse.json({ wedding, sideSettings, family, events, gallery, messages })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
  }
}
