import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bmrcmninhbhxfbkyqwta.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtcmNtbmluaGJoeGZia3lxd3RhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMTIzMjYsImV4cCI6MjA3Mzg4ODMyNn0.f8AVtYXqqaKOWSUV-H1S_RvZazwaTurC71MA-cizDxk'

export const supabase = createClient(supabaseUrl, supabaseKey)
