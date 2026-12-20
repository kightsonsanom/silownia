/*
 * plan.html: tabele generowane z tego samego Gym.PLAN co ściąga.
 *   #warmup-table — tabela rozgrzewki (opcjonalnie)
 *   #tables       — tabele treningów
 */
(function () {
  var P = Gym.PLAN, el = Gym.util.el;
  var marker = P.tagMarker || '[P]';

  function table(headers, rows) {
    return el('table', null, [
      el('tr', null, headers.map(function (h) { return el('th', { text: h }); }))
    ].concat(rows));
  }

  var wHost = document.getElementById('warmup-table');
  if (wHost) {
    wHost.appendChild(table(['#', 'Co', 'Ile'], P.warmup.items.map(function (it, i) {
      return el('tr', null, [
        el('td', { text: String(it.num || i + 1) }),
        el('td', null, [el('b', { text: it.name }), it.meta ? el('br') : null, it.meta || null]),
        el('td', { class: 'n', text: it.sets })
      ]);
    })));
  }

  var host = document.getElementById('tables');
  if (!host) return;
  var hasTempo = P.days.some(function (d) { return d.exercises.some(function (ex) { return ex.tempo; }); });

  P.days.forEach(function (day) {
    host.appendChild(el('h3', { text: day.label + (day.note ? ' — ' + day.note : '') }));
    var headers = ['#', 'Ćwiczenie', 'S×P'].concat(hasTempo ? ['Tempo'] : []).concat(['Przerwa']);
    host.appendChild(table(headers, day.exercises.map(function (ex, i) {
      var prev = day.exercises[i - 1];
      var ss = ex.superset || (prev && prev.superset);
      return el('tr', null, [
        el('td', { text: String(i + 1) }),
        el('td', null, [
          ex.video && /^https:\/\//.test(ex.video)
            ? el('a', { class: 'vlink', href: ex.video, target: '_blank', rel: 'noopener noreferrer', text: ex.name + ' ▶' })
            : ex.name,
          ex.tag ? el('span', { class: 'pp', text: ' ' + marker }) : null,
          ss ? el('span', { class: 'ss', text: ' ⇄' }) : null
        ]),
        el('td', { class: 'n', text: ex.sets + (ex.per ? ' ' + ex.per : '') }),
        hasTempo ? el('td', { class: ex.tempo ? 'n' : null, text: ex.tempo || '—' }) : null,
        el('td', { text: ex.rest || '—' })
      ]);
    })));
  });

  if (P.finisher) host.appendChild(el('p', { text: P.finisher }));
})();
