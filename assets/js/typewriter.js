/* Efeito de digitação no título principal.
   - o texto completo continua no HTML (bom para Google e leitores de tela)
   - cada letra já ocupa seu espaço desde o início, então a página não "pula"
   - quem prefere menos animação (configuração do sistema) vê o texto pronto */
(function () {
  var titulo = document.querySelector('.hero-content h1');
  if (!titulo) return;

  var texto = titulo.textContent.replace(/\s+/g, ' ').trim();
  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir) return;

  titulo.setAttribute('aria-label', texto);
  titulo.textContent = '';

  var letras = [];
  var palavras = texto.split(' ');
  palavras.forEach(function (palavra, i) {
    var bloco = document.createElement('span');
    bloco.className = 'tw-palavra';
    bloco.setAttribute('aria-hidden', 'true');
    palavra.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'tw-letra';
      s.textContent = ch;
      bloco.appendChild(s);
      letras.push(s);
    });
    titulo.appendChild(bloco);
    // espaço fora do bloco: é aqui que a linha pode quebrar
    if (i < palavras.length - 1) {
      var espaco = document.createElement('span');
      espaco.className = 'tw-letra tw-espaco';
      espaco.textContent = ' ';
      titulo.appendChild(espaco);
      letras.push(espaco);
    }
  });

  var cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  letras[0].parentNode.insertBefore(cursor, letras[0]);

  var i = 0;
  function proxima() {
    if (i >= letras.length) {
      titulo.classList.add('tw-fim');
      return;
    }
    var letra = letras[i];
    letra.classList.add('tw-visivel');
    letra.parentNode.insertBefore(cursor, letra.nextSibling);
    i++;
    // velocidade média, com pequena variação para parecer natural
    var atraso = 80 + Math.random() * 40;
    if (letra.textContent === ' ') atraso += 90;
    if (letra.textContent === '.') atraso += 150;
    setTimeout(proxima, atraso);
  }

  setTimeout(proxima, 450);
})();
