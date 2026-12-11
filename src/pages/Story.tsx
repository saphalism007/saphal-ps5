import { useMemo } from 'react';
import { Check, Eye, EyeOff, RotateCcw, TriangleAlert } from 'lucide-react';
import type { StoryChapter, StoryMission } from '../types';
import {
  GTA6_MAIN_COUNT,
  GTA6_OPTIONAL_COUNT,
  GTA6_STORY,
  GTA6_STORY_SOURCES,
} from '../content/gta6-story';
import { MW4_CAMPAIGN, MW4_CAMPAIGN_SOURCES, MW4_MISSION_COUNT } from '../content/mw4-campaign';
import { sourcesFor } from '../content/sources';
import { actions, useSaved } from '../lib/store';
import { Button, Meter, PageHead, Panel, Pill, VerificationNote, cx } from '../components/ui';

/*
  A story, as a checklist.

  Two jobs at once, and they pull against each other: knowing how far
  through you are, and not being told what happens next. So the names stay
  covered until they are asked for, and the counts and your progress work
  perfectly well while they are covered.

  Once asked for, the choice is remembered. Having to press the button on
  every visit is the sort of thing that makes a page not worth opening.

  Both games share this, because the only real difference between them is
  whether the missions are grouped into chapters.
*/

const PREF = 'story.names';

type Config = {
  eyebrow: string;
  title: string;
  lead: string;
  chapters: StoryChapter[];
  sources: string[];
  /** Why it is not official, and where the two references differ. */
  sourceNote: string;
};

const GTA6: Config = {
  eyebrow: 'Grand Theft Auto VI',
  title: 'The story',
  lead: `Five chapters and ${GTA6_MAIN_COUNT + GTA6_OPTIONAL_COUNT} missions in playing order, ${GTA6_OPTIONAL_COUNT} of which you can skip. Tick them off as you go.`,
  chapters: GTA6_STORY,
  sources: GTA6_STORY_SOURCES,
  sourceNote: `Rockstar publishes no mission list, so none of this is official. It is taken from two specialist references and compared line by line. They agree on the five chapters, their settings, and the name and order of every mission. The only difference is that GamesRadar lists ${GTA6_OPTIONAL_COUNT} optional missions that PC Gamer leaves out, which is the whole of why some counts say ${GTA6_MAIN_COUNT} and others say ${GTA6_MAIN_COUNT + GTA6_OPTIONAL_COUNT}. Three names are held back as spoilers by both, so they are held back here too.`,
};

const MW4: Config = {
  eyebrow: 'Call of Duty: Modern Warfare 4',
  title: 'The campaign',
  lead: `All ${MW4_MISSION_COUNT} campaign missions in order, with where each one is set. Tick them off as you go.`,
  chapters: MW4_CAMPAIGN,
  sources: MW4_CAMPAIGN_SOURCES,
  sourceNote:
    'Activision publishes no mission list, so none of this is official. It is taken from two specialist references and compared line by line: Game8, which gives a numbered table, and GamesAtlas, which gives the same sixteen in the same order and adds the location of each. They differ on nothing but capitals. The campaign is not split into chapters, so it is held as one run of sixteen.',
};

export function Gta6Story() {
  return <Story config={GTA6} />;
}

export default function Mw4Campaign() {
  return <Story config={MW4} />;
}

