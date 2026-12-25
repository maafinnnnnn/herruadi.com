import { jasaId as content } from '../../config/hire/jasa';
import { OG, ogCard, ogFoot, ogText, ogTitle, el, renderOgPng } from '../../lib/og-template';

export const prerender = true;

// Type-only card (no photo) so the title stays large enough to read at
// LinkedIn / WhatsApp thumbnail sizes.
export async function GET() {
  const [first, second] = content.og.title;
  return renderOgPng(
    ogCard([
      el({ flexDirection: 'column', gap: 32 }, [
        ogTitle([{ text: first }, { text: second, point: true }], 176),
        ogText(content.og.subtitle, 34, OG.ink),
      ]),
      ogFoot(content.og.domain),
    ])
  );
}
