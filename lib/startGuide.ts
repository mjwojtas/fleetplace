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
