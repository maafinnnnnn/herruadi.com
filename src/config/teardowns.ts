import type { ImageMetadata } from 'astro';
import ayceBefore from '../assets/teardowns/ayce-before.png';
import ayceAfter from '../assets/teardowns/ayce-after.png';
import ayceFiltered from '../assets/teardowns/ayce-filtered.png';
import hoteelyDashboard from '../assets/teardowns/hoteely-dashboard.png';
import vantageDailyDose from '../assets/teardowns/vantagelab-daily-dose.png';

/**
 * Case study visuals, keyed by the work collection id.
 *
 * teardown: one screen at full width with numbered frames, one per decision.
 * compare:  draggable before/after of the same screen.
 *
 * All rectangles are [x, y, width, height] in the coordinates of `size`.
 * Every note must be visible in the screen or stated in the case study.
 */
type Rect = [number, number, number, number];

export interface Teardown {
  image: ImageMetadata;
  alt: string;
  size: [number, number];
  /** 'hero' replaces the case's opening image; default sits after Decisions. */
  slot?: 'hero' | 'body';
  notes: {
    title: string;
    body: string;
    mark: Rect;
    /** Side the number hangs off, so it never covers the UI. Default left. */
    side?: 'right';
    /** What phones show next to the note, where the full screen is too small. */
    crop: Rect;
  }[];
}

export interface Compare {
  before: ImageMetadata;
  after: ImageMetadata;
  beforeAlt: string;
  afterAlt: string;
  beforeNote: string;
  afterNote: string;
}

interface CaseVisuals {
  teardown?: Teardown;
  compare?: Compare;
  /** Gallery images already shown above, so they are not repeated. */
  covers?: string[];
  /** Titles of decisions the teardown already tells, so the text is not repeated. */
  toldInTeardown?: string[];
}

export const caseVisuals: Record<string, CaseVisuals> = {
  ayce: {
    compare: {
      before: ayceBefore,
      after: ayceAfter,
      beforeAlt: 'Menu Performance, earlier version: a scatter plot with Star, Plowhorse, Puzzle and Dog quadrants',
      afterAlt: 'Menu Performance, redesign: four groups with plain names beside the list of dishes',
      beforeNote: 'A matrix you had to decode.',
      afterNote: 'Plain labels, with the dishes beside them.',
    },
    teardown: {
      image: ayceFiltered,
      alt: 'Menu Performance with the Top performers group selected and three dishes listed',
      size: [1215, 708],
      notes: [
        {
          title: 'What the group is worth',
          body: "Each group shows its share of the menu's contribution margin.",
          mark: [345, 174, 262, 209],
          crop: [40, 160, 590, 240],
        },
        {
          title: 'Only those dishes',
          body: 'Select a group, and the list shows only what belongs to it.',
          mark: [628, 135, 555, 204],
          side: 'right',
          crop: [620, 86, 480, 260],
        },
        {
          title: 'A way back',
          body: 'The active filter stays in view, with one click to clear it.',
          mark: [1031, 640, 147, 34],
          crop: [625, 622, 590, 86],
        },
      ],
    },
    toldInTeardown: ['Put the answer next to the chart'],
    covers: [
      '/images/uploads/1.1 Data ready - Before.png',
      '/images/uploads/1.1 Data ready - After.png',
      '/images/uploads/1.1 Data ready - Filter.png',
    ],
  },
  hoteely: {
    toldInTeardown: ['Today comes first'],
    teardown: {
      image: hoteelyDashboard,
      alt: 'Hoteely dashboard: four figures for today, a guest list with tabs, and the sales activity of the day',
      size: [1300, 843],
      slot: 'hero',
      notes: [
        {
          title: 'Today in four numbers',
          body: 'It opens with arrivals, departures, units booked and daily rate.',
          mark: [115, 177, 1171, 108],
          crop: [115, 140, 590, 160],
        },
        {
          title: 'Then the guests',
          body: 'Guest lists sit below, split by arrivals, departures and stayovers.',
          mark: [138, 358, 536, 100],
          crop: [122, 300, 570, 340],
        },
        {
          title: 'Act in the same row',
          body: 'The actions for each guest sit beside their name and status.',
          mark: [572, 474, 98, 286],
          side: 'right',
          crop: [280, 474, 410, 250],
        },
      ],
    },
  },
  vantagelab: {
    toldInTeardown: ['Open with today', 'Say what the number means'],
    teardown: {
      image: vantageDailyDose,
      alt: 'VantageLab Daily Dose: mood, biggest mover and next event, a written market brief, and the Fear and Greed Index',
      size: [1204, 518],
      notes: [
        {
          title: 'Open with today',
          body: 'Daily Dose starts with market mood, the biggest mover and the next event.',
          mark: [27, 122, 810, 121],
          crop: [20, 114, 560, 136],
        },
        {
          title: 'Then say it in words',
          body: 'A short written brief follows the figures.',
          mark: [27, 249, 624, 66],
          crop: [20, 240, 640, 84],
        },
        {
          title: 'Say what the number means',
          body: 'A score of 35 is labelled Fear. News is tagged Bullish or Bearish.',
          mark: [873, 72, 298, 184],
          side: 'right',
          crop: [861, 20, 343, 240],
        },
      ],
    },
    covers: ['/images/projects/vantagelab/Assets/Vantage - AI-Powered Crypto Dashboard.svg'],
  },
};
