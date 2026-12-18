/**
 * Interface languages (hypothesis H4): Polish (source), Ukrainian and English.
 * Polish texts live in lib/copy.ts (SPEC.md 2a). Ukrainian and English are translations
 * prepared without a native-speaker review; they need checking before a public launch.
 * Amounts stay in PLN and use Polish number formatting in every language.
 */
import type { City, Offer } from "./calc";
import * as pl from "./copy";
import type { CarChoice } from "./data";
import type { DriverAnswers, Priority, RankingResult, Relaxation } from "./ranking";
import { START_GUIDE_EN, START_GUIDE_PL, START_GUIDE_UK, type StartGuide } from "./startGuide";

export const LANGS = ["pl", "uk", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_NAMES: Record<Lang, string> = { pl: "Polski", uk: "Українська", en: "English" };
export const LANG_SHORT: Record<Lang, string> = { pl: "PL", uk: "UA", en: "EN" };

export function parseLang(value: unknown): Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value) ? (value as Lang) : "pl";
}

type ContractInput = Pick<Offer, "deposit" | "noticeWeeks" | "exitPenalty" | "carType">;
type ContractRow = { label: string; value: string; unknown: boolean };

export interface Dict {
  lang: Lang;
  copy: {
    hourlyEstimate: string;
    intro: {
      title: string;
      body: string;
      start: string;
      startGuideLink: string;
      disclaimerTitle: string;
      disclaimer: string;
    };
    earningsFactors: { title: string; items: ReadonlyArray<readonly [string, string]>; closing: string };
    back: string;
    next: string;
    summaryButton: string;
    changeAnswers: string;
    resultHeading: string;
    whatDoesItMean: string;
    tooltip: string;
    footnote: (date: string) => string;
    unrealistic: string;
    loss: string;
    rankingRules: string;
    neverProfitable: string;
    vatAssumed: string;
    needsHourlyInput: string;
    incompleteHeading: string;
    incompleteNote: string;
    goToPartner: string;
    source: string;
    verified: string;
    emptyTitle: string;
    assumptionsTitle: string;
  };
  questions: {
    city: string;
    hours: string;
    target: string;
    targetNote: string;
    car: string;
    priorities: string;
    prioritiesNote: string;
  };
  cityOptions: Array<{ value: City; label: string }>;
  hoursOptions: Array<{ value: number; label: string }>;
  targetOptions: Array<{ value: number | null; label: string }>;
  carOptions: Array<{ value: CarChoice; label: string }>;
  priorityLabels: Record<Priority, string>;
  summarySentence: (a: DriverAnswers) => string;
  relaxationHint: (relax: Relaxation, count: number) => string;
  noRelaxationHint: string;
  verdictSentence: (ranking: RankingResult, answers: DriverAnswers) => string | null;
  missingFieldsText: (fields: string[]) => string;
  contractTermRows: (offer: ContractInput) => ContractRow[];
  contract: { title: string; askHint: string };
  ui: {
    navStartGuide: string;
    language: string;
    hourlyEnter: string;
    estimateSuffix: string;
    collapse: string;
    expand: string;
    hourlyLegend: string;
    hourlyHelp: string;
    from: string;
    typical: string;
    to: string;
    fuelLabel: string;
    fuelTypeAria: string;
    fuelAria: string;
    lpg: string;
    petrol: string;
    commission: string;
    commissionShort: string;
    hoursPerWeek: string;
    hoursShort: string;
    defaultsFrom: string;
    sourceWord: string;
    rankingAria: string;
    showTheseOffers: string;
    split: (driver: number, partner: number) => string;
    feeUnknown: string;
    feeMonthly: (monthly: string, weekly: string) => string;
    feeWeekly: (weekly: string) => string;
    baseAfterCommission: string;
    baseTurnover: string;
    rent: (weekly: string) => string;
    fuelIncluded: string;
    termsFallback: string;
    apps: string;
    youWillEarn: string;
    perMonth: string;
    working: string;
    perWeek: string;
    typically: (amount: string) => string;
    perDrivingHour: (amount: string) => string;
    beforeTax: string;
    fits: (target: string, hours: string, h: string) => string;
    needsMore: (target: string, hours: string, extra: string) => string;
    dependsOnTurnover: (low: string, high: string) => string;
    prioritiesAria: string;
    markNo: string;
    markUnknown: string;
    breakdown: (h: string) => string;
    turnover: string;
    appCommission: string;
    rideVat: string;
    vatAssumedSuffix: string;
    partnerPercentFee: string;
    partnerFixedFee: string;
    partnerShare: string;
    car: string;
    fuel: string;
    weeklyEarnings: string;
    monthlyEarnings: string;
    checkedOn: string;
  };
  startGuide: StartGuide;
}

