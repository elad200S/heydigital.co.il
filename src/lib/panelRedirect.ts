import { supabase } from '@/lib/supabase';

// The client's own management panel (served by the CRM under our domain).
export const CRM_PANEL_URL = 'https://panel.heydigital.co.il/panel';

// Sends the signed-in visitor to their own panel (the panel finds their site by email).
export const goToPanel = async (): Promise<boolean> => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    window.location.href = '/login';
    return false;
  }
  window.location.href = `${CRM_PANEL_URL}#sso=${encodeURIComponent(token)}`;
  return true;
};
