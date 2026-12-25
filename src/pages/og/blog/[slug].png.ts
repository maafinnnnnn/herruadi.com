import { getCollection } from 'astro:content';
import { OG, ogCard, ogFoot, ogImage, ogText, el, renderOgPng } from '../../../lib/og-template';

export const prerender = true;

const PICTURE = 400;

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: { props: { post: any } }) {
  const { title, category, heroImage } = props.post.data;
  const src = heroImage ? await ogImage(`public${decodeURIComponent(heroImage)}`, PICTURE, 630) : null;
  // Long titles get smaller type instead of being cut off.
  const size = title.length > 90 ? 64 : title.length > 80 ? 72 : title.length > 52 ? 84 : title.length > 35 ? 100 : 124;

  return renderOgPng(
    ogCard(
      [
        el({ flexDirection: 'column', gap: 22 }, [
          ogText(category, 30, OG.acc),
          el(
            {
              fontFamily: OG.display,
              fontWeight: 900,
              fontSize: size,
              lineHeight: 0.96,
              letterSpacing: size * -0.01,
              textTransform: 'uppercase',
              color: OG.ink,
            },
            title
          ),
        ]),
        ogFoot(),
      ],
      src ? { src, width: PICTURE } : null
    )
  );
}
