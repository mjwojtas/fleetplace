"use client";

import { useEffect, useMemo, useState } from "react";
import { track } from "@/lib/analytics";
import type { Assumptions, Offer } from "@/lib/calc";
import { formatDate, formatHours, formatInt, formatMoney } from "@/lib/copy";
import type { Dict } from "@/lib/i18n";
import { useDict } from "@/lib/LangContext";
import type { LoadedOffer, Partner } from "@/lib/data";
import { hourlyRange, rankOffers, suggestRelaxations, type DriverAnswers, type RankedOffer } from "@/lib/ranking";

interface ResultsProps {
  offers: LoadedOffer[];
  partners: Partner[];
  assumptions: Assumptions[];
  dataDate: string;
  answers: DriverAnswers;
  onAnswersChange: (answers: DriverAnswers) => void;
  onRestart: () => void;
}

type FuelType = "lpg" | "petrol";

/** Parses a user-typed number ("12,5" or "12.5"). Returns null when empty or invalid. */
function parseNumber(value: string): number | null {
  const n = Number(value.replace(",", ".").trim());
  return value.trim() === "" || !Number.isFinite(n) ? null : n;
}

const pct = (fraction: number) => String(Math.round(fraction * 1000) / 10).replace(".", ",");

export function Results({ offers, partners, assumptions, dataDate, answers, onAnswersChange, onRestart }: ResultsProps) {
  const t = useDict();
  const { copy: COPY, ui } = t;
  const base = assumptions.find((a) => a.city === answers.city) as Assumptions;
  useEffect(() => {
    track("results_view", { city: answers.city });
    // Once per visit to the results screen, not on every assumption change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Petrol costs about twice as much as LPG per km (seed data note); LPG is the city default.
  const fuelDefaults: Record<FuelType, number> = { lpg: base.fuelPercent, petrol: base.fuelPercent * 2 };

  const str = (n: number | null | undefined) => (n == null ? "" : String(n));
  const [hourly, setHourly] = useState(str(base.hourlyTurnover));
  const [hourlyLow, setHourlyLow] = useState(str(base.hourlyTurnoverLow));
  const [hourlyHigh, setHourlyHigh] = useState(str(base.hourlyTurnoverHigh));
  const [fuelType, setFuelType] = useState<FuelType>("lpg");
  const [fuel, setFuel] = useState(pct(fuelDefaults.lpg));
  const [commission, setCommission] = useState(pct(base.appCommission));
  const [hours, setHours] = useState(String(answers.hours));
  // Collapsed on phones so the ranking is visible first; always open on desktop (lg).
  // Opens by default when the city has no hourly turnover (the driver must type it)
  // or when the default is only an estimate, so the driver sees the warning.
  const [panelOpen, setPanelOpen] = useState(base.hourlyTurnover === null || base.hourlyTurnoverEstimate === true);

  const effective: Assumptions = useMemo(() => {
    const h = parseNumber(hourly);
    const lo = parseNumber(hourlyLow);
    const hi = parseNumber(hourlyHigh);
    const f = parseNumber(fuel);
    const c = parseNumber(commission);
    return {
      ...base,
      hourlyTurnover: h !== null && h > 0 ? h : null,
      // An invalid or partial range (e.g. typical value outside it) is ignored: single values are shown.
      hourlyTurnoverLow: lo !== null && lo > 0 ? lo : null,
      hourlyTurnoverHigh: hi !== null && hi > 0 ? hi : null,
      fuelPercent: f !== null && f >= 0 && f < 100 ? f / 100 : base.fuelPercent,
      appCommission: c !== null && c >= 0 && c < 100 ? c / 100 : base.appCommission,
    };
  }, [base, hourly, hourlyLow, hourlyHigh, fuel, commission]);

  const ranking = useMemo(() => rankOffers(offers, partners, answers, effective), [offers, partners, answers, effective]);
  const suggestions = useMemo(
    () => (ranking.matchCount === 0 ? suggestRelaxations(offers, answers) : []),
    [offers, answers, ranking.matchCount],
  );

  const verdict = t.verdictSentence(ranking, answers);
  const ranked = ranking.items.filter((i) => i.group !== "incomplete");
  const incomplete = ranking.items.filter((i) => i.group === "incomplete");
  const needsHourly = effective.hourlyTurnover === null;
  const range = hourlyRange(effective);
  const hourlySummary =
    effective.hourlyTurnover === null
      ? ui.hourlyEnter
      : range
        ? `${formatInt(range.low)}–${formatInt(range.high)} zł/h (${ui.typical} ${formatInt(effective.hourlyTurnover)})`
        : `${formatInt(effective.hourlyTurnover)} zł/h`;
  const hourlySummaryLabel = base.hourlyTurnoverEstimate ? `${hourlySummary}${ui.estimateSuffix}` : hourlySummary;

  const updateHours = (value: string) => {
    setHours(value);
    const n = parseNumber(value);
    if (n !== null && n > 0 && n <= 100) onAnswersChange({ ...answers, hours: n });
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-4 sm:gap-6 sm:py-10">
      <header>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
          {t.summarySentence(answers)}{" "}
          <button
            type="button"
            onClick={onRestart}
            className="font-medium text-burgundy-700 underline underline-offset-4 dark:text-burgundy-400"
          >
            {COPY.changeAnswers}
          </button>
        </p>
      </header>

      <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-start">
        {/* Assumptions panel: first on mobile, sidebar on desktop */}
        <aside className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 lg:sticky lg:top-14 lg:w-80 lg:shrink-0">
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="assumptions-panel"
            onClick={() => setPanelOpen((o) => !o)}
            className="flex w-full items-center justify-between gap-3 text-left lg:pointer-events-none"
          >
            <span className="text-base font-semibold lg:text-lg">{COPY.assumptionsTitle}</span>
            <span className="text-sm font-medium text-burgundy-700 dark:text-burgundy-400 lg:hidden">
              {panelOpen ? ui.collapse : ui.expand}
            </span>
          </button>
          {!panelOpen && (
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 lg:hidden">
              {hourlySummaryLabel} ·{" "}
              {fuelType === "lpg" ? ui.lpg : ui.petrol} {fuel}% · {ui.commissionShort} {commission}% · {hours} {ui.hoursShort}
            </p>
          )}
          <div id="assumptions-panel" className={panelOpen ? "block" : "hidden lg:block"}>
            <div className="mt-4 flex flex-col gap-4">
              <fieldset className="flex flex-col gap-1">
                <legend className="text-sm font-medium">{ui.hourlyLegend}</legend>
                <span className="text-xs text-zinc-500">
                  {ui.hourlyHelp}
                </span>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  <NumberField label={ui.from} value={hourlyLow} onChange={setHourlyLow} small />
                  <NumberField label={ui.typical} value={hourly} onChange={setHourly} highlight={needsHourly} small />
                  <NumberField label={ui.to} value={hourlyHigh} onChange={setHourlyHigh} small />
                </div>
                {base.hourlyTurnoverEstimate && (
                  <p role="note" className="mt-1 rounded-lg bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                    {COPY.hourlyEstimate}
                  </p>
                )}
              </fieldset>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">{ui.fuelLabel}</span>
                <div className="flex gap-2" role="group" aria-label={ui.fuelTypeAria}>
                  {(["lpg", "petrol"] as const).map((ft) => (
                    <button
                      key={ft}
                      type="button"
                      aria-pressed={fuelType === ft}
                      onClick={() => {
                        setFuelType(ft);
                        setFuel(pct(fuelDefaults[ft]));
                      }}
                      className={[
                        "flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium",
                        fuelType === ft
                          ? "border-burgundy-600 bg-burgundy-50 dark:bg-burgundy-950"
                          : "border-zinc-200 dark:border-zinc-700",
                      ].join(" ")}
                    >
                      {ft === "lpg" ? ui.lpg : ui.petrol}
                    </button>
                  ))}
                </div>
                <NumberField label="" value={fuel} onChange={setFuel} suffix="%" ariaLabel={ui.fuelAria} />
              </div>
              <NumberField label={ui.commission} value={commission} onChange={setCommission} suffix="%" />
              <NumberField label={ui.hoursPerWeek} value={hours} onChange={updateHours} suffix="h" />
              {base.sourceUrl && (
                <p className="text-xs text-zinc-500">
                  {ui.defaultsFrom}{" "}
                  <a href={base.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {ui.sourceWord}
                  </a>
                  , {formatDate(base.date)}.
                </p>
              )}
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4" aria-label={ui.rankingAria}>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="text-xl font-semibold sm:text-2xl">{COPY.resultHeading}</h1>
            <details className="text-sm">
              <summary className="cursor-pointer font-medium text-burgundy-700 underline underline-offset-4 dark:text-burgundy-400">
                {COPY.whatDoesItMean}
              </summary>
              <p className="mt-2 max-w-prose rounded-lg bg-zinc-100 p-3 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {COPY.tooltip}
              </p>
            </details>
          </div>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium text-burgundy-700 underline underline-offset-4 dark:text-burgundy-400">
              {COPY.earningsFactors.title}
            </summary>
            <div className="mt-2 rounded-lg bg-zinc-100 p-3 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              <ul className="flex list-disc flex-col gap-1 pl-5">
                {COPY.earningsFactors.items.map(([label, text]) => (
                  <li key={label}>
                    <strong className="font-semibold">{label}:</strong> {text}
                  </li>
                ))}
              </ul>
              <p className="mt-2">{COPY.earningsFactors.closing}</p>
            </div>
          </details>

          {verdict && (
            <p className="rounded-xl bg-burgundy-50 px-4 py-3 text-base font-medium leading-snug text-burgundy-950 dark:bg-burgundy-950 dark:text-burgundy-50">
              {verdict}
            </p>
          )}

          {ranking.matchCount === 0 ? (
            <EmptyState suggestions={suggestions} onApply={onAnswersChange} t={t} />
          ) : (
            <>
              {needsHourly && (
                <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
                  {COPY.needsHourlyInput}
                </p>
              )}
              <ol className="flex flex-col gap-4">
                {ranked.map((item, index) => (
                  <li key={item.offer.id}>
                    <OfferCard
                      item={item}
                      mode={ranking.mode}
                      position={item.group === "ranked" ? index + 1 : null}
                      hours={answers.hours}
                      target={answers.target}
                      t={t}
                    />
                  </li>
                ))}
              </ol>
              {incomplete.length > 0 && (
                <div className="flex flex-col gap-3 pt-4">
                  <h2 className="text-lg font-semibold">{COPY.incompleteHeading}</h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{COPY.incompleteNote}</p>
                  <ul className="flex flex-col gap-4">
                    {incomplete.map((item) => (
                      <li key={item.offer.id}>
                        <OfferCard item={item} mode={ranking.mode} position={null} hours={answers.hours} target={answers.target} t={t} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          <div className="flex flex-col gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{COPY.rankingRules}</p>
            <p className="text-xs text-zinc-500">{COPY.footnote(formatDate(dataDate))}</p>
          </div>
        </section>
      </div>
    </main>
  );
}

function NumberField({
  label,
  hint,
  value,
  onChange,
  suffix,
  highlight,
  ariaLabel,
  small,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  highlight?: boolean;
  ariaLabel?: string;
  /** Compact label for fields placed side by side. */
  small?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1">
      {label && <span className={small ? "text-xs text-zinc-500" : "text-sm font-medium"}>{label}</span>}
      {hint && <span className="text-xs text-zinc-500">{hint}</span>}
      <span className="flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          aria-label={ariaLabel}
          onChange={(e) => onChange(e.target.value)}
          className={[
            "w-full rounded-lg border-2 bg-transparent px-3 py-2 text-base",
            highlight ? "border-amber-500" : "border-zinc-200 dark:border-zinc-700",
          ].join(" ")}
        />
        {suffix && <span className="text-sm text-zinc-500">{suffix}</span>}
      </span>
    </label>
  );
}

function EmptyState({
  suggestions,
  onApply,
  t,
}: {
  suggestions: ReturnType<typeof suggestRelaxations>;
  onApply: (a: DriverAnswers) => void;
  t: Dict;
}) {
  const best = suggestions[0];
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-lg font-semibold">{t.copy.emptyTitle}</p>
      {best ? (
        <>
          <p className="text-zinc-700 dark:text-zinc-300">{t.relaxationHint(best.relax, best.count)}</p>
          <button
            type="button"
            onClick={() => onApply(best.answers)}
            className="self-start rounded-xl bg-burgundy-700 px-4 py-3 text-sm font-semibold text-white hover:bg-burgundy-800"
          >
            {t.ui.showTheseOffers}
          </button>
        </>
      ) : (
        <p className="text-zinc-700 dark:text-zinc-300">{t.noRelaxationHint}</p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Offer card
// ---------------------------------------------------------------------------

const APP_NAMES: Record<string, string> = { bolt: "Bolt", uber: "Uber", freenow: "FreeNow" };

function offerTerms(offer: Offer, ui: Dict["ui"]): string {
  const parts: string[] = [];
  const pctText = (p: number) => `${pct(p)}%`;
  const base =
    offer.feeBase === "afterAppCommission" ? ui.baseAfterCommission : offer.feeBase === "turnover" ? ui.baseTurnover : "";
  if (offer.settlementType === "split" && offer.driverShare != null) {
    const sh = Math.round(offer.driverShare * 100);
    parts.push(ui.split(sh, 100 - sh));
  }
  if (offer.settlementType === "fixed" || offer.settlementType === "mixed") {
    parts.push(feeText(offer, ui));
  }
  if ((offer.settlementType === "percent" || offer.settlementType === "mixed") && offer.percent != null) {
    parts.push(`${pctText(offer.percent)}${base}`);
  }
  if (offer.carType === "rental" && offer.weeklyRent != null && offer.weeklyRent > 0) {
    parts.push(ui.rent(formatMoney(offer.weeklyRent)));
  }
  if (offer.fuelIncluded) parts.push(ui.fuelIncluded);
  return parts.join(" + ") || ui.termsFallback;
}

/** Fixed fee as quoted by the source: "50 zł/mies. (≈ 11,54 zł/tydz.)" or "60 zł/tydz.". */
function feeText(offer: Offer, ui: Dict["ui"]): string {
  if (offer.weeklyFee == null) return ui.feeUnknown;
  if (offer.feeQuotedPeriod === "month" && offer.feeQuotedAmount != null) {
    return ui.feeMonthly(formatMoney(offer.feeQuotedAmount), formatMoney(offer.weeklyFee));
  }
  return ui.feeWeekly(formatMoney(offer.weeklyFee));
}

const MARK_ICON = { yes: "✓", no: "✗", unknown: "?" } as const;

function OfferCard({
  item,
  mode,
  position,
  hours,
  target,
  t,
}: {
  item: RankedOffer;
  mode: "A" | "B";
  position: number | null;
  hours: number;
  target: number | null;
  t: Dict;
}) {
  const { copy: COPY, ui } = t;
  const MARK_TEXT = { yes: "", no: ui.markNo, unknown: ui.markUnknown } as const;
  const { offer, partner, result, group } = item;
  // Money is always shown at the driver's hours H (in mode A as well).
  const money = item.earningsAtHours;
  const w = money?.weekly ?? null;
  const perHour = w && hours > 0 ? w.earnings / hours : null;
  const href = partner?.www ?? offer.sourceUrl;

  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">
            {position !== null && <span className="mr-2 text-zinc-400">{position}.</span>}
            {partner?.name ?? offer.partnerId}
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{offerTerms(offer, ui)}</p>
          <p className="text-xs text-zinc-500">
            {ui.apps}: {offer.appsIncluded.map((a) => APP_NAMES[a] ?? a).join(", ")}
          </p>
        </div>
      </div>

      {group === "ranked" && money?.monthlyEarnings != null && (
        <div className="rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800/60">
          <p className="text-lg leading-snug">
            {ui.youWillEarn}{" "}
            <strong
              className={[
                "whitespace-nowrap text-3xl font-bold tabular-nums",
                money.monthlyEarnings < 0 ? "text-red-700 dark:text-red-400" : "text-zinc-900 dark:text-white",
              ].join(" ")}
            >
              {item.range
                ? `${formatInt(item.range.earningsLow)}–${formatInt(item.range.earningsHigh)} zł`
                : `${formatInt(money.monthlyEarnings)} zł`}
            </strong>{" "}
            {ui.perMonth}
          </p>
          <p className="text-lg leading-snug">
            {ui.working}{" "}
            <strong className="whitespace-nowrap text-3xl font-bold tabular-nums">{formatHours(hours)} h</strong>{" "}
            {ui.perWeek}
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {item.range && <>{ui.typically(formatInt(money.monthlyEarnings))} · </>}
            {perHour !== null && perHour > 0 && <>{ui.perDrivingHour(formatInt(perHour))} · </>}
            {ui.beforeTax}
          </p>
        </div>
      )}

      {mode === "A" && item.fitsHours !== null && (
        <p
          className={[
            "rounded-lg px-3 py-2 text-sm font-medium",
            item.fitsHours
              ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"
              : "bg-amber-50 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
          ].join(" ")}
        >
          {item.fitsHours
            ? ui.fits(formatInt(target ?? 0), formatHours(result.weeklyHours!), formatHours(hours))
            : ui.needsMore(formatInt(target ?? 0), formatHours(result.weeklyHours!), formatHours(item.extraHours!))}
          {item.range?.hoursLow != null && item.range.hoursHigh != null && (
            <span className="block font-normal">
              {ui.dependsOnTurnover(formatHours(item.range.hoursLow), formatHours(item.range.hoursHigh))}
            </span>
          )}
        </p>
      )}

      {result.flags.unrealistic && mode === "A" && <Warning>{COPY.unrealistic}</Warning>}
      {group === "ranked" && money?.flags.loss && <Warning>{COPY.loss}</Warning>}
      {group === "neverProfitable" && <Warning>{COPY.neverProfitable}</Warning>}
      {group === "incomplete" && <Warning>{t.missingFieldsText(result.missingFields)}</Warning>}

      {item.marks.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label={ui.prioritiesAria}>
          {item.marks.map((m) => (
            <li
              key={m.priority}
              className={[
                "rounded-full px-3 py-1 text-xs font-medium",
                m.status === "yes"
                  ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100"
                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
              ].join(" ")}
            >
              {MARK_ICON[m.status]} {t.priorityLabels[m.priority]}
              {MARK_TEXT[m.status] && `: ${MARK_TEXT[m.status]}`}
            </li>
          ))}
        </ul>
      )}

      <ContractTerms offer={offer} t={t} />

      {w && (
        <details className="text-sm">
          <summary className="cursor-pointer font-medium text-zinc-700 dark:text-zinc-300">
            {ui.breakdown(formatHours(hours))}
          </summary>
          <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 tabular-nums">
            <Row label={ui.turnover} value={w.turnover} />
            <Row label={ui.appCommission} value={-w.appCommission} />
            <Row label={`${ui.rideVat}${money?.flags.vatAssumed ? ui.vatAssumedSuffix : ""}`} value={-w.rideVat} />
            {w.partnerPercentFee > 0 && <Row label={ui.partnerPercentFee} value={-w.partnerPercentFee} />}
            {w.partnerFixedFee > 0 && <Row label={ui.partnerFixedFee} value={-w.partnerFixedFee} />}
            {w.partnerSplitShare > 0 && <Row label={ui.partnerShare} value={-w.partnerSplitShare} />}
            {w.rent > 0 && <Row label={ui.car} value={-w.rent} />}
            {w.fuel > 0 && <Row label={ui.fuel} value={-w.fuel} />}
            <dt className="border-t border-zinc-200 pt-1 font-semibold dark:border-zinc-700">{ui.weeklyEarnings}</dt>
            <dd className="border-t border-zinc-200 pt-1 text-right font-semibold dark:border-zinc-700">
              {formatInt(w.earnings)} zł
            </dd>
            {money?.monthlyEarnings != null && (
              <>
                <dt className="font-semibold">{ui.monthlyEarnings}</dt>
                <dd className="text-right font-semibold">{formatInt(money.monthlyEarnings)} zł</dd>
              </>
            )}
          </dl>
          {money?.flags.vatAssumed && <p className="mt-2 text-xs text-zinc-500">{COPY.vatAssumed}</p>}
        </details>
      )}

      <div className="flex flex-col gap-3 border-t border-zinc-200 pt-3 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-500">
          <a href={offer.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
            {COPY.source}
          </a>
          {" · "}
          {COPY.verified}: {formatDate(offer.verifiedAt)}
        </p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={() => track("partner_click", { offerId: offer.id, city: offer.city })}
          className="rounded-xl border-2 border-burgundy-700 px-4 py-2 text-center text-sm font-semibold text-burgundy-800 hover:bg-burgundy-50 dark:border-burgundy-500 dark:text-burgundy-300 dark:hover:bg-burgundy-950"
        >
          {COPY.goToPartner}
        </a>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <>
      <dt className="text-zinc-600 dark:text-zinc-400">{label}</dt>
      <dd className="text-right">{value < 0 ? `− ${formatInt(-value)}` : formatInt(value)} zł</dd>
    </>
  );
}

function Warning({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
      {children}
    </p>
  );
}

function ContractTerms({ offer, t }: { offer: Offer; t: Dict }) {
  const rows = t.contractTermRows(offer);
  const anyUnknown = rows.some((r) => r.unknown);
  return (
    <div className="text-sm">
      <p className="font-medium text-zinc-700 dark:text-zinc-300">{t.contract.title}</p>
      <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <dt className="text-zinc-500">{r.label}</dt>
            <dd className={r.unknown ? "text-zinc-400 italic" : "text-zinc-800 dark:text-zinc-200"}>{r.value}</dd>
          </div>
        ))}
      </dl>
      {anyUnknown && <p className="mt-1 text-xs text-zinc-500">{t.contract.askHint}</p>}
    </div>
  );
}
