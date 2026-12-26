import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

// Share cards. Same Signal look as the site in dark mode: condensed Archivo in
// capitals, one orange block, square pictures. Fonts are static cuts kept in
// src/assets/og-fonts because satori can't read the site's variable woff2, so
// the build no longer depends on Google Fonts being reachable.
export const OG = {
  bg: '#0c0e0d',
  bg2: '#161a18',
  ink: '#e9ece8',
  ink2: '#abb2ad',
  acc: '#ff7033',
  onAcc: '#0f1211',
  display: 'Archivo Condensed',
  body: 'Archivo',
};

const W = 1200;
const H = 630;

type Node = { type: string; props: Record<string, unknown> };
type Child = Node | string | (Node | string)[];

export const el = (style: Record<string, unknown>, children?: Child, type = 'div'): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, ...(children === undefined ? {} : { children }) },
});

/** A public or src image, cropped to size and inlined for satori. */
export async function ogImage(path: string, width: number, height: number, position = 'centre', background = '#ffffff'): Promise<string | null> {
  const file = join(process.cwd(), path);
  if (!existsSync(file)) return null;
  const buf = await sharp(readFileSync(file))
    .rotate()
    .resize(width * 2, height * 2, { fit: 'cover', position })
    .flatten({ background })
    .jpeg({ quality: 86 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

export const img = (src: string, width: number, height: number): Node => ({
  type: 'img',
  props: { src, width, height, style: { width, height } },
});

/** Display lines. `point` gets the orange block, like the homepage headline. */
export function ogTitle(lines: { text: string; point?: boolean }[], size: number): Node {
  return el(
    { flexDirection: 'column', alignItems: 'flex-start' },
    lines.map(({ text, point }) =>
      el(
        {
          fontFamily: OG.display,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 0.92,
          letterSpacing: size * -0.012,
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          color: point ? OG.onAcc : OG.ink,
          ...(point ? { background: OG.acc, padding: `0 ${size * 0.08}px`, marginLeft: 0 } : {}),
        },
        text
      )
    )
  );
}

export const ogText = (text: string, size: number, color = OG.ink2, extra: Record<string, unknown> = {}): Node =>
  el({ fontFamily: OG.body, fontWeight: 500, fontSize: size, lineHeight: 1.3, color, ...extra }, text);

/** Name left, address right, above one rule. */
export const ogFoot = (domain = 'herruadi.com'): Node =>
  el({ justifyContent: 'space-between', alignItems: 'flex-end', borderTop: `3px solid ${OG.ink}`, paddingTop: 18 }, [
    ogText('Herru Adi', 32, OG.ink),
    ogText(domain, 32),
  ]);

/** Type on the left; an optional full-height picture on the right. */
export function ogCard(body: Node[], picture?: { src: string; width: number } | null): Node {
  return el({ width: W, height: H, background: OG.bg }, [
    el({ flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '56px 60px 44px' }, body),
    ...(picture ? [img(picture.src, picture.width, H)] : []),
  ]);
}

export async function renderOgPng(tree: unknown): Promise<Response> {
  const satori = (await import('satori')).default;
  const { Resvg } = await import('@resvg/resvg-js');
  const font = (name: string) => readFileSync(join(process.cwd(), 'src/assets/og-fonts', name));

  const svg = await satori(tree as any, {
    width: W,
    height: H,
    fonts: [
      { name: OG.display, data: font('archivo-condensed-850.ttf'), weight: 900, style: 'normal' },
      { name: OG.body, data: font('archivo-500.ttf'), weight: 500, style: 'normal' },
    ],
  });
  const png = new Resvg(svg).render().asPng();

  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
