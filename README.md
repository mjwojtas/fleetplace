# FleetPlace

FleetPlace to porównywarka i marketplace partnerów flotowych dla kierowców aplikacji przewozowych
w Polsce (Warszawa, Kraków, Trójmiasto). Kierowca porównuje oferty partnerów według przewidywanego
zarobku albo liczby godzin potrzebnych do osiągnięcia celu. Partnerzy zarządzają swoimi ofertami
w osobnym panelu.

> **Wersja demonstracyjna.** Projekt nie jest uruchomiony komercyjnie. Płatności (gdy powstaną) będą
> działać wyłącznie w trybie testowym Stripe i nie będą pobierane żadne prawdziwe opłaty.

## Status

Przygotowanie do zamkniętego testu z kierowcami. Gotowe: ścieżka kierowcy (wywiad, ranking, werdykt),
strona „Jak zacząć”, warunki umowy na kartach ofert, wersje PL / UA / EN, anonimowy pomiar lejka
i ochrona hasłem. Panel partnera i testowe płatności powstają w kolejnych krokach.
Wdrożenie: [docs/DEPLOY.md](docs/DEPLOY.md).

## Dokumentacja

- [SPEC.md](SPEC.md) — specyfikacja produktu
- [CLAUDE.md](CLAUDE.md) — zasady techniczne obowiązujące w repozytorium

## Technologia

- [Next.js](https://nextjs.org) (App Router, TypeScript) i Tailwind CSS
- Supabase (baza Postgres, logowanie partnerów) — planowane
- Stripe, wyłącznie tryb testowy — planowane
- Hosting na Vercel — planowane

## Uruchomienie

Wymagania: Node.js w wersji 20.9 lub nowszej (projekt rozwijany na aktualnej wersji LTS).

```bash
npm install
npm run dev
```

Strona będzie dostępna pod adresem http://localhost:3000.

| Polecenie | Opis |
|---|---|
| `npm run dev` | serwer deweloperski |
| `npm run build` | wersja produkcyjna |
| `npm test` | testy jednostkowe (Vitest) |
| `npm run lint` | kontrola kodu (ESLint) |

## Zasady

- **Uczciwy ranking:** kolejność zależy wyłącznie od warunków ofert. Płatne promowanie wyświetla się
  w osobnym, oznaczonym bloku, co sprawdza automatyczny test.
- **Prywatność:** strona dla kierowców nie zbiera danych osobowych. Statystyki są anonimowe.
- **Jakość danych:** każda oferta ma link do publicznego źródła i datę weryfikacji.
- **Klucze:** klucze API są wyłącznie w pliku `.env.local`, który nigdy nie trafia do repozytorium.

## Licencja

[MIT](LICENSE)
