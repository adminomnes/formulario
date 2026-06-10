import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { generateNumeroInscripcion } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const supabase = createAdminClient()

    const numero_inscripcion = generateNumeroInscripcion()

    const data: Record<string, string | null> = {}
    const fields = [
      'nombre_social', 'nombre_legal', 'rut', 'fecha_nacimiento', 'edad',
      'direccion', 'ciudad', 'telefono', 'email', 'instagram', 'facebook',
      'tiktok', 'ocupacion', 'estudios', 'biografia', 'motivacion',
    ]

    for (const field of fields) {
      const value = formData.get(field)
      data[field] = typeof value === 'string' && value.trim() ? value.trim() : null
    }

    // Upload photos to Supabase Storage
    const fotoRostro = formData.get('foto_rostro') as File | null
    const fotoCuerpo = formData.get('foto_cuerpo_completo') as File | null

    let fotoRostroUrl: string | null = null
    let fotoCuerpoUrl: string | null = null

    if (fotoRostro) {
      const ext = fotoRostro.name.split('.').pop()
      const fileName = `rostro-${numero_inscripcion}.${ext}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('postulantes')
        .upload(`fotos/${fileName}`, fotoRostro, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) throw new Error('Error al subir foto de rostro')

      const { data: urlData } = supabase.storage
        .from('postulantes')
        .getPublicUrl(`fotos/${fileName}`)

      fotoRostroUrl = urlData.publicUrl
    }

    if (fotoCuerpo) {
      const ext = fotoCuerpo.name.split('.').pop()
      const fileName = `cuerpo-${numero_inscripcion}.${ext}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('postulantes')
        .upload(`fotos/${fileName}`, fotoCuerpo, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) throw new Error('Error al subir foto de cuerpo completo')

      const { data: urlData } = supabase.storage
        .from('postulantes')
        .getPublicUrl(`fotos/${fileName}`)

      fotoCuerpoUrl = urlData.publicUrl
    }

    const { error: insertError } = await supabase.from('postulantes').insert({
      numero_inscripcion,
      nombre_social: data.nombre_social,
      nombre_legal: data.nombre_legal,
      rut: data.rut,
      fecha_nacimiento: data.fecha_nacimiento,
      edad: data.edad ? parseInt(data.edad) : null,
      direccion: data.direccion,
      ciudad: data.ciudad,
      telefono: data.telefono,
      email: data.email,
      instagram: data.instagram,
      facebook: data.facebook,
      tiktok: data.tiktok,
      ocupacion: data.ocupacion,
      estudios: data.estudios,
      biografia: data.biografia,
      motivacion: data.motivacion,
      foto_rostro: fotoRostroUrl,
      foto_cuerpo_completo: fotoCuerpoUrl,
      estado: 'recibida',
    })

    if (insertError) throw insertError

    // Send confirmation email (if email service configured)
    try {
      if (data.email) {
        await sendConfirmationEmail(data.email, data.nombre_social!, numero_inscripcion)
      }
    } catch {
      // Email sending is optional; don't fail if not configured
    }

    return NextResponse.json({
      success: true,
      numero_inscripcion,
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al procesar la inscripción' },
      { status: 500 }
    )
  }
}

async function sendConfirmationEmail(to: string, nombre: string, numero: string) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) return

  const nodemailer = await import('nodemailer')
  const transporter = nodemailer.default.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  await transporter.sendMail({
    from: `"Miss Trans Taltal" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to,
    subject: 'Confirmación de Inscripción - Miss Trans Taltal 2026',
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;">
        <h1 style="color:#c9a84c;">¡Inscripción Confirmada!</h1>
        <p>Hola <strong>${nombre}</strong>,</p>
        <p>Tu inscripción para <strong>Miss Trans Taltal 2026</strong> ha sido recibida exitosamente.</p>
        <p style="font-size:24px;font-weight:bold;color:#6b2fa0;text-align:center;padding:20px;background:#f5f0ea;border-radius:8px;">
          N° de Inscripción: ${numero}
        </p>
        <p>Te mantendremos informada sobre los próximos pasos del certamen.</p>
        <p>¡Mucho éxito!</p>
        <hr style="border-color:#e8d48b;" />
        <p style="font-size:12px;color:#888;">Miss Trans Taltal 2026</p>
      </div>
    `,
  })
}
