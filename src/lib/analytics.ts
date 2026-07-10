import { track } from '@vercel/analytics';

/**
 * Centralized conversion events. Safe no-ops until Vercel Web Analytics is
 * enabled for the project in the dashboard.
 */
export function trackLead(service?: string) {
  track('lead', service ? { service } : {});
}

export function trackWhatsApp(source: string) {
  track('whatsapp_click', { source });
}
