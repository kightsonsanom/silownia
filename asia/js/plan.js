/*
 * PLAN — jedyne źródło prawdy o treningach.
 * Zmieniasz ćwiczenie? Edytuj tylko ten plik — zakładki, logowanie
 * ciężarów i tabele w plan.html generują się z tych danych.
 *
 * Pola ćwiczenia:
 *   id        — unikalny, stały klucz (po nim zapisują się ciężary; nie zmieniaj po starcie)
 *   name      — nazwa
 *   meta      — wskazówki techniczne (krótko)
 *   sets      — serie×powtórzenia, np. '3×8–12'
 *   per       — dopisek po seriach, np. '/nogę'
 *   rest      — przerwa
 *   tag       — etykieta priorytetu (zielony pasek), np. 'pod rower'
 *   variants  — warianty z osobnym ciężarem, np. ['Hantle','Sztanga']
 *   log       — false = bez pola na ciężar (ćwiczenia z masą ciała)
 *   step      — krok przycisków −/+ (domyślnie weightStep)
 *   superset  — true = opcjonalna superseria z NASTĘPNYM ćwiczeniem
 *   video     — link(i) do instrukcji wideo (tylko https):
 *                 'https://…'  albo  [{ url, label, variant }, …]
 *                 variant = indeks z variants → link widoczny tylko przy tym wariancie
 *   (dostępne też: tempo, link, num — opis w tomek/js/plan.js)
 */
window.Gym = window.Gym || {};

