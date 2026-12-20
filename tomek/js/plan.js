/*
 * PLAN — jedyne źródło prawdy o treningach (Tomek).
 * Zakładki, logowanie ciężarów i tabele w plan.html generują się z tych danych.
 *
 * Pola ćwiczenia:
 *   id        — unikalny, stały klucz (po nim zapisują się ciężary; nie zmieniaj)
 *   name, meta, sets, per, rest
 *   tempo     — np. '3010' (wyświetla „tempo 3010" przed meta + kolumna w tabeli)
 *   tag       — etykieta priorytetu (zielony pasek)
 *   variants  — warianty z osobnym ciężarem
 *   link      — wspólny ciężar dla tego samego ćwiczenia w różnych dniach
 *   log       — false = bez pola na ciężar
 *   step      — krok −/+ (domyślnie weightStep)
 *   superset  — true = opcjonalna superseria z NASTĘPNYM ćwiczeniem
 *   num       — własny numer wiersza (rozgrzewka)
 *   video     — link (https) do instrukcji wideo, np. YouTube
 */
window.Gym = window.Gym || {};

Gym.PLAN = {
  storageKey: 'gymlog_tomek_v2',
  legacyKey: 'gymlog_v1',            // dane starej ściągi (index.html w katalogu głównym) — migracja w migrate.js
  title: 'Ściąga — Góra/Dół',
  intro: 'Rotacja: Góra A → Dół A → Góra B → Dół B. Rób sesje po kolei w dni treningowe. Nigdy dwie Góra ani dwie Dół pod rząd.',
  weightStep: 2.5,
  tagMarker: '[P]',
  supersetRest: '~60–90 s',

  warmup: {
    id: 'warm',
    label: 'Rozgrzewka',
    note: '~10–12 min, przed każdym treningiem. RIR 1–3 (zostaw 1–3 powtórzenia w zapasie). Tyg. 1–3: technika, RIR 2–3.',
    items: [
      { num: 1, name: 'Cardio, lekko', meta: 'rower / bieżnia z nachyleniem', sets: '5 min' },
      { num: 2, name: 'Rolowanie (SMR)', meta: 'Góra: klatka, plecy, T-spine · Dół: uda, TFL, przywodziciele', sets: '~3 min', rest: '30–45 s/miejsce' },
      { num: 3, name: 'Aktywacja — dni Góra', meta: 'band pull-apart 2×15 · no money 2×15 · YTI raise 2×10', sets: '~5 min' },
      { num: 3, name: 'Aktywacja — dni Dół', meta: 'mostek pośladkowy 2×15 · clamshells 2×12 · dead bug 2×8', sets: '~5 min' },
      { num: 4, name: 'Serie wprowadzające', meta: 'na 1. ćwiczeniu, rosnący ciężar', sets: '2–3' }
    ]
  },

  days: [
    {
      id: 'ga', label: 'Góra A',
      exercises: [
        { id: 'ga1', name: 'Wiosłowanie sztangą / hantlą jednorącz', tag: 'postawa', tempo: '3010', variants: ['Sztanga', 'Hantla'],
          meta: 'barki w dół, ciągnij do bioder', sets: '3×8–10', rest: '2 min' },
        { id: 'ga2', name: 'Podciąganie / ściąganie drążka', variants: ['Podciąganie', 'Ściąganie'],
          meta: 'łopatki najpierw w dół', sets: '3×8–10', rest: '2 min' },
        { id: 'ga3', name: 'Wyciskanie hantli, ławka płaska', tempo: '3010',
          meta: 'łopatki ściągnięte', sets: '3×8–10', rest: '2 min' },
        { id: 'ga4', name: 'Face pull (wyciąg)', tag: 'postawa',
          meta: 'tylne aktony + rotatory', sets: '3×15', rest: '60–90 s' },
        { id: 'ga5', name: 'Wyciskanie hantli nad głowę, siedząc',
          meta: 'żebra w dół, nie wyginaj lędźwi', sets: '3×8–10', rest: '90 s' },
        { id: 'ga6', name: 'Uginanie ramion (biceps)', variants: ['Hantle', 'Sztanga'], superset: true,
          sets: '2–3×10–12', rest: '60–90 s' },
        { id: 'ga7', name: 'Rotacja zewn. z gumą', tag: 'postawa',
          meta: 'rotatory barku', sets: '2×12–15', rest: '45 s' },
        { id: 'ga8', name: 'Trap 3 raise', tag: 'postawa', link: 'trap',
          meta: 'dolny czworoboczny — ściąga łopatki w dół', sets: '3×10–12', rest: '60–90 s' }
      ]
    },
    {
      id: 'da', label: 'Dół A',
      exercises: [
        { id: 'da1', name: 'Hip Thrust', tag: 'postawa', tempo: '30X1', link: 'hip',
          meta: 'broda do klatki, żebra w dół, czuj pośladki', sets: '3×8–10', rest: '2 min' },
        { id: 'da2', name: 'Przysiad goblet / ze sztangą', tempo: '3010', variants: ['Goblet', 'Sztanga'],
          meta: 'klatka wysoko, kolana na zewnątrz', sets: '3×8–10', rest: '2–3 min' },
        { id: 'da3', name: 'Martwy ciąg rumuński (RDL)', tag: 'postawa', tempo: '3010', link: 'rdl',
          meta: 'plecy proste, biodra w tył', sets: '3×8–10', rest: '2 min' },
        { id: 'da4', name: 'Wykrok w tył',
          meta: 'tułów lekko w przód, obciąż pośladek', sets: '2–3×8–10', per: '/nogę', rest: '90 s' },
        { id: 'da5', name: 'Uginanie nóg (leg curl)',
          meta: 'dwugłowe uda', sets: '2–3×12', rest: '60–90 s' },
        { id: 'da6', name: 'Dead bug', tag: 'postawa',
          meta: 'wydech, lędźwie wgniataj w podłogę', sets: '3×8–10', per: '/str.', rest: '45–60 s' },
        { id: 'da7', name: 'Plank boczny',
          meta: 'łokieć pod barkiem, pośladki napięte', sets: '2–3×20–40 s', per: '/str.', rest: '45 s' }
      ]
    },
    {
      id: 'gb', label: 'Góra B',
      exercises: [
        { id: 'gb1', name: 'Wiosłowanie wyciąg siedząc', tag: 'postawa', tempo: '3010',
          meta: 'barki w dół, ściągaj łopatki', sets: '3×10–12', rest: '2 min' },
        { id: 'gb2', name: 'Podciąganie / ściąganie szeroko', variants: ['Podciąganie', 'Ściąganie'],
          meta: 'szeroki chwyt', sets: '3×8–10', rest: '2 min' },
        { id: 'gb3', name: 'Wyciskanie hantli, skos w górę', tempo: '3010',
          meta: 'górna klatka', sets: '3×8–10', rest: '2 min' },
        { id: 'gb4', name: 'Rear delt fly (odwodzenie w opadzie)', tag: 'postawa',
          meta: 'tylne aktony barków', sets: '3×12–15', rest: '60–90 s' },
        { id: 'gb5', name: 'Unoszenie hantli bokiem',
          meta: 'boczne aktony', sets: '3×12–15', rest: '60–90 s' },
        { id: 'gb6', name: 'Triceps: wyciąg / francuskie', variants: ['Wyciąg', 'Francuskie'], superset: true,
          sets: '2–3×10–12', rest: '60–90 s' },
        { id: 'gb7', name: 'Band pull-apart + rotacja zewn.', tag: 'postawa',
          sets: '2×15–20', rest: '45 s' },
        { id: 'gb8', name: 'Trap 3 raise', tag: 'postawa', link: 'trap',
          meta: 'dolny czworoboczny — ściąga łopatki w dół', sets: '3×10–12', rest: '60–90 s' }
      ]
    },
    {
      id: 'db', label: 'Dół B',
      exercises: [
        { id: 'db1', name: 'Przysiad ze sztangą / bułgarski', tempo: '3010', variants: ['Sztanga', 'Bułgarski'],
          sets: '3×8–10', rest: '2–3 min' },
        { id: 'db2', name: 'Hip Thrust', tag: 'postawa', tempo: '30X1', link: 'hip',
          meta: 'broda do klatki, żebra w dół, czuj pośladki', sets: '3×8–10', rest: '2 min' },
        { id: 'db3', name: 'Martwy ciąg rumuński (RDL)', tag: 'postawa', tempo: '3010', link: 'rdl',
          meta: 'plecy proste, biodra w tył', sets: '3×8–10', rest: '2 min' },
        { id: 'db4', name: 'Leg press / step-up', variants: ['Leg press', 'Step-up'], superset: true,
          sets: '2–3×12', rest: '90 s' },
        { id: 'db5', name: 'Łydki (opcjonalnie)',
          sets: '3×12–15', rest: '60 s' },
        { id: 'db6', name: 'Pallof press (anti-rotacja)', tag: 'postawa',
          meta: 'stabilizacja tułowia', sets: '3×10', per: '/str.', rest: '45–60 s' },
        { id: 'db7', name: 'Bird dog', tag: 'postawa',
          meta: '„szklanka wody na krzyżu — nie rozlej”', sets: '2–3×8', per: '/str.', rest: '45 s' },
        { id: 'db8', name: 'Spięcia na maszynie (brzuch)',
          meta: 'zwijaj tułów, nie ciągnij karkiem; kontrola w dół', sets: '3×12–15', rest: '60–90 s' }
      ]
    }
  ]
};
