import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const messages = await prisma.guestMessage.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: 'desc' },
      select: { id: true, guestSide: true, guestName: true, message: true, createdAt: true },
    })
    return NextResponse.json(messages)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { guestSide, guestName, message } = await request.json()
    if (!guestSide || !guestName || !message) {
      return NextResponse.json({ error: 'All fields required' }, { status: 400 })
    }
    const msg = await prisma.guestMessage.create({
      data: { guestSide, guestName, message, isApproved: false },
    })
    return NextResponse.json({ success: true, id: msg.id })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit message' }, { status: 500 })
  }
}
