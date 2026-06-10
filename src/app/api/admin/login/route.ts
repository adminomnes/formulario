import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
      )
    }

    const token = Buffer.from(`${username}:${password}`).toString('base64')

    const response = NextResponse.json({ success: true, token })

    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    })

    return response
  } catch {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
