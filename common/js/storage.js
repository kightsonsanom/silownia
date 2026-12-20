/*
 * Zapis w localStorage. Wszystkie klucze danych w jednym miejscu:
 *   w:<klucz>:<wariant> → { w: liczba, ts: czas }   ciężar (klucz = ex.link || ex.id)
 *   sel:<exId>          → indeks wybranego wariantu
 *   done:<dayId>        → licznik ukończonych treningów
 *   last                → { day, ts } ostatnio zaliczony trening
 *   tab                 → ostatnio otwarta zakładka (przywracana po ponownym otwarciu)
 *
 * opts.legacyKey + opts.migrate: jeśli pod storageKey nic nie ma, a pod legacyKey są
 * stare dane — migrate(stareDane) zwraca dane w nowym formacie. Stary klucz zostaje
 * nietknięty (bezpieczny powrót do starej wersji).
 */
window.Gym = window.Gym || {};

Gym.createStore = function (storageKey, opts) {
  opts = opts || {};
  var data = {};
  var ok = true;
  try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); } catch (e) { ok = false; }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch (e) { ok = false; }
  }

  if (ok) {
    var cur = read(storageKey);
    if (cur && typeof cur === 'object') {
      data = cur;
    } else if (opts.legacyKey && typeof opts.migrate === 'function') {
      var old = read(opts.legacyKey);
      if (old && typeof old === 'object') {
        try { data = opts.migrate(old) || {}; save(); } catch (e) { data = {}; }
      }
    }
  }

  return {
    canSave: function () { return ok; },

    weight: function (key, v) {
      var r = data['w:' + key + ':' + v];
      return r && r.w != null ? r.w : null;
    },
    setWeight: function (key, v, w) {
      var k = 'w:' + key + ':' + v;
      if (w == null || isNaN(w)) delete data[k];
      else data[k] = { w: w, ts: Date.now() };
      save();
    },

    variant: function (exId) { return data['sel:' + exId] || 0; },
    setVariant: function (exId, i) { data['sel:' + exId] = i; save(); },

    done: function (dayId) { return data['done:' + dayId] || 0; },
    addDone: function (dayId) {
      data['done:' + dayId] = (data['done:' + dayId] || 0) + 1;
      data.last = { day: dayId, ts: Date.now() };
      save();
    },
    removeDone: function (dayId) {
      data['done:' + dayId] = Math.max(0, (data['done:' + dayId] || 0) - 1);
      save();
    },

    last: function () { return data.last || null; },

    tab: function () { return data.tab || null; },
    setTab: function (id) { data.tab = id; save(); },

    clear: function () { data = {}; save(); }
  };
};
