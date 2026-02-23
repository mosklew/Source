import { supabase } from './supabaseClient';

export async function listNodes() {
  const { data, error } = await supabase.from('nodes').select('*');
  return { data, error };
}

export async function createNode({ title }) {
  const { data, error } = await supabase.from('nodes').insert([{ title }]).select().single();
  return { data, error };
}
