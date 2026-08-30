// Arranque: selección de idioma, sync de controles, render, reveal y listeners.
"use strict";

var LANG = document.documentElement.lang === "en" ? "en" : "es";
LOCALE = LANG === "es" ? "es-ES" : "en-US";

var HINTS = LANG === "es" ? HINTS_ES : HINTS_EN;
var VERDICTS = LANG === "es" ? VERDICTS_ES : VERDICTS_EN;
var THINGS = LANG === "es" ? THINGS_ES : THINGS_EN;
var STR = LANG === "es" ? STRINGS_ES : STRINGS_EN;

var age = $("age"), hrs = $("hrs");
var current = null;
var lastVerdictState = {}; // { verdictKey: { titleIdx, noteIdx } } — anti-repetición por veredicto

function syncHint() {
  $("hint").textContent = pick(HINTS, parseFloat(hrs.value))[1];
}

function syncOuts() {
  $("ageOut").textContent = age.value;
  $("hrsOut").textContent = parseFloat(hrs.value).toLocaleString(LOCALE);
  syncHint();
}

function render(d) {
  current = d;
  var v = pick(VERDICTS, d.h);

  var verdictKey = v[0].toString(); // threshold como clave estable
  var lastState = lastVerdictState[verdictKey] || {};

  var titleCandidates = [0, 1, 2].filter(function (i) { return i !== lastState.titleIdx; });
  var titleIdx = titleCandidates[Math.floor(Math.random() * titleCandidates.length)];

  var noteCandidates = [0, 1, 2].filter(function (i) { return i !== lastState.noteIdx; });
  var noteIdx = noteCandidates[Math.floor(Math.random() * noteCandidates.length)];

  lastVerdictState[verdictKey] = { titleIdx: titleIdx, noteIdx: noteIdx };

  current.verdictTitle = v[1][titleIdx];
  current.verdictNote = v[2][noteIdx];

  $("breakdown").innerHTML = STR.breakdown(d);
  $("verdict").textContent = current.verdictTitle;
  $("verdictNote").textContent = current.verdictNote;
  $("stampCfg").textContent = STR.stampCfg(d);

  drawGrid(d);
  drawRows(d);

  $("futureN").textContent = STR.futureN(d);
  $("futureTxt").innerHTML = STR.futureTxt(d);

  countUp($("years"), d.burnedYears, 1);
}

function reveal() {
  var d = compute(parseInt(age.value, 10), parseFloat(hrs.value));
  var dim = $("dim");

  function swap() {
    $("intro").classList.add("hidden");
    $("result").classList.remove("hidden");
    window.scrollTo(0, 0);
    render(d);
  }

  if (reduce) { swap(); return; }
  dim.classList.add("on");
  setTimeout(function () {
    swap();
    dim.classList.remove("on");
  }, 430);
}

// ---------- init ----------
age.addEventListener("input", syncOuts);
hrs.addEventListener("input", syncOuts);
syncOuts();

// ---------- reto entrante ----------
var params = new URLSearchParams(location.search);
if (params.has("y")) {
  var rival = parseFloat(params.get("y"));
  if (isFinite(rival) && rival >= 0 && rival < 80) {
    $("challengeVal").textContent = fmt(rival, 1) + " " + STR.yearsWord;
    $("challengeTag").textContent = STR.challengeTag;
    $("challengeBox").classList.remove("hidden");
  }
}

$("go").addEventListener("click", reveal);

$("again").addEventListener("click", function () {
  $("result").classList.add("hidden");
  $("intro").classList.remove("hidden");
  window.scrollTo(0, 0);
});

$("twitterBtn").addEventListener("click", function () { generateShareImage("twitter"); });
$("instaBtn").addEventListener("click", function () { generateShareImage("instagram"); });

$("copyBtn").addEventListener("click", function () {
  copy(shareText(), this, STR.copyOk);
});
