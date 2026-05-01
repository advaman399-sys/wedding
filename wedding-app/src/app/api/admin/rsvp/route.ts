import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookies } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const side = searchParams.get('side')
  const format = searchParams.get('format')
  const search = searchParams.get('search') || ''

  try {
    const where: any = {}
    if (side && side !== 'all') where.guestSide = side
    if (search) {
      where.OR = [
        { guestName: { contains: search } },
        { phone: { contains: search } },
        { email: { contains: search } },
      ]
    }

    const rsvps = await prisma.rSVP.findMany({
      where,
      include: { dancePerformance: true },
      orderBy: { createdAt: 'desc' },
    })

    if (format === 'csv') {
      const headers = [
        'ID','Guest Side','Guest Name','Phone','Email','Number of Guests',
        'Attending Events','Food Preference','Accommodation','Transport',
        'Dance Interest','Message','Submitted At'
      ]
      const rows = rsvps.map(r => [
        r.id, r.guestSide, r.guestName, r.phone, r.email,
        r.numberOfGuests, r.attendingEvents, r.foodPreference,
        r.accommodationRequired ? 'Yes' : 'No',
        r.transportRequired ? 'Yes' : 'No',
        r.danceInterest, `"${r.message.replace(/"/g, '""')}"`,
        new Date(r.createdAt).toLocaleString()
      ])
      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="rsvp-${side || 'all'}-${Date.now()}.csv"`,
        },
      })
    }

    return NextResponse.json(rsvps)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch RSVPs' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await request.json()
    await prisma.rSVP.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
