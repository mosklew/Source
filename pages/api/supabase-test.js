import { supabase } from '../../lib/supabaseClient';

export default async function handler(req, res) {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      return res.status(200).json({ ok: false, error: error.message });
    }
    return res.status(200).json({ ok: true, data });
  } catch (error) {
    return res.status(200).json({ ok: false, error: error.message });
  }
}
