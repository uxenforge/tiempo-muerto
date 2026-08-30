// Equivalencias en el DOM: drawRows(d).
"use strict";

function drawRows(d) {
  var html = THINGS.map(function (t) {
    var n = Math.floor(d.burnedHours / t[0]);
    return '<div class="row"><span class="n">' + fmt(n) +
      '</span><span class="l">' + t[1] + '<small>' + t[2] + '</small></span></div>';
  }).join("");
  $("rows").innerHTML = html;
}
