// Remembers which campaign brought the visitor (utm_* in the link) so the CRM can
// report leads per campaign. Kept for 30 days; a newer campaign link replaces it.
const KEY = 'eh_attribution';
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

type Attribution = { campaign?: string; utm_source?: string; utm_medium?: string };

export function captureAttribution() {
  try {
    const p = new URLSearchParams(window.location.search);
    const campaign = p.get('utm_campaign')?.trim().slice(0, 120);
    const utm_source = p.get('utm_source')?.trim().slice(0, 120);
    const utm_medium = p.get('utm_medium')?.trim().slice(0, 120);
    if (campaign || utm_source || utm_medium) {
      localStorage.setItem(KEY, JSON.stringify({ campaign, utm_source, utm_medium, at: Date.now() }));
    }
  } catch { /* ignore */ }
}

export function getAttribution(): Attribution {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!saved || Date.now() - saved.at > TTL_MS) return {};
    return { campaign: saved.campaign, utm_source: saved.utm_source, utm_medium: saved.utm_medium };
  } catch {
    return {};
  }
}
