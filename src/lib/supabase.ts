import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type InquiryInsert = {
  organization_name: string;
  organization_type: string;
  contact_name: string;
  email: string;
  phone: string;
  message: string;
};