const fmt = pl.formatInt;
const fh = pl.formatHours;

// ---------------------------------------------------------------------------
// Polish (source texts from lib/copy.ts)
// ---------------------------------------------------------------------------

export const PL: Dict = {
  lang: "pl",
  copy: pl.COPY,
  questions: pl.QUESTIONS,
  cityOptions: pl.CITY_OPTIONS,
  hoursOptions: pl.HOURS_OPTIONS,
  targetOptions: pl.TARGET_OPTIONS,
  carOptions: pl.CAR_OPTIONS,
  priorityLabels: pl.PRIORITY_LABELS,
  summarySentence: pl.summarySentence,
  relaxationHint: pl.relaxationHint,
  noRelaxationHint: pl.NO_RELAXATION_HINT,
  verdictSentence: pl.verdictSentence,
  missingFieldsText: pl.missingFieldsText,
  contractTermRows: pl.contractTermRows,
  contract: pl.CONTRACT_COPY,
  ui: {
    navStartGuide: "Jak zacząć",
    language: "Język",
    hourlyEnter: "obrót: wpisz",
    estimateSuffix: ", szacunek",
    collapse: "Zwiń",
    expand: "Zmień",
    hourlyLegend: "Obrót na godzinę (zł)",
    hourlyHelp:
      "Ile płacą pasażerowie za godzinę jazdy, przed prowizją. Zarobek pokazujemy jako przedział od–do, ranking liczymy z wartości typowej.",
    from: "od",
    typical: "typowo",
    to: "do",
    fuelLabel: "Paliwo (% obrotu)",
    fuelTypeAria: "Rodzaj paliwa",
    fuelAria: "Paliwo, procent obrotu",
    lpg: "LPG",
    petrol: "Benzyna",
    commission: "Prowizja aplikacji",
    commissionShort: "prowizja",
    hoursPerWeek: "Godziny jazdy tygodniowo",
    hoursShort: "h tyg.",
    defaultsFrom: "Wartości domyślne:",
    sourceWord: "źródło",
    rankingAria: "Ranking ofert",
    showTheseOffers: "Pokaż te oferty",
    split: (d, p) => `Podział ${d}/${p} (Ty/partner)`,
    feeUnknown: "Opłata stała (kwota nieznana)",
    feeMonthly: (m, w) => `Opłata ${m} zł/mies. (≈ ${w} zł/tydz.)`,
    feeWeekly: (w) => `Opłata ${w} zł/tydz.`,
    baseAfterCommission: " kwoty po prowizji aplikacji",
    baseTurnover: " obrotu",
    rent: (w) => `Auto ${w} zł/tydz.`,
    fuelIncluded: "paliwo w cenie",
    termsFallback: "Warunki rozliczenia",
    apps: "Aplikacje",
    youWillEarn: "Zarobisz",
    perMonth: "miesięcznie,",
    working: "pracując",
    perWeek: "tygodniowo",
    typically: (a) => `typowo ${a} zł`,
    perDrivingHour: (a) => `ok. ${a} zł za godzinę jazdy`,
    beforeTax: "przed podatkiem",
    fits: (t, h, H) => `✅ Cel ${t} zł osiągniesz w ${h} h tygodniowo. Mieścisz się w ${H} h.`,
    needsMore: (t, h, e) => `⚠ Na cel ${t} zł potrzebujesz ${h} h tygodniowo, czyli o ${e} h więcej.`,
    dependsOnTurnover: (lo, hi) => `Zależnie od obrotu na godzinę: ${lo}–${hi} h.`,
    prioritiesAria: "Twoje priorytety",
    markNo: "nie",
    markUnknown: "brak informacji",
    breakdown: (h) => `Rozbicie kosztów (tygodniowo, przy ${h} h)`,
    turnover: "Obrót z przejazdów",
    appCommission: "Prowizja aplikacji",
    rideVat: "VAT od przejazdów",
    vatAssumedSuffix: " (założenie 8%)",
    partnerPercentFee: "Opłata procentowa partnera",
    partnerFixedFee: "Opłata stała partnera",
    partnerShare: "Udział partnera",
    car: "Auto",
    fuel: "Paliwo",
    weeklyEarnings: "Twój zarobek tygodniowo",
    monthlyEarnings: "Twój zarobek miesięcznie",
    checkedOn: "Stan na",
  },
  startGuide: START_GUIDE_PL,
};

