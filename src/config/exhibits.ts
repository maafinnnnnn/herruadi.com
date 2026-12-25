import type { ImageMetadata } from 'astro';
import ayce from '../assets/exhibits/ayce-menu-performance.png';
import hoteely from '../assets/exhibits/hoteely-calendar.png';
import vantagelab from '../assets/exhibits/vantagelab-daily-dose.png';

/**
 * One cropped piece of real product UI per case, shown in the Case Log
 * (homepage and /work). Keyed by the work collection id.
 *
 * `mark` is the orange frame around the decision, in % of the image.
 * Update it whenever the crop changes.
 */
export interface Exhibit {
  image: ImageMetadata;
  alt: string;
  /** Old wording, shown struck through before the note. */
  struck?: string;
  note: string;
  mark: { x: number; y: number; w: number; h: number };
}

const pct = (x: number, y: number, w: number, h: number) => ({
  x: (x / 640) * 100,
  y: (y / 400) * 100,
  w: (w / 640) * 100,
  h: (h / 400) * 100,
});

export const exhibits: Record<string, Exhibit> = {
  ayce: {
    image: ayce,
    alt: 'AYCE Menu Performance screen: a group labelled Popular, low profit, with the dish list and the same labels beside it',
    struck: 'Plowhorses',
    note: 'Popular, low profit',
    mark: pct(16, 203, 156, 27),
  },
  hoteely: {
    image: hoteely,
    alt: 'Hoteely booking calendar: rooms as rows, days as columns, with the column for today highlighted',
    note: 'Today, marked across every room',
    mark: pct(142, 2, 72, 396),
  },
  vantagelab: {
    image: vantagelab,
    alt: 'VantageLab Daily Dose screen: the Bitcoin fear and greed score of 35 carries a Fear label',
    note: 'A score of 35 is labelled Fear',
    mark: pct(568, 72, 51, 29),
  },
};
