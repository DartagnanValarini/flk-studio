/* FLK! — paletas por horário (ciclo dia e noite)
   Gerado pela regra áurea: acento = H-137,5° · claro = H→20° amarelo, S 38,2%, B 100% ·
   médio = H→10° azul, S 100%, B×0,618 · escuro = H→20° azul, S 100%, B×0,382.
   Padrão (sem JS): Limão. Para testar uma skin: ?skin=madrugada|manha|tarde|por-do-sol|noite */
(function () {
  var SKINS = {
    "madrugada": {
      "nome": "Roxo neon",
      "p": "#A44AFF",
      "a": "#46F26A",
      "c": "#EF9EFF",
      "m": "#34009E",
      "e": "#100061",
      "rgb": "164,74,255"
    },
    "manha": {
      "nome": "Azul elétrico",
      "p": "#007CE8",
      "a": "#C8F200",
      "c": "#9EF2FF",
      "m": "#00358F",
      "e": "#001259",
      "rgb": "0,124,232"
    },
    "tarde": {
      "nome": "Limão",
      "p": "#D2FF00",
      "a": "#D600F2",
      "c": "#FFFF9E",
      "m": "#679E00",
      "e": "#306100",
      "rgb": "210,255,0"
    },
    "por-do-sol": {
      "nome": "Rosa choque",
      "p": "#F21885",
      "a": "#18C5F2",
      "c": "#FF9EAE",
      "m": "#960064",
      "e": "#5D004D",
      "rgb": "242,24,133"
    },
    "noite": {
      "nome": "Magenta",
      "p": "#D921D9",
      "a": "#24F2B6",
      "c": "#FF9EDE",
      "m": "#700086",
      "e": "#370053",
      "rgb": "217,33,217"
    }
  };
  try {
    var q = new URLSearchParams(location.search).get('skin');
    var h = new Date().getHours();
    var k = (q && SKINS[q]) ? q
      : h < 6 ? 'madrugada' : h < 12 ? 'manha' : h < 18 ? 'tarde' : h < 21 ? 'por-do-sol' : 'noite';
    var s = SKINS[k], r = document.documentElement;
    var map = {
      '--lemon': s.p, '--lemon-400': s.p, '--focus-halo': s.p, '--lemon-rgb': s.rgb,
      '--lemon-050': s.c, '--lemon-200': s.c, '--lemon-600': s.m,
      '--lemon-800': s.e, '--logo-bang': s.e, '--acento': s.a
    };
    for (var v in map) r.style.setProperty(v, map[v]);
    r.setAttribute('data-skin', k);
    document.addEventListener('DOMContentLoaded', function () {
      var els = document.querySelectorAll('[data-flk-paleta]');
      for (var i = 0; i < els.length; i++) els[i].textContent = 'skin ' + s.nome + ' · ' + s.p + ' · #111112';
    });
  } catch (e) { /* mantém a paleta padrão do CSS */ }
})();
