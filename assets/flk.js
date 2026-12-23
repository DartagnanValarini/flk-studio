/* FLK! Studios — menu, botões, troca de ramo na abertura e formulário */
(function () {
  var burger = document.getElementById('burger'), menu = document.getElementById('navlinks');
  if (burger && menu) {
    var abrir = function (sim) {
      menu.classList.toggle('open', sim);
      burger.setAttribute('aria-expanded', String(sim));
      burger.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    };
    burger.addEventListener('click', function () { abrir(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { abrir(false); burger.focus(); }
    });
  }

  // O :active sozinho falha no Safari do iPhone
  document.querySelectorAll('.btn, .ramos button').forEach(function (b) {
    var desce = function () { b.classList.add('is-down'); }, sobe = function () { b.classList.remove('is-down'); };
    b.addEventListener('pointerdown', desce);
    ['pointerup', 'pointercancel', 'pointerleave', 'touchend', 'touchcancel'].forEach(function (ev) { b.addEventListener(ev, sobe); });
    b.addEventListener('touchstart', desce, { passive: true });
  });

  // Abertura: cada ramo mostra um modelo no celular
  var ramos = document.querySelectorAll('[data-ramo]');
  ramos.forEach(function (b) {
    b.addEventListener('click', function () {
      ramos.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      var mostra = function () {
        if (b.getAttribute('aria-pressed') !== 'true') return; // já escolheram outro
        document.querySelectorAll('[data-tela]').forEach(function (t) { t.hidden = t.dataset.tela !== b.dataset.ramo; });
      };
      // só troca quando a imagem chegou, para o celular não ficar preto
      var img = document.querySelector('[data-tela="' + b.dataset.ramo + '"] img');
      img.loading = 'eager';
      if (img.decode) img.decode().then(mostra, mostra); else mostra();
    });
  });

  // Formulário: chega em contato@flkstudios.com.br pelo FormSubmit
  var form = document.getElementById('pedido');
  if (!form) return;
  var botao = document.getElementById('enviar'), falha = document.getElementById('falha'), rotulo = botao.textContent;
  form.noValidate = true;

  function soNumeros(v) {
    var n = v.replace(/\D/g, '');
    if (n.length > 11 && n.indexOf('55') === 0) n = n.slice(2);
    return n.replace(/^0+/, '');
  }
  function marca(id, ruim) {
    var c = document.getElementById(id), m = document.getElementById('erro-' + id);
    if (ruim) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
    m.hidden = !ruim;
    return ruim ? c : null;
  }
  ['nome', 'zap', 'email'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () { marca(id, false); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (botao.disabled) return;
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var nome = v('nome'), zap = soNumeros(v('zap')), email = v('email');
    var ruins = [
      marca('nome', !nome),
      marca('zap', zap.length < 10 || zap.length > 11),
      marca('email', !!email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    ].filter(Boolean);
    if (ruins.length) { ruins[0].focus(); return; }

    var quer = [].map.call(form.querySelectorAll('[name="Precisa de"]:checked'), function (c) { return c.value; });
    var dados = {
      _subject: 'Novo pedido de orçamento pelo site: ' + nome,
      _template: 'table',
      _captcha: 'false',
      _honey: form.elements._honey.value,
      Nome: nome,
      WhatsApp: v('zap'),
      'Abrir conversa': 'https://wa.me/55' + zap,
      'Negócio': v('negocio') || '—',
      'E-mail': email || '—',
      'Precisa de': quer.join(', ') || '—',
      Mensagem: v('msg') || '—'
    };
    if (email) dados._replyto = email;

    // Plano B: o mesmo pedido, pronto para mandar pelo WhatsApp
    var texto = ['Oi! Quero um orçamento de site.', 'Nome: ' + nome];
    if (v('negocio')) texto.push('Negócio: ' + v('negocio'));
    if (quer.length) texto.push('Preciso de: ' + quer.join(', '));
    if (email) texto.push('E-mail: ' + email);
    if (v('msg')) texto.push(v('msg'));
    document.getElementById('reserva').href = 'https://wa.me/5511975420333?text=' + encodeURIComponent(texto.join('\n'));

    var planoB = function () { falha.hidden = false; botao.disabled = false; botao.textContent = rotulo; };
    falha.hidden = true;
    botao.disabled = true;
    botao.textContent = 'Enviando...';
    // O FormSubmit às vezes não responde: depois de 10 s oferece o WhatsApp,
    // sem cancelar o envio, que ainda pode chegar.
    var relogio = setTimeout(planoB, 10000);
    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(dados)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'falha no envio');
      });
    }).then(function () {
      clearTimeout(relogio);
      form.hidden = true;
      var ok = document.getElementById('ok');
      ok.hidden = false;
      ok.focus();
    }, function () {
      clearTimeout(relogio);
      planoB();
    });
  });
})();