// ---------------------------------------------------------------------------
// Shared helpers for the translations
// ---------------------------------------------------------------------------

type RankedItem = RankingResult["items"][number];
const partnerName = (i: RankedItem) => i.partner?.name ?? i.offer.partnerId;

function rankedWithMoney(ranking: RankingResult) {
  return ranking.items.filter((i) => i.group === "ranked" && i.earningsAtHours?.monthlyEarnings != null);
}

function closestItem(ranked: RankedItem[]) {
  return ranked.filter((i) => i.extraHours !== null).reduce((a, b) => (b.extraHours! < a.extraHours! ? b : a));
}

const MISSING_UK: Record<string, string> = {
  weeklyFee: "суми фіксованої плати",
  percent: "відсотка для партнера",
  feeBase: "бази нарахування відсотка",
  driverShare: "частки водія",
  weeklyRent: "вартості оренди авто",
};

const MISSING_EN: Record<string, string> = {
  weeklyFee: "fixed fee amount",
  percent: "partner percentage",
  feeBase: "base for the percentage",
  driverShare: "driver's share",
  weeklyRent: "car rental cost",
};

// ---------------------------------------------------------------------------
// Ukrainian
// ---------------------------------------------------------------------------

const UK_CITY_GEN: Record<City, string> = { warszawa: "Варшави", krakow: "Кракова", trojmiasto: "Триміста" };
const UK_CAR: Record<CarChoice, string> = {
  own: " власним авто",
  rental: " орендованим авто",
  split: " авто позмінно з іншим водієм",
  any: "",
};

/** Ukrainian plural: 1 пропозиція, 2–4 пропозиції, 5+ пропозицій. */
function ukOffers(n: number): string {
  const last = n % 10;
  const lastTwo = n % 100;
  if (last === 1 && lastTwo !== 11) return `${n} пропозицію`;
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return `${n} пропозиції`;
  return `${n} пропозицій`;
}

