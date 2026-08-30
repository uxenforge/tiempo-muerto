// Constantes de idioma (HINTS, VERDICTS, THINGS, STRINGS) y parámetros del cálculo.
"use strict";

var START_AGE = 12;   // edad a la que se asume la primera pantalla
var LIFE = 80;        // esperanza de vida usada en la rejilla
var AWAKE = 16;       // horas despierto al día

var HINTS_ES = [
  [1.5, "Eso o eres un ermitaño o estás mintiendo."],
  [3,   "Por debajo de la media. Sospechoso."],
  [5,   "La media en España ronda las 5 h. Sé honesto, nadie te está mirando."],
  [7,   "Ya estamos hablando de una segunda jornada laboral."],
  [10,  "Esto ya no es uso, es residencia."],
  [99,  "A este nivel el móvil eres tú y la persona es el accesorio."]
];

var HINTS_EN = [
  [1.5, "Either you're a monk or you're lying."],
  [3,   "Below average. Suspicious."],
  [5,   "The global average is around 5 h. Be honest, nobody's watching."],
  [7,   "That's a second full-time job — for your thumb."],
  [10,  "This isn't usage, it's residency."],
  [99,  "At this point the phone is you and you are the accessory."]
];

// Cada entrada: [threshold_horas, [titulo1, titulo2, titulo3], [nota1, nota2, nota3]]
var VERDICTS_ES = [
  [1.5, ["Ermitaño analógico","Monje sin wifi","El último desconectado"], [
    "Gente como tú es la que acaba teniendo hobbies.",
    "Tu atención dura más que la de cualquiera en esta sala.",
    "En diez años serás una leyenda urbana."
  ]],
  [2.5, ["Usuario funcional","Relación sana","Control inusual"], [
    "Raro. Enhorabuena, supongo.",
    "Usas el móvil como una herramienta. Qué concepto tan extraño.",
    "El 95% de la gente no sabe cómo lo haces."
  ]],
  [3.5, ["Adicto en negación","Lo tengo controlado","Solo un momento más"], [
    "El que dice \"yo lo uso poco\" mientras lo dice mirando el móvil.",
    "Lo primero que haces al despertarte no es abrir los ojos, es abrir el móvil.",
    "Tu modo avión solo existe en teoría."
  ]],
  [5, ["Zombi de bolsillo","Cabeza gacha permanente","Pantalla en mano, vida en pausa"], [
    "Caminas, comes y esperas el bus con la cabeza a 30 grados.",
    "Tu postura ya tiene forma de pantalla.",
    "Llevas el móvil en la mano incluso cuando no lo estás usando."
  ]],
  [7, ["Simbiosis con el dispositivo","El móvil es tu órgano","Fusión hombre-pantalla"], [
    "Ya no lo consultas. Lo habitas.",
    "Tu móvil sabe más de ti que tú mismo.",
    "Si te quitaran el móvil 48 horas, necesitarías rehabilitación."
  ]],
  [9, ["El móvil te usa a ti","Ya no eres el usuario","Te han hackeado la vida"], [
    "Tu pulgar tiene más kilómetros que tus piernas.",
    "Las apps han aprendido tus patrones mejor que tus amigos.",
    "Eres el producto. Llevas años siéndolo."
  ]],
  [12, ["Estado terminal de scroll","Scroll infinito, vida finita","Fase irreversible"], [
    "Técnicamente sigues vivo. Emocionalmente estás en For You.",
    "Tu cerebro ya no sabe qué hacer con el aburrimiento.",
    "Has visto más contenido esta semana que películas en toda tu vida."
  ]],
  [99, ["Ya no eres persona, eres pestaña","Cuenta activa, vida inactiva","Error 404: vida no encontrada"], [
    "Esto no es un veredicto, es un parte médico.",
    "Ni tú mismo sabes cuándo fue la última vez que te aburriste de verdad.",
    "El móvil no es parte de tu vida. Tú eres parte de la vida del móvil."
  ]]
];

