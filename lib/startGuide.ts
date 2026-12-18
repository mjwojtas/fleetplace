/**
 * "Co muszę mieć, żeby zacząć" (hypothesis H2, not yet validated with drivers).
 * Every item points to a public source with the date it was checked. This is not legal advice.
 */

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideItem {
  title: string;
  body: string;
  sources: GuideSource[];
}

export interface StartGuide {
  title: string;
  intro: string;
  items: GuideItem[];
  costsTitle: string;
  costs: string;
  costsSource: GuideSource;
  footer: string;
  checkedAt: string;
}

const WARSAW_LICENCE: GuideSource = {
  label: "Warszawa 19115: licencja na przewóz osób (wymagania wobec kierowców)",
  url: "https://warszawa19115.pl/pl/-/licencja-na-wykonywanie-krajowego-transportu-drogowego-osob",
};

const POLISH_LICENCE: GuideSource = {
  label: "Auto Świat: od 17 czerwca 2024 polskie prawo jazdy dla kierowców aplikacji",
  url: "https://www.auto-swiat.pl/wiadomosci/aktualnosci/17-czerwca-weszly-nowe-przepisy-dla-kierowcow-wazna-zmiana-dotyczaca-prawa-jazdy/ynehg2r",
};

export const START_GUIDE_PL: StartGuide = {
  title: "Co musisz mieć, żeby zacząć",
  intro:
    "Lista dokumentów, które zwykle są potrzebne, żeby jeździć w aplikacjach przewozowych przez partnera flotowego. Partner pomaga je skompletować, a jego licencja pozwala Ci jeździć bez zakładania własnej firmy.",
  items: [
    {
      title: "Polskie prawo jazdy kategorii B",
      body: "Od 17 czerwca 2024 roku do przewozu osób potrzebne jest polskie prawo jazdy. Zagraniczne trzeba wcześniej wymienić.",
      sources: [POLISH_LICENCE, WARSAW_LICENCE],
    },
    {
      title: "Zaświadczenie o niekaralności",
      body: "Z Krajowego Rejestru Karnego, wydane nie wcześniej niż miesiąc przed złożeniem dokumentów. Można je zamówić online.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Badania lekarskie i psychologiczne",
      body: "Orzeczenia o braku przeciwwskazań zdrowotnych i psychologicznych do pracy na stanowisku kierowcy.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Licencja: własna albo partnera",
      body: "Przewóz osób wymaga licencji. Najczęściej kierowca jeździ na licencji partnera flotowego, który wpisuje go do swojej działalności. Wtedy nie potrzebujesz własnej firmy.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Auto przygotowane do przewozu osób",
      body: "Jeśli jeździsz własnym autem, partner powie, czego wymaga (np. wpis w dowodzie rejestracyjnym, przegląd, ubezpieczenie). Przy wynajmie auto jest już przygotowane.",
      sources: [WARSAW_LICENCE],
    },
  ],
  costsTitle: "Ile to kosztuje (orientacyjnie)",
  costs:
    "Jeden z partnerów podaje: badania lekarskie ok. 200 zł, badania psychologiczne ok. 150 zł, zaświadczenie o niekaralności ok. 20–30 zł. Ceny różnią się między miastami i placówkami. Część partnerów zwraca te koszty po określonej liczbie kursów.",
  costsSource: { label: "BT Partner: koszty startu", url: "https://btpartner.pl/koszty/" },
  footer:
    "To ogólna informacja, nie porada prawna. Przepisy i wymagania aplikacji mogą się zmienić. Przed startem potwierdź listę dokumentów u wybranego partnera.",
  checkedAt: "2026-12-18",
};

export const START_GUIDE_UK: StartGuide = {
  title: "Що потрібно, щоб почати",
  intro:
    "Список документів, які зазвичай потрібні, щоб їздити в застосунках через флотового партнера. Партнер допомагає їх зібрати, а його ліцензія дозволяє вам їздити без власної фірми.",
  items: [
    {
      title: "Польське посвідчення водія категорії B",
      body: "З 17 червня 2024 року для перевезення пасажирів потрібне польське посвідчення водія. Іноземне треба заздалегідь обміняти.",
      sources: [POLISH_LICENCE, WARSAW_LICENCE],
    },
    {
      title: "Довідка про несудимість",
      body: "З Національного реєстру судимостей (KRK), видана не раніше ніж за місяць до подання документів. Її можна замовити онлайн.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Медичний і психологічний огляд",
      body: "Висновки про відсутність медичних і психологічних протипоказань до роботи водієм.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Ліцензія: власна або партнера",
      body: "Перевезення пасажирів потребує ліцензії. Найчастіше водій їздить за ліцензією флотового партнера. Тоді власна фірма не потрібна.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Авто, підготовлене до перевезення пасажирів",
      body: "Якщо їздите власним авто, партнер скаже, що потрібно (наприклад, запис у техпаспорті, техогляд, страховка). При оренді авто вже підготовлене.",
      sources: [WARSAW_LICENCE],
    },
  ],
  costsTitle: "Скільки це коштує (орієнтовно)",
  costs:
    "Один із партнерів подає: медичний огляд бл. 200 zł, психологічні тести бл. 150 zł, довідка про несудимість бл. 20–30 zł. Ціни різняться залежно від міста й закладу. Деякі партнери повертають ці витрати після певної кількості поїздок.",
  costsSource: { label: "BT Partner: koszty startu (польською)", url: "https://btpartner.pl/koszty/" },
  footer:
    "Це загальна інформація, а не юридична консультація. Правила і вимоги застосунків можуть змінитися. Перед стартом підтвердіть список документів у вибраного партнера.",
  checkedAt: "2026-12-18",
};

export const START_GUIDE_EN: StartGuide = {
  title: "What you need to start",
  intro:
    "Documents usually needed to drive in ride-hailing apps through a fleet partner. The partner helps you collect them, and its licence lets you drive without running your own company.",
  items: [
    {
      title: "Polish category B driving licence",
      body: "Since 17 June 2024 a Polish driving licence is required to carry passengers. A foreign licence must be exchanged first.",
      sources: [POLISH_LICENCE, WARSAW_LICENCE],
    },
    {
      title: "Criminal record certificate",
      body: "From the National Criminal Register (KRK), issued no earlier than one month before you submit documents. You can order it online.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Medical and psychological tests",
      body: "Certificates that there are no medical or psychological contraindications to working as a driver.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "Licence: your own or the partner's",
      body: "Carrying passengers requires a licence. Most drivers work under the fleet partner's licence, so they do not need their own company.",
      sources: [WARSAW_LICENCE],
    },
    {
      title: "A car prepared for carrying passengers",
      body: "If you drive your own car, the partner will tell you what is needed (e.g. an entry in the registration certificate, inspection, insurance). A rented car is already prepared.",
      sources: [WARSAW_LICENCE],
    },
  ],
  costsTitle: "How much it costs (indicative)",
  costs:
    "One partner lists: medical tests about 200 zł, psychological tests about 150 zł, criminal record certificate about 20–30 zł. Prices vary by city and clinic. Some partners refund these costs after a number of rides.",
  costsSource: { label: "BT Partner: start-up costs (in Polish)", url: "https://btpartner.pl/koszty/" },
  footer:
    "This is general information, not legal advice. Rules and app requirements may change. Confirm the list of documents with your chosen partner before you start.",
  checkedAt: "2026-12-18",
};
