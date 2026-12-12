-- ============================================================================
-- SKEMA DATABASE SUPABASE — UNDANGAN ADAT BATAK DAUD & WATI
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Tabel Konfirmasi Kehadiran (RSVP)
CREATE TABLE IF NOT EXISTS public.rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text DEFAULT '',
  relation text DEFAULT '',
  guest_count integer NOT NULL DEFAULT 1 CHECK (guest_count > 0),
  attendance text NOT NULL CHECK (attendance IN ('hadir', 'virtual', 'berhalangan')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Tabel Ucapan & Doa Restu Tamu
CREATE TABLE IF NOT EXISTS public.wishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  relation text DEFAULT 'Tamu Undangan',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Berikan hak akses skema & tabel untuk role anon / authenticated
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, DELETE ON public.rsvps TO anon, authenticated;
GRANT SELECT, INSERT ON public.wishes TO anon, authenticated;

-- 4. Aktifkan Row Level Security (RLS)
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;

-- 5. Policy akses publik (anon) untuk form undangan & panel admin statis
DROP POLICY IF EXISTS "Allow public insert rsvps" ON public.rsvps;
CREATE POLICY "Allow public insert rsvps"
  ON public.rsvps FOR INSERT TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public select rsvps" ON public.rsvps;
CREATE POLICY "Allow public select rsvps"
  ON public.rsvps FOR SELECT TO anon
  USING (true);

DROP POLICY IF EXISTS "Allow public delete rsvps" ON public.rsvps;
CREATE POLICY "Allow public delete rsvps"
  ON public.rsvps FOR DELETE TO anon
  USING (true);

DROP POLICY IF EXISTS "Allow public insert wishes" ON public.wishes;
CREATE POLICY "Allow public insert wishes"
  ON public.wishes FOR INSERT TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public select wishes" ON public.wishes;
CREATE POLICY "Allow public select wishes"
  ON public.wishes FOR SELECT TO anon
  USING (true);
