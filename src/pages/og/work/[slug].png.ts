import { getCollection } from 'astro:content';
import { exhibits } from '../../../config/exhibits';
import { OG, ogCard, ogFoot, ogImage, ogText, ogTitle, el, img, renderOgPng } from '../../../lib/og-template';

export const prerender = true;

// The Case Log crop, with the same orange frame, is the picture on the card.
const FILES: Record<string, string> = {
  ayce: 'ayce-menu-performance.png',
  hoteely: 'hoteely-calendar.png',
  vantagelab: 'vantagelab-daily-dose.png',
};
const CROP = { w: 608, h: 380 };

export async function getStaticPaths() {
  const projects = await getCollection('work');
  return projects.map((project) => ({ params: { slug: project.id }, props: { project } }));
}

export async function GET({ props }: { props: { project: any } }) {
  const { project } = props;
  const ex = exhibits[project.id];
  const src = FILES[project.id] ? await ogImage(`src/assets/exhibits/${FILES[project.id]}`, CROP.w, CROP.h) : null;

  return renderOgPng(
    ogCard([
      el({ justifyContent: 'space-between', gap: 40 }, [
        el({ flexDirection: 'column', gap: 24, width: src ? 432 : 1000 }, [
          ogTitle([{ text: project.data.title }], src && project.data.title.length > 8 ? 92 : 136),
          ogText(project.data.oneliner, 34, OG.ink),
        ]),
        ...(src
          ? [
              el({ position: 'relative', width: CROP.w, height: CROP.h }, [
                img(src, CROP.w, CROP.h),
                el({
                  position: 'absolute',
                  left: (ex.mark.x / 100) * CROP.w,
                  top: (ex.mark.y / 100) * CROP.h,
                  width: (ex.mark.w / 100) * CROP.w,
                  height: (ex.mark.h / 100) * CROP.h,
                  border: `4px solid ${OG.acc}`,
                }),
              ]),
            ]
          : []),
      ]),
      ogFoot(),
    ])
  );
}
