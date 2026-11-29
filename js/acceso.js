/* Acceso por clave. Se carga SOLO en el menú principal (index.html).
   Aviso: es una barrera de acceso básica del lado del navegador; no reemplaza
   a un sistema con servidor. No subas datos que no puedan ser vistos por terceros. */
(function () {
  var C = window.APP || {}, K = 'ez-acceso', TAG = (C.claveHash || '').slice(0, 16);
  var hoy = function () { return Date.now(); };
  function abierto() {
    try {
      if (sessionStorage.getItem(K) === TAG) return true;
      var l = JSON.parse(localStorage.getItem(K) || 'null');
      return !!(l && l.h === TAG && l.t > hoy());
    } catch (e) { return false; }
  }
  var hex = function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); };
  function huella(clave) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('sin-crypto'));
    var te = new TextEncoder();
    return crypto.subtle.importKey('raw', te.encode(clave), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode(C.claveSalt), iterations: C.claveIter }, k, 256); })
      .then(hex);
  }
  window.AccesoHuella = huella;
  var CSS = 'html.acc-lock body>*:not(#acc){display:none!important}html.acc-lock body{overflow:hidden}' +
    '#acc{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:linear-gradient(160deg,#0b2a55 0%,#003366 55%,#0a4a8a 100%);font:16px/1.4 "Segoe UI",Calibri,Arial,sans-serif;color:#fff}' +
    '#acc .cj{width:100%;max-width:360px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:16px;padding:26px 22px;text-align:center;box-shadow:0 10px 40px #0006;backdrop-filter:blur(6px)}' +
    '#acc svg{width:46px;height:46px;margin-bottom:6px}#acc h1{font-size:20px;margin:0 0 4px}#acc p{margin:0 0 16px;font-size:14px;opacity:.85}' +
    '#acc input[type=password],#acc input[type=text]{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #9fb8d6;background:#fff;color:#0b2a55;font-size:18px;text-align:center;outline:0}' +
    '#acc label{display:flex;gap:8px;align-items:center;justify-content:center;font-size:14px;margin:12px 0;opacity:.92}' +
    '#acc button{width:100%;padding:12px;border:0;border-radius:10px;background:#fff;color:#003366;font-size:16px;font-weight:700;cursor:pointer}#acc button:disabled{opacity:.6}' +
    '#acc .er{min-height:20px;margin-top:10px;font-size:14px;color:#ffd7d7}' +
    '#acc-menu{position:fixed;left:10px;bottom:10px;z-index:50;background:#003366;color:#fff;text-decoration:none;font:600 14px "Segoe UI",Calibri,Arial,sans-serif;padding:9px 14px;border-radius:999px;box-shadow:0 2px 10px #0005}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function menu() {
    if (/(^|\/)(index\.html)?$/.test(location.pathname) || /clave\.html$/.test(location.pathname)) return;
    var a = document.createElement('a'); a.id = 'acc-menu'; a.href = './'; a.textContent = '← Menú'; a.className = 'ui';
    var bar = document.getElementById('bar');
    if (bar) { a.style.cssText = 'position:static;box-shadow:none;border-radius:6px;padding:6px 11px;font-size:13px;white-space:nowrap'; bar.insertBefore(a, bar.firstChild); }
    else document.body.appendChild(a);
  }
  function guardar(rec) {
    try { sessionStorage.setItem(K, TAG); } catch (e) {}
    try { if (rec) localStorage.setItem(K, JSON.stringify({ h: TAG, t: hoy() + (C.recordarDias || 30) * 864e5 })); else localStorage.removeItem(K); } catch (e) {}
  }
  window.AccesoCerrar = function () { try { sessionStorage.removeItem(K); localStorage.removeItem(K); } catch (e) {} location.href = './'; };

  function pantalla() {
    var d = document.createElement('div'); d.id = 'acc';
    d.innerHTML = '<form class="cj" autocomplete="off"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10.5" width="16" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.2" fill="#fff"/></svg>' +
      '<h1>' + (C.nombre || 'Acceso') + '</h1><p>Ingresá la clave para continuar</p>' +
      '<input type="password" id="acc-p" placeholder="Clave" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false">' +
      '<label><input type="checkbox" id="acc-r" checked> Recordar en este equipo (' + (C.recordarDias || 30) + ' días)</label>' +
      '<button type="submit" id="acc-b">Entrar</button><div class="er" id="acc-e" role="alert"></div></form>';
    document.body.appendChild(d);
    var f = d.querySelector('form'), p = d.querySelector('#acc-p'), e = d.querySelector('#acc-e'), b = d.querySelector('#acc-b'), fallos = 0;
    setTimeout(function () { p.focus(); }, 50);
    f.onsubmit = function (ev) {
      ev.preventDefault(); if (b.disabled) return;
      b.disabled = true; e.textContent = 'Verificando…';
      huella(p.value).then(function (h) {
        if (h === C.claveHash) { guardar(d.querySelector('#acc-r').checked); document.documentElement.classList.remove('acc-lock'); d.remove(); window.dispatchEvent(new Event('acceso-ok')); }
        else { fallos++; p.value = ''; e.textContent = 'Clave incorrecta.'; if (fallos >= 5) { e.textContent = 'Demasiados intentos. Esperá 30 segundos.'; setTimeout(function () { fallos = 0; b.disabled = false; e.textContent = ''; }, 30000); return; } b.disabled = false; p.focus(); }
      }).catch(function () { e.textContent = 'Este navegador no puede verificar la clave. Abrí la página con https (la dirección de GitHub Pages).'; b.disabled = false; });
    };
  }
  if (abierto()) return;
  document.documentElement.classList.add('acc-lock');
  document.addEventListener('DOMContentLoaded', pantalla);
})();
