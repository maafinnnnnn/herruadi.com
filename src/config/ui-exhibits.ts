import type { ImageMetadata } from 'astro';
import before1 from '../assets/ui-exhibits/ayce-before-1.png';
import before2 from '../assets/ui-exhibits/ayce-before-2.png';
import after1 from '../assets/ui-exhibits/ayce-after-1.png';
import after2 from '../assets/ui-exhibits/ayce-after-2.png';
import after3 from '../assets/ui-exhibits/ayce-after-3.png';
import after4 from '../assets/ui-exhibits/ayce-after-4.png';
import twincity from '../assets/ui-exhibits/twincity-points.png';
import omnichat from '../assets/ui-exhibits/omnichat-inbox.png';
import hebe from '../assets/ui-exhibits/hebe-product.png';
import innoark from '../assets/ui-exhibits/innoark-solutions.png';

/**
 * UI Exhibits, below the case studies on /work. Each one is a single screen
 * and the one decision to look at. Images are crops of Herru's own Dribbble
 * shots. `mark` is the orange frame in % of the image.
 *
 * `kind` ends in "from Dribbble" where it is not settled yet whether the
 * piece was client work or a concept. Update the wording once it is.
 */
export interface UiExhibit {
  id: string;
  title: string;
  kind: string;
  note: string;
  href: string;
  image: ImageMetadata;
  alt: string;
  mark?: { x: number; y: number; w: number; h: number };
}

const box = (img: ImageMetadata, x: number, y: number, w: number, h: number) => ({
  x: (x / img.width) * 100,
  y: (y / img.height) * 100,
  w: (w / img.width) * 100,
  h: (h / img.height) * 100,
});

export const onboarding = {
  title: 'AYCE onboarding',
  kind: 'Restaurant software, in pilot',
  struck: 'Two dense pages',
  note: 'Four steps, one decision each',
  href: 'https://dribbble.com/shots/27673986-B2B-SaaS-Onboarding-From-Dense-Form-to-Guided-Steps',
  before: [
    { image: before1, alt: 'Earlier setup form, page one: name, address, phone, email and eight cuisine types on one page' },
    { image: before2, alt: 'Earlier setup form, page two: currency, outlet, address, team invites and opening hours on one page' },
  ],
  after: [
    { image: after1, alt: 'Step 1 of 4: only the business name' },
    { image: after2, alt: 'Step 2 of 4: only the type of cuisine' },
    { image: after3, alt: 'Step 3 of 4: only the operating currency' },
    { image: after4, alt: 'Step 4 of 4: only the name of the first outlet' },
  ],
};

/** Two columns on wide screens, in reading order on phones. */
export const uiExhibits: { left: UiExhibit[]; right: UiExhibit[] } = {
  left: [
    {
      id: 'twincity',
      title: 'TwinCity',
      kind: 'Home swapping, mobile app',
      note: 'Every way to earn or spend a point, in one list',
      href: 'https://dribbble.com/shots/27219355-TwinCity-Premium-Home-Swapping-Wellness-Community-Platform',
      image: twincity,
      alt: 'TwinCity My Points screen: welcome bonus, nights hosted, referrals, quick replies and points spent, with the total underneath',
      mark: box(twincity, 72, 269, 541, 556),
    },
    {
      id: 'innoark',
      title: 'Innoark',
      kind: 'Company website redesign',
      note: 'Four solutions, one color each',
      href: 'https://dribbble.com/shots/27165270-Innoark-Redesigning-Operations-for-Sustainable-Enterprises',
      image: innoark,
      alt: 'Innoark Our Solutions section: four cards in orange, blue, purple and green',
    },
  ],
  right: [
    {
      id: 'hebe',
      title: 'Hebe',
      kind: 'Wholesale store, from Dribbble',
      note: 'Buy by the kilo or ask for a quote, from the same place',
      href: 'https://dribbble.com/shots/27386077-Hebe-Disruptive-B2B-E-Commerce-Experience',
      image: hebe,
      alt: 'Hebe product page for tomatoes: price per kilo, minimum order, quantity, and two buttons, Add to Cart and Request Quote',
      mark: box(hebe, 658, 292, 512, 148),
    },
    {
      id: 'omnichat',
      title: 'OmniChat',
      kind: 'Support inbox, from Dribbble',
      note: 'You see who has the chat before you type over them',
      href: 'https://dribbble.com/shots/27300544-OmniChat-Enterprise-Omnichannel-Inbox',
      image: omnichat,
      alt: 'OmniChat conversation view: a bar above the message box says the conversation is assigned to Mike Johnson, with a Take over link',
      mark: box(omnichat, 384, 506, 588, 42),
    },
  ],
};
