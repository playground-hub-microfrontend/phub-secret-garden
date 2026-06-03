import { Flower2, KeyRound, LockKeyhole, Sparkles } from 'lucide-react';

const gardenSignals = [
  { label: 'Private Invites', value: '12', tone: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200' },
  { label: 'Hidden Perks', value: '7', tone: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200' },
  { label: 'Access Level', value: 'Dos', tone: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200' }
];

export default function SecretGarden() {
  return (
    <section className="overflow-hidden rounded-lg border border-fuchsia-200 bg-white shadow-sm dark:border-fuchsia-900 dark:bg-slate-900">
      <div className="border-b border-fuchsia-100 bg-fuchsia-50 px-6 py-5 dark:border-fuchsia-900 dark:bg-fuchsia-950/50">
        <p className="text-xs font-bold uppercase tracking-wide text-fuchsia-700 dark:text-fuchsia-300">
          Remote: phub-secret-garden
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">Secret Garden</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          A gated customer experience for premium-only experiments, private offers, and surprise feature previews.
        </p>
      </div>

      <div className="grid gap-5 p-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-md border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-md bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-200">
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-slate-950 dark:text-white">Customer Dos Gate</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Visible only through mock access rules</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {gardenSignals.map((signal) => (
              <div key={signal.label} className="flex items-center justify-between rounded-md bg-white px-4 py-3 dark:bg-slate-900">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{signal.label}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${signal.tone}`}>{signal.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-slate-200 p-5 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">
              <Flower2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-slate-950 dark:text-white">Preview Bed</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Early-access concepts planted for premium customers</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <article className="rounded-md border border-slate-200 p-4 dark:border-slate-700">
              <Sparkles className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-300" aria-hidden="true" />
              <h4 className="mt-3 font-bold text-slate-950 dark:text-white">Beta Bloom</h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Unlocks experimental workflows before they appear in general release.
              </p>
            </article>
            <article className="rounded-md border border-slate-200 p-4 dark:border-slate-700">
              <KeyRound className="h-5 w-5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
              <h4 className="mt-3 font-bold text-slate-950 dark:text-white">Private Keys</h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Mock entitlement slots for high-value customer experiences.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
