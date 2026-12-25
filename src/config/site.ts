// Site-wide constants shared by pages and forms.

/** Web3Forms access key. Public by design: Web3Forms keys are meant to live in
 *  client-side code and only route submissions to the owner's inbox. Used by
 *  /contact, /services and /hire. */
export const WEB3FORMS_KEY = '300403c4-ddf2-4986-a35d-55bf68d27dc4';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export const CONTACT_EMAIL = 'hello@herruadi.com';

/** WhatsApp number in wa.me format (country code, no plus). Same as /hire. */
export const WHATSAPP_NUMBER = '6281319862989';

/** wa.me link with the message URL-encoded. */
export function waUrl(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Copy for the shared inquiry form (src/components/InquiryForm.astro). */
export interface InquiryFormCopy {
  fromName: string;
  subjectPrefix: string;
  labels: {
    name: string;
    contact: string;
    offer: string;
    message: string;
  };
  /** Extra optional "when do you need to start" select. Omit to hide it. */
  startDate?: { label: string; placeholder: string; options: string[] };
  /** Makes the message field optional. */
  messageOptional?: boolean;
  /** Label of the WhatsApp link shown when sending fails. */
  errorWa: string;
  contactPlaceholder: string;
  messagePlaceholder: string;
  /** Shown under a required field that was left empty. */
  errors: { name: string; contact: string; message?: string };
  submit: string;
  sending: string;
  footnote: string;
  success: string;
  error: string;
  waPrompt: string;
  waMessage: string;
}
