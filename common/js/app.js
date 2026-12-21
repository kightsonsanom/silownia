/* Spina wszystko: render, zakładki, liczniki, eksport, reset. Konfiguracja w Gym.PLAN. */
(function () {
  var P = Gym.PLAN, U = Gym.util, R = Gym.render, W = Gym.widgets;
  var store = Gym.createStore(P.storageKey, { legacyKey: P.legacyKey, migrate: Gym.migrateLegacy });
  var days = P.days;
  var dayIds = days.map(function (d) { return d.id; });
  var dayLabel = {};
  days.forEach(function (d) { dayLabel[d.id] = d.label; });

  var tabsEl = document.getElementById('tabs');
  var panelsEl = document.getElementById('panels');
  var lastEl = document.getElementById('lastbar');

  // ---- nagłówek ----
  document.title = P.title;
  document.getElementById('title').textContent = P.title;
  var introEl = document.getElementById('intro');
  [].concat(P.intro || []).forEach(function (line, i) {   // intro: tekst albo lista linii
    if (i) introEl.appendChild(U.el('br'));
    introEl.appendChild(document.createTextNode(line));
  });

  // ---- zakładki i panele ----
  tabsEl.appendChild(R.tab(P.warmup.id, P.warmup.label));
  panelsEl.appendChild(R.warmupPanel(P.warmup));

  days.forEach(function (day) {
    var t = R.tab(day.id, day.label);
    t.appendChild(U.el('span', { class: 'tabcount', 'data-day': day.id }));
    tabsEl.appendChild(t);

    var p = R.dayPanel(day, { finisher: P.finisher, supersetRest: P.supersetRest });
    p.insertBefore(W.doneBar(day.id, store, refreshProgress), p.firstChild);
    day.exercises.forEach(function (ex) {
      if (ex.log === false) return;
      var row = p.querySelector('.row[data-ex="' + ex.id + '"]');
      W.weightLogger(row, ex, store, ex.step || P.weightStep);
    });
    panelsEl.appendChild(p);
  });

  function show(id) {
    store.setTab(id);
    tabsEl.querySelectorAll('.tab').forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-p') === id));
    });
    panelsEl.querySelectorAll('.panel').forEach(function (p) {
      p.classList.toggle('on', p.getAttribute('data-panel') === id);
    });
    window.scrollTo({ top: 0 });
  }

  tabsEl.addEventListener('click', function (e) {
    var t = e.target.closest('.tab');
    if (t) show(t.getAttribute('data-p'));
  });

  // ---- liczniki + „następny trening" ----
  function nextDay() {
    var last = store.last();
    if (!last || dayIds.indexOf(last.day) < 0) return null;
    return dayIds[(dayIds.indexOf(last.day) + 1) % dayIds.length];
  }

  function refreshProgress() {
    dayIds.forEach(function (id) {
      var n = store.done(id);
      document.querySelectorAll('[data-day="' + id + '"]').forEach(function (node) {
        node.textContent = String(n);
        if (node.classList.contains('tabcount')) node.hidden = n === 0;
      });
    });

    var last = store.last(), nx = nextDay();
    tabsEl.querySelectorAll('.tab').forEach(function (t) {
      t.classList.toggle('nexttab', t.getAttribute('data-p') === nx);
    });
    if (last && nx) {
      lastEl.textContent = '';
      lastEl.append('Ostatnio zaliczone: ', U.el('b', { text: dayLabel[last.day] }),
        ' (' + U.relDate(last.ts) + ') · następny: ', U.el('span', { class: 'nx', text: dayLabel[nx] }));
      lastEl.hidden = false;
    } else {
      lastEl.hidden = true;
    }
  }
  refreshProgress();
  // otwórz zakładkę z poprzedniej wizyty (jeśli nadal istnieje w planie)
  var saved = store.tab();
  var validTabs = [P.warmup.id].concat(dayIds);
  show(validTabs.indexOf(saved) >= 0 ? saved : P.warmup.id);

  // ---- zapis niemożliwy (np. plik otwarty lokalnie albo tryb prywatny) ----
  if (!store.canSave()) {
    var n = document.getElementById('savenote');
    n.textContent = 'Uwaga: ta przeglądarka nie zapisuje danych. Otwórz stronę z adresu GitHub Pages (nie w trybie prywatnym).';
    n.classList.add('warn');
  }

  // ---- eksport ----
  document.getElementById('export').addEventListener('click', function () {
    var lines = ['Postępy — ciężary'];
    days.forEach(function (day) {
      lines.push('', day.label.toUpperCase() + ' (ukończone: ' + store.done(day.id) + '×)');
      day.exercises.forEach(function (ex) {
        if (ex.log === false) return;
        var key = ex.link || ex.id;
        var labels = ex.variants && !ex.link ? ex.variants : [null];
        labels.forEach(function (label, i) {
          var w = store.weight(key, i);
          if (w != null) lines.push('  ' + ex.name + (label ? ' [' + label + ']' : '') + ': ' + U.fmt(w) + ' kg');
        });
      });
    });
    var text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { alert('Skopiowano do schowka.'); },
        function () { prompt('Skopiuj ręcznie:', text); });
    } else {
      prompt('Skopiuj ręcznie:', text);
    }
  });

  // ---- reset ----
  document.getElementById('reset').addEventListener('click', function () {
    if (confirm('Wyczyścić wszystkie ciężary i liczniki?')) {
      store.clear();
      location.reload();
    }
  });
})();
