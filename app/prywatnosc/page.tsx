import type { Metadata } from "next";

export const metadata: Metadata = { title: "Polityka prywatności" };

const UPDATED = "18.12.2026";

// Minimal privacy notice for the demo (CLAUDE.md rule 4: no personal data of drivers).
export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 py-6 leading-relaxed sm:py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Polityka prywatności</h1>
      <p className="text-sm text-zinc-500">Ostatnia zmiana: {UPDATED}</p>

      <Section title="Czym jest ta strona">
        FleetPlace to wersja demonstracyjna porównywarki ofert partnerów flotowych. Nie jest usługą komercyjną.
        Kod strony jest publiczny w serwisie GitHub.
      </Section>

      <Section title="Jakich danych nie zbieramy">
        Nie pytamy o imię, nazwisko, telefon, e-mail ani inne dane, które pozwalają Cię zidentyfikować. Odpowiedzi z
        wywiadu (miasto, godziny, cel, rodzaj auta, priorytety) zostają w Twojej przeglądarce i znikają po zamknięciu
        strony. Nie używamy plików cookie ani pamięci przeglądarki.
      </Section>

      <Section title="Anonimowe statystyki">
        Żeby sprawdzić, czy strona jest zrozumiała, zapisujemy anonimowe zdarzenia: który ekran został otwarty, numer
        pytania, wybrane miasto, język i kliknięcie „Przejdź do partnera” (identyfikator oferty). Każda wizyta dostaje
        losowy numer, który istnieje tylko do zamknięcia strony. Nie zapisujemy adresu IP ani informacji o urządzeniu.
        Nie da się na tej podstawie ustalić, kim jesteś.
      </Section>

      <Section title="Hosting">
        Strona działa na infrastrukturze Vercel. Jak każdy serwer, Vercel technicznie przetwarza adres IP i podstawowe
        informacje o zapytaniu, żeby dostarczyć stronę i chronić ją przed nadużyciami. Zasady opisuje polityka
        prywatności Vercel:{" "}
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline">
          vercel.com/legal/privacy-policy
        </a>
        . Statystyki anonimowe są przechowywane w bazie Supabase.
      </Section>

      <Section title="Linki do partnerów">
        Przycisk „Przejdź do partnera” otwiera stronę partnera flotowego. Od tej chwili obowiązują zasady prywatności
        tego partnera.
      </Section>

      <Section title="Kontakt">
        Pytania i uwagi możesz zgłosić publicznie w repozytorium projektu:{" "}
        <a href="https://github.com/mjwojtas/fleetplace/issues" target="_blank" rel="noopener noreferrer" className="underline">
          github.com/mjwojtas/fleetplace/issues
        </a>
        . Nie podawaj tam danych osobowych.
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-1">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-zinc-700 dark:text-zinc-300">{children}</p>
    </section>
  );
}
