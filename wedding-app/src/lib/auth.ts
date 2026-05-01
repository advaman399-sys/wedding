import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'

const JWT_SECRET = process.env.JWT_SECRET || 'wedding-secret-key-change-in-production'

export function generateToken(email: string): string {
  return jwt.sign({ email, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): { email: string; role: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { email: string; role: string }
  } catch {
    return null
  }
}

export function getAdminFromCookies(): { email: string; role: string } | null {
  try {
    const cookieStore = cookies()
    const token = cookieStore.get('admin-token')?.value
    if (!token) return null
    return verifyToken(token)
  } catch {
    return null
  }
}

export function isValidAdmin(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@wedding.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
  return email === adminEmail && password === adminPassword
}