export const UK: Dict = {
  lang: "uk",
  copy: {
    hourlyEstimate:
      "Оцінка. Ми не маємо публічного джерела обороту за годину для Триміста. Взяли значення як для Кракова, бо джерело подає для Гданська і Кракова однаковий діапазон заробітку. Якщо знаєте свій заробіток за годину, введіть власне значення.",
    intro: {
      title: "Знайдіть флотового партнера, з яким вигідно саме вам!",
      body:
        "Дайте відповідь на 5 коротких запитань. Ми порівняємо пропозиції партнерів у вашому місті та покажемо, скільки ви заробите або скільки потрібно їздити. Ми не питаємо імені, телефону чи e-mail.",
      start: "Почати",
      startGuideLink: "Тільки починаєте? Перевірте, які документи потрібні",
      disclaimerTitle: "Ми показуємо оцінку, а не обіцянку.",
      disclaimer:
        "Ваш заробіток залежить передусім від того, скільки пасажири заплатять вам за годину їзди (місто, час і дні, трафік), а також від витрат: комісії застосунку, плати партнеру, авто й пального. Сприймайте суми як порядок величини.",
    },
    earningsFactors: {
      title: "Від чого залежить ваш заробіток?",
      items: [
        ["Оборот за годину", "місто, час і дні їзди (вечори, вихідні, події), погода, ваш досвід і те, скільки замовлень ви приймаєте."],
        ["Кількість годин", "які ви реально проїздите."],
        ["Витрати", "комісія застосунку, ПДВ з поїздок, плата партнеру, оренда авто, пальне (LPG чи бензин, витрата вашого авто)."],
        ["Бонуси й чайові", "можуть збільшити заробіток, але ми їх не враховуємо."],
        ["Податок і ZUS", "не віднімаємо, бо вони залежать від вашого договору та ситуації."],
      ],
      closing: "Тому ми показуємо діапазон, а не точну суму. Умови завжди підтверджуйте в партнера.",
    },
    back: "Назад",
    next: "Далі",
    summaryButton: "Показати моїх партнерів",
    changeAnswers: "Змінити відповіді",
    resultHeading: "Ваш заробіток (до сплати податку)",
    whatDoesItMean: "Що це означає?",
    tooltip:
      "Це те, що залишається вам з оплати за поїздки після вирахування комісії застосунку, плати партнеру, оренди авто й пального. Ми не віднімали податок і ZUS, бо вони залежать від вашого договору та ситуації. Чайові й бонуси не враховано.",
    footnote: (date) =>
      `Це оцінка на основі публічних пропозицій станом на ${date} і ваших припущень. Остаточні умови підтвердіть у партнера перед підписанням договору.`,
    unrealistic: "Понад 60 годин на тиждень. За цих припущень мета нереальна. Змініть суму або припущення.",
    loss: "За такої кількості годин витрати (наприклад, оренда) більші за заробіток. Збільште кількість годин або оберіть пропозицію без фіксованих платежів.",
    rankingRules:
      "Як ми складаємо рейтинг: за вашим місячним заробітком при вказаній кількості годин, лише на основі умов пропозицій. Платежі партнерів не впливають на порядок.",
    neverProfitable: "За цих припущень ця пропозиція не вигідна: витрати зростають швидше за заробіток.",
    vatAssumed: "Пропозиція не вказує ПДВ з поїздок, ми прийняли 8%.",
    needsHourlyInput:
      "Ми не маємо публічного джерела обороту за годину для цього міста. Введіть у «Ваших припущеннях», скільки в середньому платять пасажири за годину їзди, і ми порахуємо результат.",
    incompleteHeading: "Пропозиції з неповними даними",
    incompleteNote: "Ми не рахуємо результат, бо джерело не подає всіх умов.",
    goToPartner: "Перейти до партнера",
    source: "Джерело",
    verified: "Перевірено",
    emptyTitle: "Жодна пропозиція не відповідає вашим відповідям.",
    assumptionsTitle: "Ваші припущення",
  },
  questions: {
    city: "Де ви хочете їздити?",
    hours: "Скільки часу ви хочете приділяти їзді?",
    target: "Скільки ви хочете заробляти щонайменше на місяць?",
    targetNote: "(після платежів і пального, до сплати податку)",
    car: "На чому ви хочете їздити?",
    priorities: "Що для вас важливо?",
    prioritiesNote: "(можна обрати кілька або жодного)",
  },
  cityOptions: [
    { value: "warszawa", label: "Варшава" },
    { value: "krakow", label: "Краків" },
    { value: "trojmiasto", label: "Тримісто (Гданськ, Гдиня, Сопот)" },
  ],
  hoursOptions: [
    { value: 12, label: "Підробіток, напр. вихідні (~12 год/тижд.)" },
    { value: 20, label: "Пів ставки (~20 год)" },
    { value: 40, label: "Повна ставка (~40 год)" },
    { value: 50, label: "Більше (~50 год)" },
  ],
  targetOptions: [
    { value: 1500, label: "1500 zł" },
    { value: 3000, label: "3000 zł" },
    { value: 5000, label: "5000 zł" },
    { value: 7000, label: "7000 zł" },
    { value: null, label: "Не знаю, покажіть, скільки я заробляю" },
  ],
  carOptions: [
    { value: "own", label: "Власним авто" },
    { value: "rental", label: "Орендованим авто лише для мене" },
    { value: "split", label: "Авто позмінно з іншим водієм" },
    { value: "any", label: "Ще не знаю" },
  ],
  priorityLabels: {
    multiApp: "Кілька застосунків одночасно",
    noDeposit: "Без застави",
    fastPayout: "Швидкі виплати",
    language: "Обслуговування українською або англійською",
    noIdleFee: "Без плати за тиждень без їзди",
  },
  summarySentence: (a) => {
    const goal =
      a.target === null ? "який хоче перевірити, скільки заробить" : `який хоче заробляти щонайменше ${fmt(a.target)} zł на місяць`;
    return `Шукаємо партнера для водія з ${UK_CITY_GEN[a.city]}, ${goal}, їздячи близько ${a.hours} годин на тиждень${UK_CAR[a.car]}.`;
  },
  relaxationHint: (relax, count) => {
    const found = `знайдете ${ukOffers(count)}`;
    switch (relax) {
      case "car":
        return `Змініть відповідь «На чому ви хочете їздити?» на «Ще не знаю»: ${found}.`;
      case "multiApp":
        return `Зніміть позначку «Кілька застосунків одночасно»: ${found}.`;
      case "carAndMultiApp":
        return `Змініть відповідь «На чому ви хочете їздити?» на «Ще не знаю» і зніміть позначку «Кілька застосунків одночасно»: ${found}.`;
    }
  },
  noRelaxationHint: "У цьому місті ще немає пропозицій з такими умовами. Спробуйте інше місто або поверніться пізніше.",
  verdictSentence: (ranking, answers) => {
    const ranked = rankedWithMoney(ranking);
    if (ranked.length === 0) return null;
    const H = fh(answers.hours);
    const best = ranked[0];
    const amount = fmt(best.earningsAtHours!.monthlyEarnings!);
    if (ranking.mode === "B" || answers.target === null) {
      return `Найбільше ви заробите в ${partnerName(best)}: ${amount} zł на місяць при ${H} год.`;
    }
    const X = fmt(answers.target);
    const fitting = ranked.filter((i) => i.fitsHours);
    if (fitting.length > 0) {
      return `Пропозицій, що дадуть вам щонайменше ${X} zł при ${H} год на тиждень: ${fitting.length}. Найкраща: ${partnerName(best)}, ${amount} zł.`;
    }
    const c = closestItem(ranked);
    return `При ${H} год на тиждень жодна пропозиція не дасть ${X} zł. Найближче: ${partnerName(c)}, потрібно на ${fh(c.extraHours!)} год більше.`;
  },
  missingFieldsText: (fields) => `Бракує: ${fields.map((f) => MISSING_UK[f] ?? f).join(", ")}.`,
  contractTermRows: (o) => {
    const unknown = "джерело не вказує";
    return [
      {
        label: "Застава",
        value: o.deposit == null ? unknown : o.deposit === 0 ? "без застави" : `${fmt(o.deposit)} zł`,
        unknown: o.deposit == null,
      },
      {
        label: "Термін розірвання",
        value:
          o.noticeWeeks == null ? unknown : o.noticeWeeks === 0 ? "без терміну" : o.noticeWeeks === 1 ? "1 тиждень" : `${o.noticeWeeks} тижн.`,
        unknown: o.noticeWeeks == null,
      },
      {
        label: "Штраф за вихід",
        value: o.exitPenalty == null ? unknown : o.exitPenalty ? "так, уточніть суму" : "без штрафу",
        unknown: o.exitPenalty == null,
      },
    ];
  },
  contract: { title: "Умови договору", askHint: "Відсутні умови підтвердіть у партнера перед підписанням договору." },
  ui: {
    navStartGuide: "Як почати",
    language: "Мова",
    hourlyEnter: "оборот: введіть",
    estimateSuffix: ", оцінка",
    collapse: "Згорнути",
    expand: "Змінити",
    hourlyLegend: "Оборот за годину (zł)",
    hourlyHelp:
      "Скільки платять пасажири за годину їзди, до комісії. Заробіток показуємо як діапазон від–до, рейтинг рахуємо з типового значення.",
    from: "від",
    typical: "типово",
    to: "до",
    fuelLabel: "Пальне (% обороту)",
    fuelTypeAria: "Тип пального",
    fuelAria: "Пальне, відсоток обороту",
    lpg: "LPG",
    petrol: "Бензин",
    commission: "Комісія застосунку",
    commissionShort: "комісія",
    hoursPerWeek: "Годин їзди на тиждень",
    hoursShort: "год/тижд.",
    defaultsFrom: "Значення за замовчуванням:",
    sourceWord: "джерело",
    rankingAria: "Рейтинг пропозицій",
    showTheseOffers: "Показати ці пропозиції",
    split: (d, p) => `Поділ ${d}/${p} (ви/партнер)`,
    feeUnknown: "Фіксована плата (сума невідома)",
    feeMonthly: (m, w) => `Плата ${m} zł/міс. (≈ ${w} zł/тижд.)`,
    feeWeekly: (w) => `Плата ${w} zł/тижд.`,
    baseAfterCommission: " суми після комісії застосунку",
    baseTurnover: " обороту",
    rent: (w) => `Авто ${w} zł/тижд.`,
    fuelIncluded: "пальне включено",
    termsFallback: "Умови розрахунку",
    apps: "Застосунки",
    youWillEarn: "Ви заробите",
    perMonth: "на місяць,",
    working: "працюючи",
    perWeek: "на тиждень",
    typically: (a) => `типово ${a} zł`,
    perDrivingHour: (a) => `бл. ${a} zł за годину їзди`,
    beforeTax: "до сплати податку",
    fits: (t, h, H) => `✅ Мети ${t} zł ви досягнете за ${h} год на тиждень. Вкладаєтеся в ${H} год.`,
    needsMore: (t, h, e) => `⚠ Для мети ${t} zł потрібно ${h} год на тиждень, тобто на ${e} год більше.`,
    dependsOnTurnover: (lo, hi) => `Залежно від обороту за годину: ${lo}–${hi} год.`,
    prioritiesAria: "Ваші пріоритети",
    markNo: "ні",
    markUnknown: "немає інформації",
    breakdown: (h) => `Розбивка витрат (на тиждень, при ${h} год)`,
    turnover: "Оборот з поїздок",
    appCommission: "Комісія застосунку",
    rideVat: "ПДВ з поїздок",
    vatAssumedSuffix: " (припущення 8%)",
    partnerPercentFee: "Відсоткова плата партнеру",
    partnerFixedFee: "Фіксована плата партнеру",
    partnerShare: "Частка партнера",
    car: "Авто",
    fuel: "Пальне",
    weeklyEarnings: "Ваш заробіток на тиждень",
    monthlyEarnings: "Ваш заробіток на місяць",
    checkedOn: "Станом на",
  },
  startGuide: START_GUIDE_UK,
};

