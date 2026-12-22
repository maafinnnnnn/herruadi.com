// Browser-only helpers shared by the /contact, /services and /hire forms.
import { WEB3FORMS_ENDPOINT } from '../../config/site';

/** POST a form to Web3Forms. Resolves on success, throws on any failure. */
export async function submitToWeb3Forms(formData: FormData): Promise<void> {
  const accessKey = String(formData.get('access_key') ?? '');
  if (!accessKey) throw new Error('Missing Web3Forms access key');

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || !json.success) throw new Error(json.message || `Web3Forms error ${res.status}`);
}

type Gtag = (command: string, name: string, params?: Record<string, unknown>) => void;

/** Send a GA4 event. gtag() is always defined by the layout (a no-op queue off
 *  production), so this never throws. */
export function track(name: string, params: Record<string, unknown> = {}): void {
  try {
    (window as unknown as { gtag?: Gtag }).gtag?.('event', name, params);
  } catch (_) {}
}

/** One delegated listener for every WhatsApp link on the site. Sends only the
 *  page key and the selected offer, never anything the visitor typed. */
export function initWhatsappTracking(): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest('a[href^="https://wa.me/"]');
    if (!link) return;
    const inquiry =
      link.closest<HTMLElement>('[data-inquiry]') ?? document.querySelector<HTMLElement>('[data-inquiry="inline"]');
    const offer = inquiry?.querySelector<HTMLSelectElement>('[data-offer-select]')?.value;
    track('whatsapp_click', {
      page: inquiry?.dataset.page ?? (location.pathname.replace(/^\/|\/$/g, '') || 'home'),
      ...(offer ? { offer } : {}),
    });
  });
}
