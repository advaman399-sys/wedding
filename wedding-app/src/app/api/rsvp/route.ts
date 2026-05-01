import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      guestSide, guestName, phone, email, numberOfGuests,
      attendingEvents, foodPreference, accommodationRequired,
      transportRequired, message, danceInterest,
      // Dance performance fields
      performerName, numberOfPerformers, songPreference,
      danceStyle, contactNumber, preferredDuration, groupName, notes,
    } = body

    if (!guestSide || !guestName || !phone) {
      return NextResponse.json({ error: 'Guest side, name and phone are required' }, { status: 400 })
    }

    const rsvp = await prisma.rSVP.create({
      data: {
        guestSide,
        guestName,
        phone,
        email: email || '',
        numberOfGuests: parseInt(numberOfGuests) || 1,
        attendingEvents: JSON.stringify(attendingEvents || []),
        foodPreference: foodPreference || 'Vegetarian',
        accommodationRequired: !!accommodationRequired,
        transportRequired: !!transportRequired,
        message: message || '',
        danceInterest: danceInterest || 'No',
      },
    })

    // Save dance performance if interested
    if (danceInterest === 'Yes' || danceInterest === 'Maybe') {
      await prisma.sangeetPerformance.create({
        data: {
          rsvpId: rsvp.id,
          guestSide,
          guestName,
          phone,
          email: email || '',
          danceInterestStatus: danceInterest,
          performerName: performerName || guestName,
          numberOfPerformers: parseInt(numberOfPerformers) || 1,
          songPreference: songPreference || '',
          danceStyle: danceStyle || '',
          contactNumber: contactNumber || phone,
          preferredDuration: preferredDuration || '',
          groupName: groupName || '',
          notes: notes || '',
        },
      })
    }

    return NextResponse.json({ success: true, id: rsvp.id })
  } catch (error) {
    console.error('RSVP error:', error)
    return NextResponse.json({ error: 'Failed to submit RSVP' }, { status: 500 })
  }
}