// ---------------------------------------------------------------------------
// English
// ---------------------------------------------------------------------------

const EN_CAR: Record<CarChoice, string> = {
  own: " in their own car",
  rental: " in a rented car",
  split: " in a car shared in shifts",
  any: "",
};
const EN_CITY: Record<City, string> = { warszawa: "Warsaw", krakow: "Kraków", trojmiasto: "Tricity" };
const enOffers = (n: number) => `${n} ${n === 1 ? "offer" : "offers"}`;

export const EN: Dict = {
  lang: "en",
  copy: {
    hourlyEstimate:
      "Estimate. We have no public source for hourly turnover in Tricity. We use the Kraków values because a source gives the same earnings range for Gdańsk and Kraków. If you know your hourly earnings, enter your own value.",
    intro: {
      title: "Find a fleet partner that pays off for you!",
      body:
        "Answer 5 short questions. We compare partner offers in your city and show how much you will earn or how many hours you need to drive. We do not ask for your name, phone or e-mail.",
      start: "Start",
      startGuideLink: "Just starting? Check which documents you need",
      disclaimerTitle: "This is an estimate, not a promise.",
      disclaimer:
        "Your earnings depend mostly on how much passengers pay you per hour of driving (city, times and days, traffic) and on costs: app commission, partner fees, car and fuel. Treat the amounts as an order of magnitude.",
    },
    earningsFactors: {
      title: "What do your earnings depend on?",
      items: [
        ["Turnover per hour", "city, times and days you drive (evenings, weekends, events), weather, your experience and how many rides you accept."],
        ["Hours", "that you actually drive."],
        ["Costs", "app commission, VAT on rides, partner fees, car rental, fuel (LPG or petrol, your car's consumption)."],
        ["Bonuses and tips", "can raise your earnings, but we do not include them."],
        ["Tax and social security (ZUS)", "not deducted, because they depend on your contract and situation."],
      ],
      closing: "That is why we show a range, not an exact amount. Always confirm the terms with the partner.",
    },
    back: "Back",
    next: "Next",
    summaryButton: "Show my partners",
    changeAnswers: "Change answers",
    resultHeading: "Your earnings (before tax)",
    whatDoesItMean: "What does this mean?",
    tooltip:
      "What you keep from ride fares after app commission, partner fees, car rental and fuel. We did not deduct tax or social security, because they depend on your contract and situation. Tips and bonuses are not included.",
    footnote: (date) =>
      `This is an estimate based on public offers as of ${date} and your assumptions. Confirm the final terms with the partner before signing a contract.`,
    unrealistic: "More than 60 hours a week. This goal is unrealistic with these assumptions. Change the amount or the assumptions.",
    loss: "At this number of hours, costs (e.g. rental) are higher than what you earn. Drive more hours or choose an offer without fixed fees.",
    rankingRules:
      "How we rank: by your monthly earnings at the hours you gave, based only on the offer terms. Partner payments do not affect the order.",
    neverProfitable: "With these assumptions this offer does not pay off: costs grow faster than earnings.",
    vatAssumed: "The offer does not state VAT on rides, we assumed 8%.",
    needsHourlyInput:
      "We have no public source for hourly turnover in this city. Enter under “Your assumptions” how much passengers pay per hour of driving on average, and we will calculate the result.",
    incompleteHeading: "Offers with incomplete data",
    incompleteNote: "We do not calculate a result because the source does not give all the terms.",
    goToPartner: "Go to partner",
    source: "Source",
    verified: "Verified",
    emptyTitle: "No offer matches your answers.",
    assumptionsTitle: "Your assumptions",
  },
  questions: {
    city: "Where do you want to drive?",
    hours: "How much time do you want to spend driving?",
    target: "What is the minimum you want to earn per month?",
    targetNote: "(after fees and fuel, before tax)",
    car: "What do you want to drive?",
    priorities: "What matters to you?",
    prioritiesNote: "(choose any number, or none)",
  },
  cityOptions: [
    { value: "warszawa", label: "Warsaw" },
    { value: "krakow", label: "Kraków" },
    { value: "trojmiasto", label: "Tricity (Gdańsk, Gdynia, Sopot)" },
  ],
  hoursOptions: [
    { value: 12, label: "Occasionally, e.g. weekends (~12 h/week)" },
    { value: 20, label: "Part-time (~20 h)" },
    { value: 40, label: "Full-time (~40 h)" },
    { value: 50, label: "More (~50 h)" },
  ],
  targetOptions: [
    { value: 1500, label: "1500 zł" },
    { value: 3000, label: "3000 zł" },
    { value: 5000, label: "5000 zł" },
    { value: 7000, label: "7000 zł" },
    { value: null, label: "I don't know, show me what I'd earn" },
  ],
  carOptions: [
    { value: "own", label: "My own car" },
    { value: "rental", label: "A rented car just for me" },
    { value: "split", label: "A car shared in shifts with another driver" },
    { value: "any", label: "I don't know yet" },
  ],
  priorityLabels: {
    multiApp: "Several apps at once",
    noDeposit: "No deposit",
    fastPayout: "Fast payouts",
    language: "Support in Ukrainian or English",
    noIdleFee: "No fee in a week without driving",
  },
  summarySentence: (a) => {
    const goal = a.target === null ? "who wants to see how much they would earn" : `who wants to earn at least ${fmt(a.target)} zł a month`;
    return `We are looking for a partner for a driver in ${EN_CITY[a.city]} ${goal}, driving about ${a.hours} hours a week${EN_CAR[a.car]}.`;
  },
  relaxationHint: (relax, count) => {
    const found = `you will find ${enOffers(count)}`;
    switch (relax) {
      case "car":
        return `Change “What do you want to drive?” to “I don't know yet”: ${found}.`;
      case "multiApp":
        return `Untick “Several apps at once”: ${found}.`;
      case "carAndMultiApp":
        return `Change “What do you want to drive?” to “I don't know yet” and untick “Several apps at once”: ${found}.`;
    }
  },
  noRelaxationHint: "There are no offers with these conditions in this city yet. Try another city or come back soon.",
  verdictSentence: (ranking, answers) => {
    const ranked = rankedWithMoney(ranking);
    if (ranked.length === 0) return null;
    const H = fh(answers.hours);
    const best = ranked[0];
    const amount = fmt(best.earningsAtHours!.monthlyEarnings!);
    if (ranking.mode === "B" || answers.target === null) {
      return `You will earn the most with ${partnerName(best)}: ${amount} zł a month at ${H} h.`;
    }
    const X = fmt(answers.target);
    const fitting = ranked.filter((i) => i.fitsHours);
    if (fitting.length > 0) {
      return `${enOffers(fitting.length)} will give you at least ${X} zł at ${H} h a week. Best: ${partnerName(best)}, ${amount} zł.`;
    }
    const c = closestItem(ranked);
    return `At ${H} h a week no offer gives ${X} zł. Closest: ${partnerName(c)}, you need ${fh(c.extraHours!)} h more.`;
  },
  missingFieldsText: (fields) => `Missing: ${fields.map((f) => MISSING_EN[f] ?? f).join(", ")}.`,
  contractTermRows: (o) => {
    const unknown = "not stated by the source";
    return [
      {
        label: "Deposit",
        value: o.deposit == null ? unknown : o.deposit === 0 ? "no deposit" : `${fmt(o.deposit)} zł`,
        unknown: o.deposit == null,
      },
      {
        label: "Notice period",
        value:
          o.noticeWeeks == null ? unknown : o.noticeWeeks === 0 ? "none" : o.noticeWeeks === 1 ? "1 week" : `${o.noticeWeeks} weeks`,
        unknown: o.noticeWeeks == null,
      },
      {
        label: "Penalty for leaving",
        value: o.exitPenalty == null ? unknown : o.exitPenalty ? "yes, ask how much" : "no penalty",
        unknown: o.exitPenalty == null,
      },
    ];
  },
  contract: { title: "Contract terms", askHint: "Confirm the missing terms with the partner before signing." },
  ui: {
    navStartGuide: "How to start",
    language: "Language",
    hourlyEnter: "turnover: enter",
    estimateSuffix: ", estimate",
    collapse: "Hide",
    expand: "Change",
    hourlyLegend: "Turnover per hour (zł)",
    hourlyHelp:
      "How much passengers pay per hour of driving, before commission. Earnings are shown as a range; the ranking uses the typical value.",
    from: "from",
    typical: "typical",
    to: "to",
    fuelLabel: "Fuel (% of turnover)",
    fuelTypeAria: "Fuel type",
    fuelAria: "Fuel, percent of turnover",
    lpg: "LPG",
    petrol: "Petrol",
    commission: "App commission",
    commissionShort: "commission",
    hoursPerWeek: "Driving hours per week",
    hoursShort: "h/week",
    defaultsFrom: "Default values:",
    sourceWord: "source",
    rankingAria: "Offer ranking",
    showTheseOffers: "Show these offers",
    split: (d, p) => `Split ${d}/${p} (you/partner)`,
    feeUnknown: "Fixed fee (amount unknown)",
    feeMonthly: (m, w) => `Fee ${m} zł/month (≈ ${w} zł/week)`,
    feeWeekly: (w) => `Fee ${w} zł/week`,
    baseAfterCommission: " of the amount after app commission",
    baseTurnover: " of turnover",
    rent: (w) => `Car ${w} zł/week`,
    fuelIncluded: "fuel included",
    termsFallback: "Settlement terms",
    apps: "Apps",
    youWillEarn: "You will earn",
    perMonth: "a month,",
    working: "working",
    perWeek: "a week",
    typically: (a) => `typically ${a} zł`,
    perDrivingHour: (a) => `about ${a} zł per hour of driving`,
    beforeTax: "before tax",
    fits: (t, h, H) => `✅ You reach ${t} zł in ${h} h a week. That fits your ${H} h.`,
    needsMore: (t, h, e) => `⚠ For ${t} zł you need ${h} h a week, ${e} h more.`,
    dependsOnTurnover: (lo, hi) => `Depending on hourly turnover: ${lo}–${hi} h.`,
    prioritiesAria: "Your priorities",
    markNo: "no",
    markUnknown: "no information",
    breakdown: (h) => `Cost breakdown (weekly, at ${h} h)`,
    turnover: "Ride turnover",
    appCommission: "App commission",
    rideVat: "VAT on rides",
    vatAssumedSuffix: " (assumed 8%)",
    partnerPercentFee: "Partner percentage fee",
    partnerFixedFee: "Partner fixed fee",
    partnerShare: "Partner share",
    car: "Car",
    fuel: "Fuel",
    weeklyEarnings: "Your weekly earnings",
    monthlyEarnings: "Your monthly earnings",
    checkedOn: "As of",
  },
  startGuide: START_GUIDE_EN,
};

export const DICTS: Record<Lang, Dict> = { pl: PL, uk: UK, en: EN };

export function getDict(lang: Lang): Dict {
  return DICTS[lang];
}
