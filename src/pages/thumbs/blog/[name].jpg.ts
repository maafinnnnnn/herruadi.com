import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import sharp from 'sharp';

export const prerender = true;

// Right-sized JPEG copies of each post's hero image. The uploads in
// public/images are up to 6 MB each; the blog list and the article hero use
// these instead, so nothing has to be resized by hand in the CMS.
const SIZES = { '': [1600, 900], '-sm': [560, 350] } as const;

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.flatMap((post) => {
    const file = post.data.heroImage && join(process.cwd(), 'public', decodeURIComponent(post.data.heroImage));
    if (!file || !existsSync(file)) return [];
    return Object.entries(SIZES).map(([suffix, size]) => ({
      params: { name: `${post.id}${suffix}` },
      props: { file, size },
    }));
  });
}

export async function GET({ props }: { props: { file: string; size: readonly [number, number] } }) {
  const [width, height] = props.size;
  const jpg = await sharp(readFileSync(props.file))
    .rotate()
    .resize(width, height, { fit: 'cover' })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
