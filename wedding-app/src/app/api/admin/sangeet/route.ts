import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookies } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const side = searchParams.get('side')
  const status = searchParams.get('status')
  const format = searchParams.get('format')
  const search = searchParams.get('search') || ''

  try {
    const where: any = {}
    if (side && side !== 'all') where.guestSide = side
    if (status && status !== 'all') where.danceInterestStatus = status
    if (search) {
      where.OR = [
        { guestName: { contains: search } },
        { performerName: { contains: search } },
        { songPreference: { contains: search } },
        { contactNumber: { contains: search } },
      ]
    }

    const performances = await prisma.sangeetPerformance.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    if (format === 'csv') {
      const headers = [
        'ID','Guest Side','Guest Name','Phone','Email','Dance Interest',
        'Performer Name','Number of Performers','Song Preference','Dance Style',
        'Contact Number','Preferred Duration','Group Name','Notes','Submitted At'
      ]
      const rows = performances.map(p => [
        p.id, p.guestSide, p.guestName, p.phone, p.email,
        p.danceInterestStatus, p.performerName, p.numberOfPerformers,
        `"${p.songPreference}"`, p.danceStyle, p.contactNumber,
        p.preferredDuration, `"${p.groupName}"`, `"${p.notes.replace(/"/g,'""')}"`,
        new Date(p.createdAt).toLocaleString()
      ])
      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="sangeet-${side || 'all'}-${Date.now()}.csv"`,
        },
      })
    }

    return NextResponse.json(performances)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch performances' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await request.json()
    await prisma.sangeetPerformance.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