function Story({ config }: { config: Config }) {
  const saved = useSaved();
  const reveal = saved.prefs[PREF] === 'shown';

  const allIds = useMemo(
    () => config.chapters.flatMap((c) => c.missions.map((m) => m.id)),
    [config.chapters],
  );
  const done = useMemo(
    () => new Set(saved.storyDone.filter((id) => allIds.includes(id))),
    [saved.storyDone, allIds],
  );

  const sources = sourcesFor(config.sources);
  const grouped = config.chapters.length > 1;

  return (
    <div className="space-y-5">
      <PageHead
        eyebrow={config.eyebrow}
        title={config.title}
        lead={`${config.lead} Names stay covered until you ask for them.`}
      />

      {/* Where you are, which works with the names still covered. */}
      <Panel>
        <div className="space-y-4 p-4 sm:p-5">
          <Meter value={done.size} total={allIds.length} label="Missions finished" />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={reveal ? 'ghost' : 'solid'}
              onClick={() => actions.setPref(PREF, reveal ? 'covered' : 'shown')}
            >
              {reveal ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
              {reveal ? 'Cover the names' : 'Show the names'}
            </Button>
            {done.size > 0 && (
              <Button onClick={() => actions.clearStory(allIds)}>
                <RotateCcw className="h-4 w-4" aria-hidden />
                Start the tally again
              </Button>
            )}
          </div>
          <p className="prose-body text-xs">
            {reveal
              ? 'Shown, and remembered, so you do not have to ask again.'
              : 'Covered, so you can count where you are without reading ahead. Ticking works either way.'}
          </p>
        </div>
      </Panel>

      {config.chapters.map((chapter) => (
        <ChapterBlock
          key={chapter.id}
          chapter={chapter}
          done={done}
          reveal={reveal}
          grouped={grouped}
        />
      ))}

      {/* Where this comes from, which matters more here than usual. */}
      <Panel>
        <div className="space-y-3 p-4 sm:p-5">
          <h2 className="label">Where this comes from</h2>
          <VerificationNote level="community" />
          <p className="prose-body text-sm">{config.sourceNote}</p>
          <ul className="space-y-1.5">
            {sources.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer noopener" className="link text-sm">
                  {s.publisher}, {s.title}
                </a>
                {s.note && <p className="prose-body text-xs">{s.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}

function ChapterBlock({
  chapter,
  done,
  reveal,
  grouped,
}: {
  chapter: StoryChapter;
  done: Set<string>;
  reveal: boolean;
  grouped: boolean;
}) {
  const finished = chapter.missions.filter((m) => done.has(m.id)).length;
  const total = chapter.missions.length;
  const main = chapter.missions.filter((m) => !m.optional).length;

  return (
    <Panel>
      <div className="p-4 sm:p-5">
        {grouped && (
          <>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[0.72rem] text-faint">Chapter {chapter.n}</span>
              <Pill tone={finished === total ? 'good' : 'neutral'}>
                {finished} of {total}
              </Pill>
            </div>
            <h2 className="text-lg font-semibold tracking-tight">{chapter.title}</h2>
            <p className="prose-body mt-0.5 text-sm">
              {chapter.place ? `${chapter.place}. ` : ''}
              {total} missions
              {total > main ? `, ${total - main} of them optional` : ''}.
            </p>
          </>
        )}

        {chapter.warning && (
          <div className="mt-3 flex gap-2.5 rounded-xl border border-warn/25 bg-warn/[0.06] p-3">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden />
            <p className="prose-body text-sm">{chapter.warning}</p>
          </div>
        )}

        {/*
          The list is not folded away. The whole point of the page is to see
          the run in order, and a fold between you and it means opening five
          of them every visit.
        */}
        <ul className={cx('space-y-0.5', grouped && 'mt-3')}>
          {chapter.missions.map((m) => (
            <MissionRow key={m.id} mission={m} on={done.has(m.id)} reveal={reveal} />
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function MissionRow({ mission, on, reveal }: { mission: StoryMission; on: boolean; reveal: boolean }) {
  /* A held back name is a spoiler in the references themselves, so revealing
     the rest must not pretend this one is known. */
  const shows = reveal && !mission.hidden;
  const label = shows ? mission.title : mission.hidden ? 'Held back as a spoiler' : `Mission ${mission.n}`;

  return (
    <li>
      <button
        type="button"
        onClick={() => actions.toggleStory(mission.id)}
        aria-pressed={on}
        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-line/[0.05]"
      >
        <span
          className={cx(
            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
            on ? 'border-good/50 bg-good/20 text-good' : 'border-line/25',
          )}
          aria-hidden
        >
          {on && <Check className="h-3 w-3" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className={cx('text-sm leading-snug', on && 'text-faint line-through')}>
            <span className="font-mono text-[0.72rem] text-faint">{mission.n}. </span>
            {label}
            {mission.optional && (
              <span className="ml-1.5 font-mono text-[0.68rem] text-faint">optional</span>
            )}
            {shows && mission.place && (
              <span className="ml-1.5 text-xs text-faint">{mission.place}</span>
            )}
          </span>
          {shows && mission.gist && <span className="prose-body block text-xs">{mission.gist}</span>}
          {shows && mission.note && (
            <span className="block text-xs italic text-faint">{mission.note}</span>
          )}
        </span>
      </button>
    </li>
  );
}
