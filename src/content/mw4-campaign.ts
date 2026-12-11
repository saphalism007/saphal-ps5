import type { StoryChapter } from '../types';

/*
  The Modern Warfare 4 campaign.

  Activision publishes no mission list, so this is not official and is not
  marked as such. It is taken from two specialist references that were
  compared line by line: Game8, updated 20 October 2026, which gives a
  numbered table, and GamesAtlas, which gives the same sixteen in the same
  order and adds where each one is set.

  The two differ on nothing but capitals: Game8 writes Out in the Cold,
  GamesAtlas writes Out In The Cold. Game8's is used here.

  Unlike GTA VI this campaign is not split into chapters, so it is held as a
  single run of sixteen. Neither reference holds any name back, so none is
  hidden here, but the page still covers them until asked, because a mission
  name is a spoiler whoever is willing to print it.
*/

export const MW4_CAMPAIGN: StoryChapter[] = [
  {
    id: 'mw4-campaign',
    n: 1,
    title: 'Campaign',
    missions: [
      { id: 'mw4-m-1', n: 1, title: 'Mayhem', place: 'South Korea' },
      { id: 'mw4-m-2', n: 2, title: 'Out in the Cold', place: 'New York', note: 'GamesAtlas writes it Out In The Cold.' },
      { id: 'mw4-m-3', n: 3, title: 'Following Orders', place: 'North Korea' },
      { id: 'mw4-m-4', n: 4, title: 'Hired Gun', place: 'Paris, France' },
      { id: 'mw4-m-5', n: 5, title: 'Losing Ground', place: 'South Korea' },
      { id: 'mw4-m-6', n: 6, title: 'Traffic', place: 'Paris, France' },
      { id: 'mw4-m-7', n: 7, title: 'Gone Dark', place: 'Mumbai, India' },
      { id: 'mw4-m-8', n: 8, title: 'Assassins', place: 'North Korea' },
      { id: 'mw4-m-9', n: 9, title: 'Survivors', place: 'North Korea' },
      { id: 'mw4-m-10', n: 10, title: 'Stranded', place: 'North Korea', gist: 'The campaign opens out here. Both references call this its least linear mission.' },
      { id: 'mw4-m-11', n: 11, title: 'Defection', place: 'North Korea' },
      { id: 'mw4-m-12', n: 12, title: 'Counter Attack', place: 'North Korea' },
      { id: 'mw4-m-13', n: 13, title: 'Escape', place: 'North Korea' },
      { id: 'mw4-m-14', n: 14, title: 'Entrenched', place: 'Hajin City, South Korea' },
      { id: 'mw4-m-15', n: 15, title: 'Decapitation', place: 'North Korea' },
      { id: 'mw4-m-16', n: 16, title: 'Greater Good', gist: 'The last one.' },
    ],
  },
];

export const MW4_CAMPAIGN_SOURCES = ['mw4-missions-game8', 'mw4-missions-gamesatlas'];

export const MW4_MISSION_COUNT = MW4_CAMPAIGN.reduce((n, c) => n + c.missions.length, 0);