var VERDICTS_EN = [
  [1.5, ["Analogue hermit","Offline monk","The last one unplugged"], [
    "People like you are the ones who end up having hobbies.",
    "Your attention span outlasts everyone else in the room.",
    "In ten years you'll be an urban legend."
  ]],
  [2.5, ["Functional user","Healthy relationship","Unusual self-control"], [
    "Weird. Congrats, I guess.",
    "You use your phone as a tool. What a concept.",
    "95% of people have no idea how you do it."
  ]],
  [3.5, ["Addict in denial","I've got it under control","Just one more minute"], [
    "The one who says \"I barely use my phone\" while looking at their phone.",
    "The first thing you do when you wake up isn't open your eyes — it's open your phone.",
    "Your aeroplane mode only exists in theory."
  ]],
  [5, ["Pocket zombie","Permanent head tilt","Screen in hand, life on hold"], [
    "You walk, eat and wait for the bus at a 30-degree head tilt.",
    "Your posture has taken the shape of a screen.",
    "You're holding your phone even when you're not using it."
  ]],
  [7, ["Device symbiosis","The phone is your organ","Human-screen merger"], [
    "You don't check it anymore. You live in it.",
    "Your phone knows more about you than you do.",
    "Take your phone away for 48 hours and you'd need rehabilitation."
  ]],
  [9, ["The phone uses you","You're no longer the user","Your life got hacked"], [
    "Your thumb has more mileage than your legs.",
    "The apps have learned your patterns better than your friends have.",
    "You are the product. You've been the product for years."
  ]],
  [12, ["Terminal scroll state","Infinite scroll, finite life","Irreversible stage"], [
    "Technically alive. Emotionally on For You.",
    "Your brain no longer knows what to do with boredom.",
    "You've consumed more content this week than films in your entire life."
  ]],
  [99, ["You're not a person, you're a tab","Active account, inactive life","Error 404: life not found"], [
    "This isn't a verdict. It's a medical report.",
    "You can't remember the last time you were genuinely bored.",
    "The phone isn't part of your life. You're part of the phone's life."
  ]]
];

// Equivalencias: [horas por unidad, título, nota]
var THINGS_ES = [
  [8,    "libros",                        "a 8 h por libro, tirando por lo alto"],
  [600,  "idiomas hasta un B2",           "600 h es lo que estima el Instituto Cervantes"],
  [180,  "veces el Camino de Santiago",   "el Francés entero, andando, 30 días a 6 h"],
  [11.4, "veces El Señor de los Anillos", "las tres, versión extendida, seguidas"]
];

var THINGS_EN = [
  [8,   "books",                       "at 8 h per book, being generous"],
  [600, "languages to B2 level",       "600 h is the Council of Europe estimate"],
  [140, "times the Lord of the Rings", "all three extended editions, back to back"],
  [10,  "times the Tour de France",    "roughly 100 h cycling per edition"]
];

// Textos de interfaz por idioma. Las funciones se evalúan en tiempo de render.
var STRINGS_ES = {
  yearsWord: "años",
  challengeTag: "fundidos mirando el móvil. ¿Y tú?",
  breakdown: function (d) {
    return "Son <b>" + fmt(d.burnedDays) + " días</b> enteros, o <b>" +
      fmt(d.burnedHours) + " horas</b>. Cada día entregas el <b>" +
      fmt(d.awakePct) + "%</b> de tu tiempo despierto.";
  },
  stampCfg: function (d) {
    return fmt(d.h, 1).replace(".", ",") + " h/día · " + d.age + " años";
  },
  futureN: function (d) { return fmt(d.futureYears, 1) + " años"; },
  futureTxt: function (d) {
    return "Es lo que te queda por fundir si sigues igual hasta los 80. Sumado a lo anterior: <b>" +
      fmt(d.totalYears, 1) + " años</b> de vida consciente entregados a una pantalla de seis pulgadas.";
  },
  copyOk: "Copiado",
  copyManual: "Copia manual: ",
  canvasEyebrow: "TIEMPOMUERTO.SITE",
  canvasLabel: "AÑOS DE MI VIDA",
  canvasMotiv: "¿Cuánta vida te queda?",
  canvasDomain: "tiempomuerto.site",
  fileTwitter: "tiempomuerto-twitter.png",
  fileInstagram: "tiempomuerto-instagram.png",
  numComma: true,
  sharePath: "/?y="
};

var STRINGS_EN = {
  yearsWord: "years",
  challengeTag: "years burned on their phone. What about you?",
  breakdown: function (d) {
    return "That's <b>" + fmt(d.burnedDays) + " full days</b>, or <b>" +
      fmt(d.burnedHours) + " hours</b>. Every day you hand over <b>" +
      fmt(d.awakePct) + "%</b> of your waking time.";
  },
  stampCfg: function (d) {
    return fmt(d.h, 1) + " h/day · " + d.age + " years";
  },
  futureN: function (d) { return fmt(d.futureYears, 1) + " years"; },
  futureTxt: function (d) {
    return "That's what you have left to burn if you keep going until 80. Add it all up: <b>" +
      fmt(d.totalYears, 1) + " years</b> of conscious life handed to a six-inch screen.";
  },
  copyOk: "Copied",
  copyManual: "Copy manually: ",
  canvasEyebrow: "DEADTIME.SITE",
  canvasLabel: "YEARS OF MY LIFE",
  canvasMotiv: "How much life is left?",
  canvasDomain: "deadtime.site",
  fileTwitter: "deadtime-twitter.png",
  fileInstagram: "deadtime-instagram.png",
  numComma: false,
  sharePath: "/en?y="
};
