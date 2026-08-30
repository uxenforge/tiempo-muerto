// Rejilla de vida en el DOM: drawGrid(d).
"use strict";

function drawGrid(d) {
  var total = LIFE * 12;
  // La rejilla representa 80 años. Si alguien los supera, recortamos para que
  // el total de casillas siga siendo exactamente 960 y nada se desborde.
  var burnt = Math.min(total, Math.round(d.burnedYears * 12));
  var lived = Math.min(total - burnt, Math.round(Math.min(d.age, LIFE) * 12) - burnt);
  if (lived < 0) lived = 0;
  var fut = Math.min(total - burnt - lived, Math.round(d.futureYears * 12));
  if (fut < 0) fut = 0;
  var free = total - burnt - lived - fut;

  var out = [];
  var i;
  for (i = 0; i < burnt; i++) out.push('<i class="burnt"></i>');
  for (i = 0; i < lived; i++) out.push('<i class="lived"></i>');
  for (i = 0; i < free; i++) out.push('<i></i>');
  for (i = 0; i < fut; i++) out.push('<i class="future-burn"></i>');
  $("grid").innerHTML = out.join("");
}
