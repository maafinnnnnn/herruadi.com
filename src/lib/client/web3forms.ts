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
