/* Interaktywne elementy: licznik ukończonych treningów i logowanie ciężaru. */
window.Gym = window.Gym || {};

Gym.widgets = (function () {
  var U = Gym.util, el = U.el;

  // Pasek „Ukończone N× [−] [+1 Zaliczam]" na górze panelu treningu.
  function doneBar(dayId, store, onChange) {
    var num = el('span', { class: 'dnum', 'data-day': dayId, text: String(store.done(dayId)) });
    return el('div', { class: 'donebar' }, [
      el('span', { class: 'dlbl', text: 'Ukończone' }),
      num,
      el('span', { class: 'dx', text: '×' }),
      el('div', { class: 'dbtns' }, [
        el('button', { class: 'dminus', type: 'button', 'aria-label': 'Cofnij', text: '−',
          onclick: function () { store.removeDone(dayId); onChange(); } }),
        el('button', { class: 'dplus', type: 'button', text: '+1 Zaliczam',
          onclick: function () { store.addDone(dayId); onChange(); } })
      ])
    ]);
  }

  // Pole ciężaru (+ ewentualne chipy wariantów) doklejane do wiersza ćwiczenia.
  // ex.link: ćwiczenia z tym samym linkiem (w różnych dniach) dzielą jeden ciężar.
  function weightLogger(row, ex, store, step) {
    var key = ex.link || ex.id;
    var hasChips = !!(ex.variants && !ex.link);
    var sel = hasChips ? Math.min(store.variant(ex.id), ex.variants.length - 1) : 0;

    var inp = el('input', {
      class: 'winput', type: 'text', inputmode: 'decimal', enterkeyhint: 'done',
      placeholder: '—', 'aria-label': 'Ciężar: ' + ex.name
    });
    function wkey() { return key + ':' + sel; }
    function load() {
      inp.value = U.fmt(store.weight(key, sel));
      inp.setAttribute('data-wkey', wkey());
      // linki wideo: pokaż wspólne + przypisane do wybranego wariantu
      var box = row.querySelector('.vlinks');
      if (box) {
        var any = false;
        box.querySelectorAll('.vlink').forEach(function (a) {
          var v = a.getAttribute('data-variant');
          var on = v == null || Number(v) === sel;
          a.hidden = !on;
          any = any || on;
        });
        box.hidden = !any;
      }
    }
    function commit() {
      var raw = inp.value.trim();
      var v = U.parse(raw);
      if (raw === '' || isNaN(v)) { store.setWeight(key, sel, null); inp.value = ''; }
      else { v = Math.max(0, v); store.setWeight(key, sel, v); inp.value = U.fmt(v); }
      // zsynchronizuj inne pola z tym samym kluczem (ćwiczenia powiązane linkiem)
      document.querySelectorAll('.winput[data-wkey="' + wkey() + '"]').forEach(function (o) {
        if (o !== inp) o.value = inp.value;
      });
    }
    function bump(d) {
      var v = U.parse(inp.value);
      if (isNaN(v)) v = 0;
      inp.value = U.fmt(Math.max(0, Math.round((v + d) * 100) / 100));
      commit();
    }
    inp.addEventListener('change', commit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });

    if (hasChips) {
      var chips = ex.variants.map(function (label, i) {
        return el('button', {
          class: 'vchip' + (i === sel ? ' sel' : ''), type: 'button', text: label,
          onclick: function () {
            sel = i;
            store.setVariant(ex.id, i);
            chips.forEach(function (c, ci) { c.classList.toggle('sel', ci === sel); });
            load();
          }
        });
      });
      row.appendChild(el('div', { class: 'variants' }, chips));
    }

    row.appendChild(el('div', { class: 'logbar' + (hasChips ? ' tight' : '') }, [
      el('span', { class: 'lbl', text: 'Ciężar' }),
      el('button', { class: 'step', type: 'button', 'aria-label': '−' + step + ' kg', text: '−', onclick: function () { bump(-step); } }),
      inp,
      el('button', { class: 'step', type: 'button', 'aria-label': '+' + step + ' kg', text: '+', onclick: function () { bump(step); } }),
      el('span', { class: 'unit', text: 'kg' })
    ]));
    load();
  }

  return { doneBar: doneBar, weightLogger: weightLogger };
})();
