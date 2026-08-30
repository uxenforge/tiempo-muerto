// Compartir: copy, flash, shareUrl, shareText, generateShareImage.
"use strict";

function flash(btn, txt) {
  var old = btn.textContent;
  btn.textContent = txt;
  setTimeout(function () { btn.textContent = old; }, 1800);
}

function copy(text, btn, ok) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { flash(btn, ok); })
      .catch(function () { legacyCopy(text, btn, ok); });
  } else {
    legacyCopy(text, btn, ok);
  }
}

function legacyCopy(text, btn, ok) {
  var ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", "");
  ta.style.position = "fixed"; ta.style.top = "-1000px";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); flash(btn, ok); }
  catch (e) { flash(btn, STR.copyManual + shareUrl()); }
  document.body.removeChild(ta);
}

function shareUrl() {
  return "https://tiempomuerto.site" + STR.sharePath + current.burnedYears.toFixed(1);
}

function shareText() {
  var d = current;
  var v = pick(VERDICTS, d.h);
  var lang = document.documentElement.lang;
  if (lang === "es") {
    return "He fundido " + fmt(d.burnedYears, 1) + " años de mi vida mirando el móvil.\n"
      + "Veredicto: " + v[1].toUpperCase() + ".\n"
      + current.verdictNote + "\n"
      + shareUrl();
  }
  return "I've burned " + fmt(d.burnedYears, 1) + " years of my life staring at my phone.\n"
    + "Verdict: " + v[1].toUpperCase() + ".\n"
    + current.verdictNote + "\n"
    + shareUrl();
}

function downloadBlob(blob, filename) {
  var objUrl = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = objUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(objUrl);
}

function fallbackTwitter(blob, filename, text) {
  downloadBlob(blob, filename);
  window.open(
    "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text),
    "_blank",
    "noopener,noreferrer"
  );
}

