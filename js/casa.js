// Cada tecla mostra um lugar do rancho na porta da cabine.
const c = document.querySelector('.t-capa');
if (c) { const bs = [...c.querySelectorAll('.t-teclas button')], fs = [...c.querySelectorAll('.t-f')], v = c.querySelector('.t-visor'); bs.forEach((b, i) => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); fs.forEach((x, n) => x.classList.toggle('on', n === i)); v.querySelector('b').textContent = i + 1; v.querySelector('strong').textContent = b.dataset.t; v.querySelector('span').lastChild.textContent = ' ' + b.dataset.p; })); }
