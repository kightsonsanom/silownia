/* Drobne pomocniki: budowanie DOM bez innerHTML, formatowanie liczb i dat. */
window.Gym = window.Gym || {};

Gym.util = (function () {
  // el('div', {class:'x', text:'...', onclick:fn, 'data-id':'a1'}, [children])
  function el(tag, props, children) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v == null || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null || c === false) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function fmt(n) {
    if (n === '' || n == null || isNaN(n)) return '';
    return (Math.round(n * 100) / 100).toString().replace('.', ',');
  }

  function parse(s) {
    if (s == null) return NaN;
    return parseFloat(String(s).replace(',', '.'));
  }

  function relDate(ts) {
    if (!ts) return '';
    var day = 86400000, now = new Date(), d = new Date(ts);
    var a = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((b - a) / day);
    if (diff <= 0) return 'dziś';
    if (diff === 1) return 'wczoraj';
    if (diff < 7) return diff + ' dni temu';
    return d.getDate() + '.' + (d.getMonth() + 1);
  }

  // Ujednolica linki wideo ćwiczenia do listy [{ url, label, variant }].
  //   video: 'https://…'                       — jeden link
  //   video: ['https://…', { url, label, variant }, …] — kilka linków;
  //   variant = indeks z ex.variants → link widoczny tylko dla tego wariantu.
  // Przepuszcza tylko adresy https.
  function videos(ex) {
    if (!ex.video) return [];
    return [].concat(ex.video).map(function (v) {
      return typeof v === 'string' ? { url: v } : v;
    }).filter(function (v) {
      return v && typeof v.url === 'string' && /^https:\/\//.test(v.url);
    });
  }

  return { el: el, fmt: fmt, parse: parse, relDate: relDate, videos: videos };
})();
