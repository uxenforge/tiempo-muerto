// Utilidades compartidas: $, fmt, pick, countUp.
"use strict";

var $ = function (id) { return document.getElementById(id); };

// Locale de formato numérico. main.js lo reasigna según el idioma de la página.
var LOCALE = "es-ES";

var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function fmt(n, dec) {
  return n.toLocaleString(LOCALE, { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
}

function pick(table, v) {
  for (var i = 0; i < table.length; i++) { if (v <= table[i][0]) return table[i]; }
  return table[table.length - 1];
}

function countUp(el, target, dec) {
  if (reduce) { el.textContent = fmt(target, dec); return; }
  var dur = 1300, t0 = performance.now();
  function step(now) {
    var p = Math.min(1, (now - t0) / dur);
    var e = 1 - Math.pow(2, -9 * p);            // easeOutExpo
    el.textContent = fmt(target * e, dec);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target, dec);
  }
  requestAnimationFrame(step);
}
