# Wdrożenie testowe na Vercel (zamknięty test)

Strona jest chroniona jednym wspólnym hasłem i nie jest indeksowana przez wyszukiwarki.
Bez hasła nikt jej nie otworzy, także pod adresem produkcyjnym.

## 1. Konto i projekt (robi właściciel)

1. Załóż konto na [vercel.com](https://vercel.com/signup), logując się przez GitHub (plan Hobby, bezpłatny).
2. **Add New → Project**, wybierz repozytorium `fleetplace`, framework wykryje się sam (Next.js).
3. Zanim klikniesz **Deploy**, dodaj zmienne środowiskowe (punkt 2).

## 2. Zmienne środowiskowe (Settings → Environment Variables)

| Nazwa | Wymagana | Opis |
|---|---|---|
| `SITE_PASSWORD` | tak | Wspólne hasło dla testerów. Wymyśl nowe, nie używaj hasła z innych serwisów. Nigdy nie wpisuj go do repozytorium. |
| `SUPABASE_URL` | nie | Adres projektu Supabase do anonimowych statystyk. Bez niego strona działa, ale zdarzenia nie są zapisywane. |
| `SUPABASE_ANON_KEY` | nie | Klucz publiczny (anon) Supabase. Tabela pozwala tylko na zapis, nie na odczyt. |

Ustaw zmienne dla środowisk **Production** i **Preview**.

## 3. Statystyki (opcjonalnie, Supabase)

1. Załóż projekt na [supabase.com](https://supabase.com) (plan Free).
2. W **SQL Editor** uruchom plik `supabase/migrations/001_events.sql`.
3. Skopiuj **Project URL** i klucz **anon public** do zmiennych z punktu 2, potem **Redeploy**.
4. Raport lejka: uruchom `docs/metrics.sql` w SQL Editor.

## 4. Sprawdzenie po wdrożeniu

- Adres strony pyta o hasło (nazwa użytkownika dowolna).
- Po podaniu hasła widać baner „Wersja demonstracyjna.” i stopkę z polityką prywatności.
- `/robots.txt` blokuje indeksowanie.
- Przełącznik PL / UA / EN w nagłówku zmienia język.

## 5. Udostępnienie testerom

Wyślij adres i hasło osobno (np. adres SMS-em, hasło ustnie). Po teście zmień hasło albo usuń projekt w Vercel.