function generateShareImage(format) {
  var d = current;
  if (!d) return;
  var v = pick(VERDICTS, d.h);

  var w, h, padSide, padTop, isIG = format === "instagram";
  if (format === "twitter") { w = 1080; h = 1080; padSide = 72; padTop = 72; }
  else if (isIG) { w = 1080; h = 1920; padSide = 96; padTop = 120; }
  else return;

  var canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  var ctx = canvas.getContext("2d");

  var BG = "#080D1C", BURN = "#FF1E3C", WHITE = "#FFFFFF",
    DIM = "#C0CCE8", MID = "#56658A", EDGE = "#1C2440";

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, w, h);

  var GRID_COLS = 24, GRID_ROWS = 40;
  var cells = $("grid").children;
  var cellSize, gap, gridW, gridH, gridX, gridY, availableH;

  // Línea separadora y borde inferior del eyebrow (posiciones fijas)
  var separatorY = isIG ? (h - padTop - 56 - 24) : (h - padTop - 48 - 20);
  var eyebrowBottom = padTop + (isIG ? 80 : 72);

  // Ancho máximo del texto de la izquierda (número, label, veredicto)
  var textMaxW;

  if (!isIG) {
    // Twitter: rejilla completa a plena altura, anclada al borde derecho.
    availableH = separatorY - 24 - (eyebrowBottom + 24);
    for (cellSize = 40; cellSize >= 2; cellSize--) {
      gap = Math.max(2, Math.floor(cellSize * 0.25));
      if ((cellSize + gap) * GRID_ROWS - gap <= availableH) break;
    }
    gridW = (cellSize + gap) * GRID_COLS - gap;
    gridH = (cellSize + gap) * GRID_ROWS - gap;
    gridX = w - padSide - gridW;
    gridY = eyebrowBottom + 24 + Math.floor((availableH - gridH) / 2);
    textMaxW = gridX - padSide - 40;
  } else {
    textMaxW = w - 2 * padSide;
  }

  var y = padTop;

  // 1. Eyebrow
  var ebSize = isIG ? 20 : 18;
  ctx.fillStyle = BURN;
  ctx.fillRect(padSide, y + (isIG ? 4 : 3), ebSize, ebSize);
  ctx.fillStyle = MID;
  ctx.font = "bold " + (isIG ? 28 : 24) + "px 'Courier New'";
  ctx.textAlign = "left";
  ctx.fillText(STR.canvasEyebrow, padSide + (isIG ? 36 : 32), y + (isIG ? 18 : 16));
  y += isIG ? 80 : 72;

  // 2. Número
  var fontSize = isIG ? 520 : 320;
  ctx.font = "bold " + fontSize + "px Impact";
  ctx.fillStyle = BURN;
  ctx.textAlign = "left";
  var numStr = fmt(d.burnedYears, 1);
  if (STR.numComma) numStr = numStr.replace(".", ",");
  var m = ctx.measureText(numStr);
  while (m.width > textMaxW && fontSize > 50) {
    fontSize -= 10;
    ctx.font = "bold " + fontSize + "px Impact";
    m = ctx.measureText(numStr);
  }
  ctx.fillText(numStr, padSide, y + fontSize);
  y += fontSize + 20;

  // 3. Label años
  ctx.font = "bold " + (isIG ? 56 : 48) + "px Impact";
  ctx.fillStyle = WHITE;
  ctx.fillText(STR.canvasLabel, padSide, y + (isIG ? 56 : 48));
  y += isIG ? 90 : 72;

  // 4. Veredicto (con salto de línea manual si no cabe)
  ctx.font = "bold " + (isIG ? 42 : 36) + "px Impact";
  ctx.fillStyle = DIM;
  var verdict = v[1].toUpperCase();
  var vLines;
  if (ctx.measureText(verdict).width > textMaxW) {
    var words = verdict.split(" ");
    var line = "";
    vLines = [];
    for (var wi = 0; wi < words.length; wi++) {
      if (line && ctx.measureText(line + " " + words[wi]).width > textMaxW) {
        vLines.push(line);
        line = words[wi];
      } else {
        line += (line ? " " : "") + words[wi];
      }
    }
    if (line) vLines.push(line);
  } else {
    vLines = [verdict];
  }
  for (var li = 0; li < vLines.length; li++) {
    ctx.fillText(vLines[li], padSide, y + (isIG ? 42 : 36));
    y += isIG ? 56 : 50;
  }
  y += isIG ? 60 : 24;
  var verdictBottom = y;

  // 5. Rejilla de vida completa: 24 columnas x 40 filas = 960 casillas
  if (isIG) {
    var availableW = w - padSide * 2;
    var slotTop = verdictBottom + 16;
    availableH = (separatorY - 96) - slotTop;
    for (cellSize = 40; cellSize >= 4; cellSize--) {
      gap = Math.max(2, Math.floor(cellSize * 0.3));
      gridW = (cellSize + gap) * GRID_COLS - gap;
      gridH = (cellSize + gap) * GRID_ROWS - gap;
      if (gridW <= availableW && gridH <= availableH) break;
    }
    gridX = (w - gridW) / 2;
    gridY = slotTop;
  }

  var radius = Math.max(1, cellSize * 0.15);
  for (var i = 0; i < 960; i++) {
    var cell = cells[i];
    if (!cell) break;
    var row = Math.floor(i / GRID_COLS);
    var cx = gridX + (i % GRID_COLS) * (cellSize + gap);
    var cy = gridY + row * (cellSize + gap);

    var cls = cell.className;
    var color;
    if (cls.indexOf("burnt") !== -1) color = "#FF1E3C";
    else if (cls.indexOf("future-burn") !== -1) color = "#FF8090";
    else if (cls.indexOf("lived") !== -1) color = "#2A3350";
    else color = "#111827";

    ctx.fillStyle = color;
    if (typeof ctx.roundRect === "function") {
      ctx.beginPath();
      ctx.roundRect(cx, cy, cellSize, cellSize, radius);
      ctx.fill();
    } else {
      ctx.fillRect(cx, cy, cellSize, cellSize);
    }
  }

  // 6. Texto motivacional (solo Instagram, debajo de la rejilla)
  if (isIG) {
    ctx.font = "32px 'Courier New'";
    ctx.fillStyle = MID;
    ctx.textAlign = "center";
    ctx.fillText(STR.canvasMotiv, w / 2, gridY + gridH + 48 + 32);
  }

  // 7. Línea separadora
  ctx.strokeStyle = EDGE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padSide, separatorY);
  ctx.lineTo(w - padSide, separatorY);
  ctx.stroke();

  // 8. Pie
  ctx.font = (isIG ? 30 : 28) + "px 'Courier New'";
  ctx.fillStyle = MID;
  ctx.textAlign = "left";
  var stampTxt = $("stampCfg").textContent.trim();
  var footY = h - padTop - 8;
  ctx.fillText(stampTxt, padSide, footY);
  ctx.textAlign = "right";
  ctx.fillText(STR.canvasDomain, w - padSide, footY);

  canvas.toBlob(function (blob) {
    if (format === "twitter") {
      var filename = STR.fileTwitter;
      var file = new File([blob], filename, { type: "image/png" });
      var text = shareText();
      var url = shareUrl();
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: text, url: url }).catch(function (err) {
          if (!err || err.name !== "AbortError") fallbackTwitter(blob, filename, text);
        });
      } else {
        fallbackTwitter(blob, filename, text);
      }
    } else {
      var igName = STR.fileInstagram;
      var igFile = new File([blob], igName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [igFile] })) {
        navigator.share({ files: [igFile] }).catch(function (err) {
          if (!err || err.name !== "AbortError") downloadBlob(blob, igName);
        });
      } else {
        downloadBlob(blob, igName);
      }
    }
  }, "image/png");
}
