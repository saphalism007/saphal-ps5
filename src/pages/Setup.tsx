import { useEffect, useRef, useState } from 'react';
import { Camera, Download, ImageOff, Info, Upload, X } from 'lucide-react';
import { GEAR, photoSrc } from '../content/gear';
import { Button, PageHead, Panel, Pill, cx } from '../components/ui';
import { actions, useSaved } from '../lib/store';

/*
  Brief section 9. The owner's own setup.

  Two things this page deliberately does not do: it does not ship stock
  photographs, and it does not state a specification that was guessed from a
  picture. Every field that depends on knowing the actual product is blank and
  editable until the owner fills it in.
*/

export default function Setup() {
  const saved = useSaved();
  const [viewing, setViewing] = useState<{ file: string; alt: string } | null>(null);

  return (
    <div>
      <PageHead
        title="My gaming setup"
        lead="The console, controller, screen and room this app was built for. Photographs are yours, and so is every specification on this page."
      />

      <Panel className="mb-8 flex gap-3 p-5">
        <Info size={17} className="mt-0.5 shrink-0 text-accent" />
        <div className="min-w-0">
          <p className="prose-body text-[0.89rem]">
            Drop your own photographs into{' '}
            <code className="rounded bg-line/10 px-1.5 py-0.5 font-mono text-[0.82em]">public/photos/</code> using the
            file names each card lists. Until a file is there the card shows an empty frame rather than a stock
            picture of somebody else&rsquo;s console.
          </p>
          <p className="prose-body mt-2 text-[0.89rem]">
            Nothing on this page was read off a photograph. Model numbers, panel sizes and speaker models are
            blank because a picture cannot tell you those reliably. Fill them in and they stay on this device.
          </p>
        </div>
      </Panel>

      <div className="space-y-6">
        {GEAR.map((item) => (
          <Panel key={item.id} className="overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
              {/* ------------------------------------------------- photographs */}
              <div className="border-b border-line/8 p-4 lg:border-b-0 lg:border-r">
                <div className={cx('grid gap-2', item.photos.length > 1 && 'grid-cols-2')}>
                  {item.photos.map((file, i) => (
                    <Photo
                      key={file}
                      file={file}
                      alt={item.name}
                      className={item.photos.length > 2 && i === 0 ? 'col-span-2' : undefined}
                      onOpen={setViewing}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[0.74rem] leading-relaxed text-faint">
                  Expected file{item.photos.length > 1 ? 's' : ''}: {item.photos.join(', ')}
                </p>
              </div>

              {/* ----------------------------------------------------- details */}
              <div className="min-w-0 p-5">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-[1.15rem] font-semibold">{item.name}</h2>
                  <Pill tone="neutral">{item.kind}</Pill>
                </div>

                <div className="space-y-3">
                  {item.fields.map((f) => {
                    const key = `${item.id}.${f.id}`;
                    /*
                      A confirmed value is the starting point rather than a
                      fixed one: the owner can still type over it, and what
                      they type wins from then on.
                    */
                    const value = f.editable ? (saved.gearFields[key] ?? f.value) : f.value;
                    return (
                      <div key={f.id} className="grid gap-1.5 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-start">
                        <label
                          htmlFor={`gear-${key}`}
                          className="text-[0.74rem] font-medium uppercase tracking-wider text-faint sm:pt-2.5"
                        >
                          {f.label}
                        </label>
                        {f.editable ? (
                          <span className="block">
                            <input
                              id={`gear-${key}`}
                              value={value}
                              onChange={(e) => actions.setGearField(item.id, f.id, e.target.value)}
                              placeholder="Not set"
                              className="w-full rounded-lg border border-line/12 bg-sunken/70 px-3 py-2 text-[0.86rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
                            />
                            {f.confirmedFrom && saved.gearFields[key] === undefined && (
                              <span className="mt-1 block text-[0.72rem] text-faint">
                                From {f.confirmedFrom}, not measured. Type over it once you have checked.
                              </span>
                            )}
                          </span>
                        ) : (
                          <p className="text-[0.86rem] text-muted">{f.value}</p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {item.note && (
                  <p className="mt-4 border-t border-line/8 pt-4 text-[0.8rem] leading-relaxed text-faint">
                    {item.note}
                  </p>
                )}

                <div className="mt-5">
                  <label
                    htmlFor={`note-${item.id}`}
                    className="label mb-2 block"
                  >
                    My notes
                  </label>
                  <textarea
                    id={`note-${item.id}`}
                    value={saved.gearNotes[item.id] ?? ''}
                    onChange={(e) => actions.setGearNote(item.id, e.target.value)}
                    rows={3}
                    placeholder="Settings you have changed, anything worth remembering, anything that needs replacing."
                    className="w-full resize-y rounded-lg border border-line/12 bg-sunken/70 px-3 py-2.5 text-[0.86rem] leading-relaxed text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </div>

      <Backup />

      {viewing && <Lightbox file={viewing.file} alt={viewing.alt} onClose={() => setViewing(null)} />}
    </div>
  );
}

/* --------------------------------------------------------------- lightbox */

function Lightbox({ file, alt, onClose }: { file: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-10">
      <button
        type="button"
        aria-label="Close the picture"
        onClick={onClose}
        className="absolute inset-0 bg-[#04060a]/90"
      />
      <img
        src={photoSrc(file)}
        alt={alt}
        className="animate-rise relative max-h-full w-auto max-w-full rounded-xl2 border border-line/14 object-contain"
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Close the picture"
        className="absolute right-5 top-5 rounded-lg border border-line/20 bg-surface/90 p-2 text-muted transition-colors hover:text-ink"
      >
        <X size={17} />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------- photo */

function Photo({
  file, alt, className, onOpen,
}: {
  file: string;
  alt: string;
  className?: string;
  onOpen: (p: { file: string; alt: string }) => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={cx('grid aspect-[4/3] place-items-center rounded-xl border border-dashed border-line/14 bg-sunken/40 p-4 text-center', className)}>
        <div>
          <ImageOff size={18} className="mx-auto mb-2 text-faint" aria-hidden />
          <p className="text-[0.74rem] leading-relaxed text-faint">
            No photograph yet.
            <br />
            Add <span className="font-mono">{file}</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onOpen({ file, alt: `${alt}, own photograph` })}
      title="See it full size"
      className={cx(
        'group block overflow-hidden rounded-xl border border-line/10 transition-colors hover:border-accent/40',
        className,
      )}
    >
      <img
        src={photoSrc(file)}
        alt={`${alt}, own photograph`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </button>
  );
}

/* ------------------------------------------------------------------ backup */

function Backup() {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  function download() {
    const blob = new Blob([actions.exportAll()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `saphal-ps5-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Backup saved to your downloads.');
  }

  async function restore(f: File) {
    const text = await f.text();
    setMsg(actions.importAll(text) ? 'Backup restored.' : 'That file could not be read.');
  }

  return (
    <Panel className="mt-8 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <Camera size={16} className="text-accent" />
        <p className="font-display text-[1rem] font-semibold">Your data</p>
      </div>
      <p className="prose-body mt-2 max-w-2xl text-[0.86rem]">
        Progress, saved tutorials, notes and the fields above live in this browser only. Nothing is sent
        anywhere. Keep a copy if you clear your browser data often.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="ghost" size="sm" onClick={download}>
          <Download size={14} /> Download a backup
        </Button>
        <Button variant="ghost" size="sm" onClick={() => file.current?.click()}>
          <Upload size={14} /> Restore from a backup
        </Button>
        <input
          ref={file}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void restore(f);
            e.target.value = '';
          }}
        />
      </div>
      {msg && <p className="mt-3 text-[0.82rem] text-good">{msg}</p>}
    </Panel>
  );
}
