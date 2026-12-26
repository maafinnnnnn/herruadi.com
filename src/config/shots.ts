import { thumbs, type Thumb } from './thumbs';

/** "More on Dribbble", below the case studies on /work. */
export interface Shot {
  title: string;
  descriptor: string;
  href: string;
  thumb: Thumb;
}

export const dribbbleProfile = 'https://dribbble.com/herruadi';

export const shots: Shot[] = [
  {
    title: 'AYCE onboarding',
    descriptor: 'From one long form to four short steps',
    href: 'https://dribbble.com/shots/27673986-B2B-SaaS-Onboarding-From-Dense-Form-to-Guided-Steps',
    thumb: thumbs.ayceOnboarding,
  },
  {
    title: 'TwinCity',
    descriptor: 'Mobile app for swapping homes',
    href: 'https://dribbble.com/shots/27219355-TwinCity-Premium-Home-Swapping-Wellness-Community-Platform',
    thumb: thumbs.twincity,
  },
  {
    title: 'Hebe',
    descriptor: 'Online store for wholesale buyers',
    href: 'https://dribbble.com/shots/27386077-Hebe-Disruptive-B2B-E-Commerce-Experience',
    thumb: thumbs.hebe,
  },
  {
    title: 'OmniChat',
    descriptor: 'Shared inbox for support teams',
    href: 'https://dribbble.com/shots/27300544-OmniChat-Enterprise-Omnichannel-Inbox',
    thumb: thumbs.omnichat,
  },
];
