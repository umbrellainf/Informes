/* Botón "← Menú" para las planillas (sin clave: la clave se pide solo en el menú principal). */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('a'); a.id = 'acc-menu'; a.href = './'; a.textContent = '← Menú'; a.className = 'ui';
    var bar = document.getElementById('bar');
    var css = 'background:#003366;color:#fff;text-decoration:none;font:600 13px "Segoe UI",Calibri,Arial,sans-serif;white-space:nowrap;';
    if (bar) { a.style.cssText = css + 'padding:6px 11px;border-radius:6px'; bar.insertBefore(a, bar.firstChild); }
    else { a.style.cssText = css + 'position:fixed;left:10px;bottom:10px;z-index:50;padding:9px 14px;border-radius:999px'; document.body.appendChild(a); }
  });
})();
