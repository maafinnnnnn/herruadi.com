import { getCollection } from 'astro:content';
import { thumbFor } from '../../../config/thumbs';
import { OG, ogCard, ogFoot, ogImage, ogText, ogTitle, el, img, renderOgPng } from '../../../lib/og-template';

export const prerender = true;

// The same thumbnail as on the site.
const CROP = { w: 608, h: 380 };

export async function getStaticPaths() {
  const projects = await getCollection('work');
  return projects.map((project) => ({ params: { slug: project.id }, props: { project } }));
}

export async function GET({ props }: { props: { project: any } }) {
  const { project } = props;
  const src = thumbFor(project.id) ? await ogImage(`src/assets/thumbs/${project.id}.webp`, CROP.w, CROP.h, 'centre', '#dfe3de') : null;

  return renderOgPng(
    ogCard([
      el({ justifyContent: 'space-between', gap: 40 }, [
        el({ flexDirection: 'column', gap: 24, width: src ? 432 : 1000 }, [
          ogTitle([{ text: project.data.title }], src && project.data.title.length > 8 ? 92 : 136),
          ogText(project.data.oneliner, 34, OG.ink),
        ]),
        ...(src
          ? [
              img(src, CROP.w, CROP.h),
            ]
          : []),
      ]),
      ogFoot(),
    ])
  );
}
