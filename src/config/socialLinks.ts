import type { SocialLinkItem } from '../types';

/**
 * Configure official social profile URLs here once verified by Buddy Journey Travel.
 * Any entry with a blank URL is automatically hidden in the footer and contact sections.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/buddy_journey_/',
    handle: '@buddy_journey_',
    label: 'Follow Buddy Journey Travel on Instagram (@buddy_journey_)',
  },
  { platform: 'Facebook', url: '', label: 'Connect with Buddy Journey Travel on Facebook' },
  { platform: 'YouTube', url: '', label: 'Watch travel inspiration on YouTube' },
  { platform: 'LinkedIn', url: '', label: 'Connect with Buddy Journey Travel on LinkedIn' },
];

export const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (item) => item.url.trim().length > 0 && item.url.startsWith('https://')
);

export const INSTAGRAM_LINK = ACTIVE_SOCIAL_LINKS.find(
  (item) => item.platform === 'Instagram'
);
