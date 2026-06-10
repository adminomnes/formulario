-- Create postulantes table
CREATE TABLE IF NOT EXISTS postulantes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  numero_inscripcion TEXT NOT NULL UNIQUE,
  nombre_social TEXT NOT NULL,
  nombre_legal TEXT,
  rut TEXT,
  fecha_nacimiento DATE,
  edad INTEGER,
  direccion TEXT,
  ciudad TEXT,
  telefono TEXT,
  email TEXT NOT NULL,
  instagram TEXT,
  facebook TEXT,
  tiktok TEXT,
  ocupacion TEXT,
  estudios TEXT,
  biografia TEXT,
  motivacion TEXT,
  foto_rostro TEXT,
  foto_cuerpo_completo TEXT,
  estado TEXT DEFAULT 'recibida' CHECK (estado IN ('recibida', 'en_revision', 'seleccionada', 'no_seleccionada')),
  fecha_postulacion TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for searches
CREATE INDEX IF NOT EXISTS idx_postulantes_nombre_social ON postulantes (nombre_social);
CREATE INDEX IF NOT EXISTS idx_postulantes_ciudad ON postulantes (ciudad);
CREATE INDEX IF NOT EXISTS idx_postulantes_estado ON postulantes (estado);
CREATE INDEX IF NOT EXISTS idx_postulantes_email ON postulantes (email);
CREATE INDEX IF NOT EXISTS idx_postulantes_numero ON postulantes (numero_inscripcion);

-- Enable Row Level Security
ALTER TABLE postulantes ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (for the registration form)
CREATE POLICY "Allow anonymous inserts" ON postulantes
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow service role full access
CREATE POLICY "Allow service role full access" ON postulantes
  USING (true)
  WITH CHECK (true);

-- Create storage bucket for photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('postulantes', 'postulantes', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to photos
CREATE POLICY "Public read access" ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'postulantes');

-- Allow authenticated uploads
CREATE POLICY "Authenticated uploads" ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'postulantes');
