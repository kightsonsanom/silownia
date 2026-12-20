/*
 * Jednorazowa migracja danych starej ściągi (klucz 'gymlog_v1') do nowego formatu.
 * Uruchamia się tylko, gdy pod nowym kluczem nic jeszcze nie ma. Stare dane zostają nietknięte.
 *
 * Stary format              → nowy
 *   ex:N (wariant N)        → w:ex:N
 *   ex   (bez wariantów)    → w:ex:0
 *   hip / rdl / trap (link) → w:hip:0 / w:rdl:0 / w:trap:0
 *   ex:sel                  → sel:ex
 *   done:<dzień>, last      → bez zmian
 */
window.Gym = window.Gym || {};

Gym.migrateLegacy = function (old) {
  var src = {};
  Object.keys(old).forEach(function (k) { src[k] = old[k]; });

  // bardzo stare wersje: wspólny ciężar trzymany per-dzień — weź najświeższy wpis
  function fold(target, sources) {
    if (src[target] != null) return;
    var best = null;
    sources.forEach(function (k) {
      var r = src[k];
      if (r && r.w != null && (!best || (r.ts || 0) > (best.ts || 0))) best = r;
    });
    if (best) src[target] = { w: best.w, ts: best.ts || Date.now() };
  }
  fold('hip', ['da1', 'db2']);
  fold('rdl', ['da3', 'db3:0', 'db3']);

  var out = {}, m;
  Object.keys(src).forEach(function (k) {
    var v = src[k];
    if (k === 'last' || k.indexOf('done:') === 0) out[k] = v;
    else if ((m = k.match(/^(\w+):sel$/))) out['sel:' + m[1]] = v;
    else if ((m = k.match(/^(\w+):(\d+)$/))) { if (v && v.w != null) out['w:' + m[1] + ':' + m[2]] = v; }
    else if (v && typeof v === 'object' && v.w != null) out['w:' + k + ':0'] = v;
  });
  return out;
};