Gym.PLAN = {
  storageKey: 'gymlog_asia_v1',   // unikalny per osoba — wszystkie strony na github.io dzielą localStorage
  title: 'Plan treningowy — FBW',
  intro: [   // każda pozycja = nowa linia
    'Dwa treningi na zmianę: A → B → A → B… 2× w tygodniu, z co najmniej 2 dniami przerwy (np. wt + pt). Około godziny razem z rozgrzewką.',
    'Serie wprowadzające: przed pierwszym ćwiczeniem treningu 1–2 lekkie serie (ok. połowa ciężaru roboczego, 6–8 powtórzeń).'
  ],
  weightStep: 1,
  tagMarker: '[N]',
  supersetRest: '~60 s',

  warmup: {
    id: 'warm',
    label: 'Rozgrzewka',
    note: '~12 min przed każdym treningiem. Tygodnie 1–3: nauka techniki, lekki ciężar — zostaw ~3 powtórzenia w zapasie.',
    items: [
      { name: 'Rower stacjonarny, lekko', meta: 'tempo, przy którym da się swobodnie rozmawiać', sets: '5 min' },
      { name: 'Mobilność', meta: 'krążenia bioder · wymachy nóg przód/bok · kot–krowa · krążenia ramion', sets: '~2 min' },
      { name: 'Aktywacja', meta: 'mostek pośladkowy 1×12 · bird dog 1×6/str. · band pull-apart 1×15', sets: '~3 min' },
      { name: 'Clamshell z gumą', meta: 'guma nad kolanami · stopy razem · otwieraj kolano bez obracania miednicy w tył',
        video: 'https://www.youtube.com/watch?v=G_uGsV3B7Gs', sets: '1–2×12–15', per: '/str.' }
    ]
  },

  days: [
    {
      id: 'a',
      label: 'Trening A',
      note: 'Przód uda i pośladki + plecy i klatka.',
      exercises: [
        { id: 'a1', name: 'Przysiad goblet', tag: 'pod rower', variants: ['Goblet', 'Sztanga'],
          video: [{ url: 'https://www.youtube.com/watch?v=W1Kb-ri2780', variant: 0 }],
          meta: 'hantla przy klatce · stopy na szerokość bioder lub szerzej · kolana nad palcami · w dół ~2–3 s',
          sets: '3×8–12', rest: '90 s–2 min' },
        { id: 'a2', name: 'Mostek / hip thrust', tag: 'pod rower',
          meta: 'broda lekko do klatki, żebra w dół · 1 s pauzy u góry, ściśnij pośladki',
          sets: '3×10–12', rest: '90 s' },
        { id: 'a3', name: 'Ściąganie drążka wyciągu',
          meta: 'chwyt trochę szerzej niż barki · najpierw łopatki w dół, potem łokcie do żeber',
          sets: '3×10–12', rest: '90 s' },
        { id: 'a5', name: 'Wyciskanie hantli, ławka płaska',
          video: 'https://www.youtube.com/watch?v=OPQieu1Z6GM',
          meta: 'łopatki ściągnięte · opuszczaj do linii klatki · za ciężko? pompki o ławkę · ciężar = jedna hantla',
          sets: '3×8–12', rest: '90 s' },
        { id: 'a6', name: 'Uginanie nóg na maszynie (leg curl)', tag: 'pod rower', superset: true,
          video: 'https://www.youtube.com/watch?v=qkHQ8P4OnUE',
          meta: 'tył uda · powoli w dół',
          sets: '2×12–15', rest: '60 s' },
        { id: 'a7', name: 'Dead bug', log: false,
          meta: 'lędźwie dociśnięte do podłogi · wydech przy wyproście',
          sets: '2×6–8', per: '/str.', rest: '60 s' }
      ]
    },
    {
      id: 'b',
      label: 'Trening B',
      note: 'Tył uda, pośladki, nogi jednonóż + plecy i barki.',
      exercises: [
        { id: 'b1', name: 'Martwy ciąg rumuński (RDL)', tag: 'pod rower', variants: ['Hantle', 'Sztanga'],
          video: 'https://www.youtube.com/watch?v=fwvZM7bwf70',
          meta: 'plecy proste, biodra w tył, kolana lekko ugięte · ciężar blisko nóg · w dół do napięcia tyłu uda',
          sets: '3×8–12', rest: '2 min' },
        { id: 'b4', name: 'Przysiad wykroczny / bułgarski', tag: 'pod rower', variants: ['Wykroczny', 'Bułgarski'],
          video: [
            { url: 'https://www.youtube.com/watch?v=yTt2J3-EZXo', variant: 0 },
            { url: 'https://www.youtube.com/watch?v=_2n3_gIJ0H0', variant: 1 }
          ],
          meta: 'start: tylna stopa na ziemi; bułgarski, gdy technika pewna · ciężar = jedna hantla',
          sets: '2–3×8–10', per: '/nogę', rest: '90 s' },
        { id: 'b3', name: 'Wiosłowanie wyciągiem siedząc',
          meta: 'klatka wysoko · ściągnij łopatki, łokcie wzdłuż tułowia',
          sets: '3×10–12', rest: '90 s' },
        { id: 'b2', name: 'Wypychanie na suwnicy (leg press)', tag: 'pod rower',
          meta: 'stopy na szerokość bioder · nie blokuj kolan na górze · lędźwie przy oparciu',
          sets: '3×10–15', rest: '90 s' },
        { id: 'b5', name: 'Wyciskanie hantli nad głowę, siedząc',
          video: 'https://www.youtube.com/watch?v=euL-EK3yH7s',
          meta: 'żebra w dół, nie wyginaj pleców · ciężar = jedna hantla',
          sets: '2–3×8–12', rest: '90 s' },
        { id: 'b6', name: 'Wspięcia na palce stojąc (łydki)', tag: 'pod rower', superset: true,
          video: 'https://www.youtube.com/watch?v=2NsM7mM2z0g',
          meta: 'pełny zakres, 1 s pauzy na dole · można trzymać hantlę',
          sets: '2×12–15', rest: '60 s' },
        { id: 'b7', name: 'Plank boczny', log: false,
          meta: 'łokieć pod barkiem, ciało w jednej linii',
          sets: '2×20–30 s', per: '/str.', rest: '45–60 s' }
      ]
    }
  ],

  finisher: 'Na koniec, jeśli jest czas: 5–10 min spokojnie na rowerze stacjonarnym + krótkie rozciąganie (przód uda, zginacze bioder, łydki, klatka).'
};
