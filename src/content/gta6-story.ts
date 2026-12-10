import type { StoryChapter } from '../types';

/*
  The GTA VI story, chapter by chapter.

  Rockstar publishes no mission list, so this is not official and is not
  marked as such. It is taken from two specialist references that were
  compared line by line: PC Gamer, updated 1 December 2026, and GamesRadar,
  updated 24 November 2026.

  They agree on the five chapters, on their settings, and on the name and
  order of every mission. The only difference is that GamesRadar lists three
  optional missions that PC Gamer leaves out, which is the whole reason some
  counts say 91 and others say 94.

  Those three sit in the running order, at the place GamesRadar puts them,
  because that is where you meet them while playing. They keep a one word
  mark: PC Gamer does not list them at all and GamesRadar calls them
  optional, so presenting them as plain story missions would state something
  neither reference does. `n` is therefore the position in the chapter with
  the optional ones counted, which is why a chapter's last number can be
  larger than the main mission count.

  Three mission names are held back as spoilers by both references, so they
  are held back here too rather than guessed at.

  This is spoiler material by its nature. The page keeps every name covered
  until the owner asks for it.
*/

export const GTA6_STORY: StoryChapter[] = [
  {
    id: 'gta6-ch1',
    n: 1,
    title: 'Just Like Paradise',
    place: 'Leonida Keys',
    warning:
      'Money you are carrying is lost at the end of this chapter. Fill the BuckMe family savings to its limit, which is kept, and spend the rest on clothes and weapons well before the chapter ends. The point of no return is a few missions from the finish.',
    missions: [
      { id: 'gta6-m-1-1', n: 1, title: 'Prologue', gist: 'Lucia meets her counsellor.' },
      { id: 'gta6-m-1-2', n: 2, title: 'Gone Fishing', gist: 'Jason and Donnie do some smuggling.' },
      { id: 'gta6-m-1-3', n: 3, title: 'Gear Up', gist: 'Jason buys a longarm.' },
      { id: 'gta6-m-1-4', n: 4, title: 'Just a Scratch', gist: 'Jason gets his Ganado repaired.' },
      { id: 'gta6-m-1-5', n: 5, title: 'Lab Fees', gist: 'Jason collects some rent.' },
      { id: 'gta6-m-1-6', n: 6, title: 'Unwanted Attention', gist: 'Cal and Jason head to Hamlet.' },
      { id: 'gta6-m-1-7', n: 7, title: 'Pipework', gist: 'Jason does some DIY.' },
      { id: 'gta6-m-1-8', n: 8, title: 'Hey Arnold!', gist: 'Brian, Jason and Cal track down a broker.' },
      { id: 'gta6-m-1-9', n: 9, title: 'Island Dreams', gist: 'Jason goes diving.' },
      { id: 'gta6-m-1-10', n: 10, title: 'Feng Shui', gist: 'Jason and Cal move furniture.' },
      { id: 'gta6-m-1-11', n: 11, title: 'Coming Home', gist: 'Lucia arrives.' },
      { id: 'gta6-m-1-12', n: 12, title: 'Buck Me', gist: 'Jason and Lucia do some banking.' },
      { id: 'gta6-m-1-13', n: 13, title: 'Clean Up After Donnie', gist: 'Jason retrieves a package.' },
      { id: 'gta6-m-1-14', n: 14, title: 'Down to Earth', gist: 'Jason and Lucia do some smuggling.' },
      { id: 'gta6-m-1-15', n: 15, title: 'Clear Skies', gist: 'Jason and Donnie visit some bikers.' },
      { id: 'gta6-m-1-16', n: 16, title: 'Day Release', gist: 'Mattia, Jason and Lucia have a night out.' },
      { id: 'gta6-m-1-17', n: 17, title: 'Swamped', gist: 'Jason, Brian and Lorrie meet the Kingfishers.' },
      { id: 'gta6-m-1-18', n: 18, title: 'Held back', hidden: true, note: 'Both references hold this name back as a spoiler.' },
      { id: 'gta6-m-1-19', n: 19, title: 'Recalibration', gist: 'Jason and Lucia spend time with Cal.' },
      { id: 'gta6-m-1-20', n: 20, title: 'Tourist Trap', gist: 'Jason and Lucia do a pick-up job.' },
      { id: 'gta6-m-1-21', n: 21, title: 'Home Sweet Home', gist: 'Lucia returns.' },
      { id: 'gta6-m-1-22', n: 22, title: 'Discharge Time', gist: 'Lucia checks on Jason.' },
    ],
  },
  {
    id: 'gta6-ch2',
    n: 2,
    title: 'Paradise Lost',
    place: 'Port Gellhorn',
    missions: [
      { id: 'gta6-m-2-1', n: 1, title: "What's in the Bag?", gist: 'Arriving in Port Gellhorn.' },
      { id: 'gta6-m-2-2', n: 2, title: 'Ambulance Chaser', gist: 'Lucia disposes of an ambulance.' },
      { id: 'gta6-m-2-3', n: 3, title: 'Just Moved In', gist: 'Lucia goes shopping.' },
      { id: 'gta6-m-2-4', n: 4, title: "Girls' Trip", gist: 'Lucia makes a friend.' },
      { id: 'gta6-m-2-5', n: 5, title: 'Moses', gist: 'Lucia gets a slim jim.' },
      { id: 'gta6-m-2-6', n: 6, title: 'Daily Driver', gist: 'Lucia does a grand theft auto.' },
      { id: 'gta6-m-2-7', n: 7, title: 'Slam Dunk', gist: 'Dunk and Lucia team up.' },
      { id: 'gta6-m-2-8', n: 8, title: 'Breakfast Run', gist: 'Jason and Lucia go for waffles.' },
      { id: 'gta6-m-2-9', n: 9, title: 'Coffee Break', gist: 'Jason and Lucia make plans.' },
      { id: 'gta6-m-2-10', n: 10, title: 'Afternoon Delight', gist: 'Jason and Lucia visit a strip club.' },
      { id: 'gta6-m-2-opt-1', n: 11, title: 'Thrillbillies', optional: true, note: 'Listed by GamesRadar, not by PC Gamer.' },
      { id: 'gta6-m-2-opt-2', n: 12, title: 'Twist Wrist, Smash, Grab', optional: true, note: 'Listed by GamesRadar, not by PC Gamer.' },
      { id: 'gta6-m-2-11', n: 13, title: 'Checking Out', gist: 'Jason and Lucia plan ahead.' },
    ],
  },
  {
    id: 'gta6-ch3',
    n: 3,
    title: 'Tits, Ass, Drug Money',
    place: 'Vice City',
    missions: [
      { id: 'gta6-m-3-1', n: 1, title: 'Welcome to Vice City', gist: "Jason and Lucia meet Dre'Quan." },
      { id: 'gta6-m-3-2', n: 2, title: "Dealer's Choice", gist: 'Jason does a drug deal.' },
      { id: 'gta6-m-3-3', n: 3, title: 'Meet the Heders', gist: 'Jason and Lucia have a double date.' },
      { id: 'gta6-m-3-4', n: 4, title: 'Dubious Provenance', gist: 'Jason and Lucia go to an antique store.' },
      { id: 'gta6-m-3-5', n: 5, title: 'Mami Knows Best', gist: 'Lucia meets a family member.' },
      { id: 'gta6-m-3-6', n: 6, title: 'South Leonida Real Estate', gist: 'Lucia has a run-in with M7.' },
      { id: 'gta6-m-3-7', n: 7, title: 'Tyrone', gist: 'Jason asks Tyrone for work.' },
      { id: 'gta6-m-3-8', n: 8, title: 'Here, Kitty Kitty', gist: 'Jason looks for Charles.' },
      { id: 'gta6-m-3-opt-1', n: 9, title: 'Kitty Litter Labs', optional: true, note: 'Listed by GamesRadar, not by PC Gamer.' },
      { id: 'gta6-m-3-9', n: 10, title: 'Car Services', gist: 'Lucia does another grand theft auto.', note: 'GamesRadar writes this as Car Service.' },
      { id: 'gta6-m-3-10', n: 11, title: 'Top Billing', gist: "Jason, Lucia and Dre'Quan see a concert." },
      { id: 'gta6-m-3-11', n: 12, title: 'Boobie Time', gist: 'Jason drives Boobie around.' },
      { id: 'gta6-m-3-12', n: 13, title: 'First Impressions', gist: 'Jason and Lucia meet Raul.' },
      { id: 'gta6-m-3-13', n: 14, title: 'Caught Slipping', gist: 'Jason and Lucia prevent a burglary.' },
      { id: 'gta6-m-3-14', n: 15, title: 'Crosstown Traffic', gist: 'Lucia tails a gang member.' },
      { id: 'gta6-m-3-15', n: 16, title: 'Credit Check', gist: 'Raul invites Jason and Lucia to his base.' },
      { id: 'gta6-m-3-16', n: 17, title: 'Steal the Zorruso for Randy', gist: 'Jason and Lucia steal a high-end car.', note: 'GamesRadar spells it Zorrusso.' },
      { id: 'gta6-m-3-17', n: 18, title: 'Sinfrontera National Bank', gist: 'Jason and Lucia prepare a heist.' },
      { id: 'gta6-m-3-18', n: 19, title: 'Security Expert', gist: 'Jason and Lucia meet Nicole.' },
      { id: 'gta6-m-3-19', n: 20, title: 'Ride or Die', gist: "Jason helps out Dre'Quan." },
      { id: 'gta6-m-3-20', n: 21, title: 'Company Property', gist: 'Jason and Lucia help with a weapons shipment.' },
      { id: 'gta6-m-3-21', n: 22, title: 'The Missing Link', gist: 'Lucia goes to a cockfight.' },
      { id: 'gta6-m-3-22', n: 23, title: 'Safe Word', gist: 'Lucia learns a new skill.' },
      { id: 'gta6-m-3-23', n: 24, title: 'Cooties', gist: 'Lucia makes a music video.' },
      { id: 'gta6-m-3-24', n: 25, title: 'Bricked Up', gist: 'Jason and Lucia do some work for Boobie.' },
      { id: 'gta6-m-3-25', n: 26, title: 'Hidden Charges', gist: 'Jason and Lucia do some prep work.' },
      { id: 'gta6-m-3-26', n: 27, title: 'The Cartel Heist', gist: 'Jason and Lucia rob a bank.' },
    ],
  },
  {
    id: 'gta6-ch4',
    n: 4,
    title: 'Vice City, Baby',
    place: 'Vice City',
    missions: [
      { id: 'gta6-m-4-1', n: 1, title: 'Ocean Beach', gist: 'Jason and Lucia set up shop.' },
      { id: 'gta6-m-4-2', n: 2, title: 'Another Life', gist: 'Lucia thinks about her past.' },
      { id: 'gta6-m-4-3', n: 3, title: 'Company Cars', gist: 'Jason and Lucia get new wheels.' },
      { id: 'gta6-m-4-4', n: 4, title: 'Lawyer Up', gist: 'Jason and Lucia meet a lawyer.' },
      { id: 'gta6-m-4-5', n: 5, title: 'Party Hard', gist: 'Jason and Lucia run security for a celebrity.' },
      { id: 'gta6-m-4-6', n: 6, title: 'Heavy Lifting', gist: 'Jason and Lucia make a delivery.' },
      { id: 'gta6-m-4-7', n: 7, title: 'Photo/Shoot', gist: "Jason, Lucia and Dre'Quan do a photoshoot." },
      { id: 'gta6-m-4-8', n: 8, title: 'Making Gainz', gist: 'Lucia gets to know someone.' },
      { id: 'gta6-m-4-9', n: 9, title: 'Watch It', gist: "Jason and Dre'Quan meet a club owner." },
      { id: 'gta6-m-4-10', n: 10, title: 'Cash Injections', gist: 'Lucia helps an associate.' },
      { id: 'gta6-m-4-11', n: 11, title: 'Amateur Hour', gist: 'Lucia helps Cisco confront a director.' },
      { id: 'gta6-m-4-12', n: 12, title: 'Dirty Work', gist: 'Lucia and Jason make new inroads.' },
      { id: 'gta6-m-4-13', n: 13, title: 'Too Much Baggage', gist: 'Jason does some airport baggage handling.' },
      { id: 'gta6-m-4-14', n: 14, title: 'Adventures in Babysitting', gist: 'Jason works nightclub security.' },
      { id: 'gta6-m-4-15', n: 15, title: 'Fresh Evidence', gist: "Jason and Dre'Quan steal blackmail material." },
      { id: 'gta6-m-4-16', n: 16, title: 'Power Play', gist: 'Jason gathers intelligence.' },
      { id: 'gta6-m-4-17', n: 17, title: "Child's Play", gist: 'Jason and Lucia help an acquaintance.' },
      { id: 'gta6-m-4-18', n: 18, title: 'Headliners', gist: 'The Dimez perform at VYB.' },
      { id: 'gta6-m-4-19', n: 19, title: 'Close Surveillance', gist: 'Jason uses a spy drone.' },
      { id: 'gta6-m-4-20', n: 20, title: 'Delivery Method', gist: 'Jason goes undercover.' },
      { id: 'gta6-m-4-21', n: 21, title: 'Team Building', gist: 'Lucia proves herself.' },
      { id: 'gta6-m-4-22', n: 22, title: 'Fully Catered', gist: 'Jason and Lucia steal a vehicle.' },
      { id: 'gta6-m-4-23', n: 23, title: 'VCIA Takedown', gist: 'The heist is on.' },
      { id: 'gta6-m-4-24', n: 24, title: 'Sunset', gist: 'Jason and Lucia look for answers.' },
      { id: 'gta6-m-4-25', n: 25, title: 'Held back', hidden: true, note: 'Both references hold this name back as a spoiler.' },
    ],
  },
  {
    id: 'gta6-ch5',
    n: 5,
    title: 'Top of the World, Ma!',
    place: 'Vice City',
    warning:
      'After the chapter ends you are put back to shortly before the finale with everything still available, so the other endings can be tried. Save progress then counts everything rather than the main story alone.',
    missions: [
      { id: 'gta6-m-5-1', n: 1, title: 'Bird in the Hand', gist: 'Jason and Lucia boost a ride.' },
      { id: 'gta6-m-5-2', n: 2, title: 'Taking Liberties', gist: 'A new plan is made.' },
      { id: 'gta6-m-5-3', n: 3, title: 'VC Baby', gist: 'Someone asks for help.' },
      { id: 'gta6-m-5-4', n: 4, title: 'Doggie Bag', gist: 'A hunt for contraband.' },
      { id: 'gta6-m-5-5', n: 5, title: 'Operation Savage Glory', gist: 'A shipment is recovered.' },
      { id: 'gta6-m-5-6', n: 6, title: 'Protective Custody', gist: 'The two work together.' },
      { id: 'gta6-m-5-7', n: 7, title: 'The finale', hidden: true, note: 'Both references hold this name back as a spoiler.' },
    ],
  },
];

export const GTA6_STORY_SOURCES = ['gta6-missions-pcgamer', 'gta6-missions-gamesradar'];

/** Main story missions, which is the 91 the references count. */
export const GTA6_MAIN_COUNT = GTA6_STORY.reduce(
  (n, c) => n + c.missions.filter((m) => !m.optional).length,
  0,
);

/** The optional ones, which is why some counts say 94. */
export const GTA6_OPTIONAL_COUNT = GTA6_STORY.reduce(
  (n, c) => n + c.missions.filter((m) => m.optional).length,
  0,
);
