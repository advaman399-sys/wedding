import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookies } from '@/lib/auth'

export async function GET() {
  try {
    const [wedding, sideSettings, family] = await Promise.all([
      prisma.weddingDetails.findFirst(),
      prisma.sideSettings.findFirst(),
      prisma.familyDetails.findFirst(),
    ])
    return NextResponse.json({ wedding, sideSettings, family })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch wedding details' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const { type, data } = body

    if (type === 'wedding') {
      const result = await prisma.weddingDetails.upsert({
        where: { id: 1 },
        update: data,
        create: { id: 1, ...data },
      })
      return NextResponse.json(result)
    }

    if (type === 'sideSettings') {
      const result = await prisma.sideSettings.upsert({
        where: { id: 1 },
        update: data,
        create: { id: 1, ...data },
      })
      return NextResponse.json(result)
    }

    if (type === 'family') {
      const result = await prisma.familyDetails.upsert({
        where: { id: 1 },
        update: data,
        create: { id: 1, ...data },
      })
      return NextResponse.json(result)
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
  }
}
