import { createClient } from '@supabase/supabase-js'

// Supabase URL ve Anon Key’ini Supabase projenin ayarlarından alacaksın
const supabaseUrl = 'https://hulwbpvadlpkzdiqllji.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1bHdicHZhZGxwa3pkaXFsbGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NTM2NzQsImV4cCI6MjA3MDIyOTY3NH0.8B7WbVZjsOlV3klwRxSihQZDP6jP46Ud6DGwh1BhCV0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
