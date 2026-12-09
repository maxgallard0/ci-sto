import { supabase } from '@/lib/supabase';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function emailDomain(email: string) {
  return email.split('@')[1] ?? '';
}

export function isEmail(value: string) {
  return EMAIL.test(value);
}

/**
 * Checks the domain against public.allowed_email_domains.
 * The database checks it again at sign-up, so this is only for a clear message.
 */
export async function isUniversityEmail(email: string) {
  const { data, error } = await supabase
    .from('allowed_email_domains')
    .select('domain')
    .eq('domain', emailDomain(email))
    .maybeSingle();
  if (error) throw error;
  return data !== null;
}
