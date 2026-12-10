import type { GuideLink } from '../../types';

/*
  A YouTube search rather than a fixed video, on purpose.

  These games patch constantly, and a video pinned today is wrong by the
  spring. A search always lands on whatever is current for the patch you
  are playing, which is the same reasoning the owner's own vault note uses.
*/
export function yt(title: string, what: string, query: string): GuideLink {
  return {
    title,
    what,
    access: 'free',
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    live: true,
  };
}

export function site(title: string, what: string, url: string, access: GuideLink['access'] = 'free'): GuideLink {
  return { title, what, access, url };
}
