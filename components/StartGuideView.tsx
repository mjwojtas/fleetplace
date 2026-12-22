import type { StartGuide } from "@/lib/startGuide";
import { formatDate } from "@/lib/copy";

/** Renders the "how to start" checklist with a source under every item. */
export function StartGuideView({ guide, checkedLabel }: { guide: StartGuide; checkedLabel: string }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-6 sm:py-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight">{guide.title}</h1>
        <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{guide.intro}</p>
      </header>
      <ol className="flex flex-col gap-4">
        {guide.items.map((item, i) => (
          <li
            key={item.title}
            className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-burgundy-700 text-sm font-semibold text-white">
              {i + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-zinc-700 dark:text-zinc-300">{item.body}</p>
              <p className="text-xs text-zinc-500">
                {item.sources.map((s, j) => (
                  <span key={s.url}>
                    {j > 0 && " · "}
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="underline">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <section className="flex flex-col gap-2 rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-800">
        <h2 className="text-lg font-semibold">{guide.costsTitle}</h2>
        <p className="text-zinc-700 dark:text-zinc-300">{guide.costs}</p>
        <p className="text-xs text-zinc-500">
          <a href={guide.costsSource.url} target="_blank" rel="noopener noreferrer nofollow" className="underline">
            {guide.costsSource.label}
          </a>
        </p>
      </section>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {guide.footer} {checkedLabel} {formatDate(guide.checkedAt)}.
      </p>
    </main>
  );
}
