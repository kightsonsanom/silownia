/* Statyczny widok: zakładki i panele generowane z PLAN (bez logiki zapisu). */
window.Gym = window.Gym || {};

Gym.render = (function () {
  var el = Gym.util.el;

  function metaLine(ex) {
    if (!ex.tempo && !ex.meta) return null;
    return el('div', { class: 'meta' }, [
      ex.tempo ? el('span', { class: 'tmp', text: 'tempo ' + ex.tempo }) : null,
      ex.tempo && ex.meta ? ' · ' : null,
      ex.meta || null
    ]);
  }

  // Linki do instrukcji wideo (ex.video — patrz Gym.util.videos).
  // Linki przypisane do wariantu pokazuje/ukrywa widgets.weightLogger po wyborze wariantu.
  function videoLinks(ex) {
    var list = Gym.util.videos(ex);
    if (!list.length) return null;
    return el('div', { class: 'vlinks' }, list.map(function (v) {
      return el('a', {
        class: 'vlink', href: v.url, target: '_blank', rel: 'noopener noreferrer',
        'data-variant': v.variant != null ? String(v.variant) : null
      }, ['▶ ' + (v.label || 'Jak wykonać')]);
    }));
  }

  function exerciseRow(ex, idx) {
    var cls = 'row' + (ex.tag ? ' prio' : '');
    return el('div', { class: cls, 'data-ex': ex.id || null }, [
      el('div', { class: 'rtop' }, [
        el('div', { class: 'idx', text: String(ex.num || idx + 1) }),
        el('div', { class: 'mid' }, [
          el('div', { class: 'name' }, [
            ex.name,
            ex.tag ? el('span', { class: 'pill-tag', text: ex.tag }) : null
          ]),
          metaLine(ex),
          videoLinks(ex)
        ]),
        el('div', { class: 'right' }, [
          el('div', { class: 'reps' }, [
            ex.sets,
            ex.per ? el('span', { class: 'sub', text: ' ' + ex.per }) : null
          ]),
          ex.rest ? el('div', { class: 'rest', text: ex.rest }) : null
        ])
      ])
    ]);
  }

  function supersetConnector(rest) {
    return el('div', { class: 'ssconnect' }, [
      el('div', { class: 'sscard' }, [
        el('div', { class: 'sshdr', text: '⇄ Superseria (opcjonalnie)' }),
        el('div', { class: 'sssub' }, [
          'między ćwiczeniami: ', el('b', { text: 'bez przerwy' }),
          ' · po parze: ', el('b', { text: rest || '~60 s' })
        ])
      ])
    ]);
  }

  function panel(id, children) {
    return el('section', { class: 'panel', 'data-panel': id, role: 'tabpanel' }, children);
  }

  function warmupPanel(w) {
    return panel(w.id, [w.note ? el('div', { class: 'note', text: w.note }) : null].concat(w.items.map(exerciseRow)));
  }

  // opts: { finisher, supersetRest }
  function dayPanel(day, opts) {
    opts = opts || {};
    var nodes = [];
    if (day.note) nodes.push(el('div', { class: 'note', text: day.note }));
    day.exercises.forEach(function (ex, i) {
      var row = exerciseRow(ex, i);
      var prev = day.exercises[i - 1];
      if (ex.superset && day.exercises[i + 1]) row.classList.add('sspair-top');
      if (prev && prev.superset) {
        row.classList.add('sspair-bot');
        nodes.push(supersetConnector(opts.supersetRest));
      }
      nodes.push(row);
    });
    if (opts.finisher) nodes.push(el('div', { class: 'note finisher', text: opts.finisher }));
    return panel(day.id, nodes);
  }

  function tab(id, label) {
    return el('button', { class: 'tab', type: 'button', role: 'tab', 'aria-selected': 'false', 'data-p': id }, [label]);
  }

  return { warmupPanel: warmupPanel, dayPanel: dayPanel, tab: tab };
})();
