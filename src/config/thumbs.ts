import type { ImageMetadata } from 'astro';
import ayce from '../assets/thumbs/ayce.webp';
import ayceOnboarding from '../assets/thumbs/ayce-onboarding.webp';
import backroom from '../assets/thumbs/backroom.webp';
import dribbble from '../assets/thumbs/dribbble.webp';
import gunaka from '../assets/thumbs/gunaka.webp';
import hebe from '../assets/thumbs/hebe.webp';
import hoteely from '../assets/thumbs/hoteely.webp';
import omnichat from '../assets/thumbs/omnichat.webp';
import twincity from '../assets/thumbs/twincity.webp';
import undangan from '../assets/thumbs/undangan.webp';
import vantagelab from '../assets/thumbs/vantagelab.webp';

/**
 * Every project thumbnail on the site. All are 16:10 with a transparent
 * background, so the plate behind them follows light and dark mode.
 * They are drawn in code: edit design/thumbs/build.py and run it to rebuild.
 * Case studies are keyed by their work collection id.
 */
export interface Thumb {
  image: ImageMetadata;
  alt: string;
}

export const thumbs = {
  ayce: { image: ayce, alt: 'AYCE menu performance: dishes in four groups with plain names, such as Top performers and Popular, low profit' },
  hoteely: { image: hoteely, alt: 'Hoteely dashboard for the start of the day: 12 arrivals, 8 departures and the guest list' },
  vantagelab: { image: vantagelab, alt: 'VantageLab fear and greed index: Bitcoin at 35, labelled Fear, and Ethereum at 50, labelled Neutral' },
  ayceOnboarding: { image: ayceOnboarding, alt: 'AYCE setup before and after: one long form, then a first step that only asks for the business name' },
  twincity: { image: twincity, alt: 'TwinCity My Points screen: every way to earn or spend points, with the total underneath' },
  hebe: { image: hebe, alt: 'Hebe product page for tomatoes: price per kilo, quantity, Add to Cart and Request Quote' },
  omnichat: { image: omnichat, alt: 'OmniChat inbox: a bar above the message box says who the conversation is assigned to' },
  dribbble: { image: dribbble, alt: 'Desain Herru Adi di Dribbble dengan tulisan "Your data is complex. Your UI doesn\'t have to be."' },
  gunaka: { image: gunaka, alt: 'Tampilan aplikasi Gunaka untuk administrasi sekolah' },
  backroom: { image: backroom, alt: 'Dashboard admin toko Backroom' },
  undangan: { image: undangan, alt: 'Tampilan undangan pernikahan online di layar HP' },
} satisfies Record<string, Thumb>;

export const thumbFor = (id: string): Thumb | undefined => (thumbs as Record<string, Thumb>)[id];
