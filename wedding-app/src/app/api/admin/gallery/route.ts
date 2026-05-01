import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminFromCookies } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function GET() {
  try {
    const images = await prisma.galleryImage.findMany({ orderBy: { displayOrder: 'asc' } })
    return NextResponse.json(images)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch gallery' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File
    const caption = formData.get('caption') as string || ''
    const visibleFor = formData.get('visibleFor') as string || 'Both'

    let imageUrl = ''
    if (file && file.size > 0) {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
      await mkdir(uploadsDir, { recursive: true })
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `gallery-${Date.now()}-${file.name.replace(/\s/g, '-')}`
      await writeFile(path.join(uploadsDir, filename), buffer)
      imageUrl = `/uploads/${filename}`
    }

    const count = await prisma.galleryImage.count()
    const image = await prisma.galleryImage.create({
      data: { imageUrl, caption, visibleFor, displayOrder: count + 1 },
    })
    return NextResponse.json(image)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id, ...data } = await request.json()
    const image = await prisma.galleryImage.update({ where: { id }, data })
    return NextResponse.json(image)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const admin = getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const { id } = await request.json()
    await prisma.galleryImage.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}
