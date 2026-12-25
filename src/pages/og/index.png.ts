import { ogCard, ogFoot, ogImage, ogText, ogTitle, el, renderOgPng } from '../../lib/og-template';

export const prerender = true;

export async function GET() {
  const photo = await ogImage('public/images/about.jpg', 420, 630, 'top');
  return renderOgPng(
    ogCard(
      [
        el({ flexDirection: 'column', gap: 28 }, [
          ogTitle(
            [
              { text: 'Great design' },
              { text: "won't save" },
              { text: 'a broken business.', point: true },
            ],
            96
          ),
          ogText('Strategic Design Partner', 34),
        ]),
        ogFoot(),
      ],
      photo ? { src: photo, width: 420 } : null
    )
  );
}
