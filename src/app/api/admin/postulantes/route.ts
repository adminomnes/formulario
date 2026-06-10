import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '@/lib/constants'
import * as XLSX from 'xlsx'

function checkAuth(request: NextRequest) {
  const token = request.cookies.get('admin_token')?.value
  if (!token) return false
  const expected = Buffer.from(`${ADMIN_USERNAME}:${ADMIN_PASSWORD}`).toString('base64')
  return token === expected
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const supabase = createAdminClient()
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''
  const ciudad = searchParams.get('ciudad') || ''
  const format = searchParams.get('format')

  let query = supabase.from('postulantes').select('*').order('fecha_postulacion', { ascending: false })

  if (search) {
    query = query.or(
      `nombre_social.ilike.%${search}%,nombre_legal.ilike.%${search}%,email.ilike.%${search}%,numero_inscripcion.ilike.%${search}%`
    )
  }

  if (ciudad) {
    query = query.ilike('ciudad', `%${ciudad}%`)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  if (format === 'excel') {
    const excelData = data.map((p) => ({
      'N° Inscripción': p.numero_inscripcion,
      'Nombre Social': p.nombre_social,
      'Nombre Legal': p.nombre_legal || '',
      RUT: p.rut || '',
      Edad: p.edad || '',
      Ciudad: p.ciudad || '',
      Teléfono: p.telefono || '',
      Email: p.email,
      Instagram: p.instagram || '',
      Facebook: p.facebook || '',
      TikTok: p.tiktok || '',
      Ocupación: p.ocupacion || '',
      Estudios: p.estudios || '',
      Estado: p.estado,
      'Fecha Postulación': p.fecha_postulacion,
    }))

    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(excelData)
    XLSX.utils.book_append_sheet(wb, ws, 'Postulantes')
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' })

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename=postulantes.xlsx',
      },
    })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const supabase = createAdminClient()
  const { id, estado } = await request.json()

  const validEstados = ['recibida', 'en_revision', 'seleccionada', 'no_seleccionada']
  if (!validEstados.includes(estado)) {
    return NextResponse.json({ error: 'Estado no válido' }, { status: 400 })
  }

  const { error } = await supabase
    .from('postulantes')
    .update({ estado })
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
