declare global { interface Window { pezziMedir?: () => void } }

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = matchMedia('(hover: hover)').matches;
const raiz = document.documentElement;

/* Tema */
const botaoTema = $('[data-tema-botao]')!;
const rotularTema = () => {
  const claro = raiz.dataset.tema === 'claro';
  botaoTema.setAttribute('aria-label', (claro ? botaoTema.dataset.escuro : botaoTema.dataset.claro)!);
  $('meta[name=theme-color]')!.setAttribute('content', claro ? '#F2EEE6' : '#0E0F11');
};
rotularTema();
botaoTema.addEventListener('click', () => {
  raiz.dataset.tema = raiz.dataset.tema === 'claro' ? 'escuro' : 'claro';
  try { localStorage.setItem('tema', raiz.dataset.tema); } catch {}
  rotularTema();
});

/* Trocar de idioma sem perder o lugar na página */
$$<HTMLAnchorElement>('[data-idioma]').forEach((a) => a.addEventListener('click', () => {
  const visiveis = $$('main > .secao').filter((s) => s.getBoundingClientRect().top < innerHeight / 2);
  a.hash = visiveis.at(-1)?.id ?? '';
}));

/* Menu do celular */
const menu = $<HTMLDetailsElement>('.menu')!;
document.addEventListener('click', (e) => {
  const alvo = e.target as Element;
  if (menu.open && (!menu.contains(alvo) || alvo.closest('nav a'))) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu)!.focus(); }
});

/* Abertura: as letras do nome se alargam uma de cada vez */
const abertura = $('[data-abertura]')!;
const nome = $('.nome', abertura)!;
const letras = $$('.letra', nome);
let atual = 0;
let visivel = true;
let sobre = false;
let salaAberta = false;
let relogio: number | undefined;

const alargar = (i: number) => {
  atual = i;
  letras.forEach((l, j) => l.classList.toggle('ativa', j === i));
  window.pezziMedir?.();
};
const agendar = () => {
  clearInterval(relogio);
  if (!semMovimento && visivel && !sobre && !salaAberta) relogio = window.setInterval(() => alargar((atual + 1) % letras.length), 3200);
};
agendar();
if (temMouse) {
  letras.forEach((l, i) => l.addEventListener('pointerenter', () => { sobre = true; alargar(i); agendar(); }));
  nome.addEventListener('pointerleave', () => { sobre = false; agendar(); });
}
new IntersectionObserver(([e]) => {
  visivel = e.isIntersecting;
  raiz.classList.toggle('rolou', !visivel);
  agendar();
}, { rootMargin: '-60px 0px 0px' }).observe(nome);
new ResizeObserver(() => window.pezziMedir?.()).observe(nome);

/* Prévia ao passar o mouse nos trabalhos */
if (temMouse && !semMovimento) {
  $$('[data-previa]').forEach((tela) => {
    const v = $<HTMLVideoElement>('video', tela)!;
    const parar = () => { tela.classList.remove('tocando'); v.pause(); };
    tela.addEventListener('pointerenter', () => {
      if (!v.src) v.src = v.dataset.src!;
      v.currentTime = 0;
      v.play().then(() => tela.classList.add('tocando')).catch(() => {});
    });
    tela.addEventListener('pointerleave', parar);
    tela.addEventListener('click', parar);
  });
}

/* Sala de exibição */
$$('[data-abrir]').forEach((a) => a.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const sala = $<HTMLDialogElement>(`[data-sala="${a.dataset.abrir}"]`);
  if (!sala) return;
  e.preventDefault();
  const v = $<HTMLVideoElement>('video', sala)!;
  if (!v.src) v.src = v.dataset.src!;
  sala.showModal();
  sala.focus();
  raiz.style.overflow = 'hidden';
  salaAberta = true;
  agendar();
  v.play().catch(() => {});
}));
$$<HTMLDialogElement>('.sala').forEach((sala) => {
  const v = $<HTMLVideoElement>('video', sala)!;
  $('[data-fechar]', sala)!.addEventListener('click', () => sala.close());
  sala.addEventListener('click', (e) => { if (e.target === sala) sala.close(); });
  sala.addEventListener('close', () => {
    v.pause();
    raiz.style.overflow = '';
    salaAberta = false;
    agendar();
  });
});

/* Agulha da timeline */
const timeline = $('[data-timeline]')!;
const agulha = $('[data-agulha]', timeline)!;
const blocos = $$('[data-bloco]', timeline);
const mover = (x: number) => {
  const caixa = timeline.getBoundingClientRect();
  const inicio = $('.trilha ul', timeline)!.getBoundingClientRect().left;
  if (getComputedStyle(agulha).display === 'none') { blocos.forEach((b) => b.classList.remove('sob')); return; }
  const px = Math.max(inicio + 1, Math.min(caixa.right - 1, x));
  agulha.style.setProperty('--x', `${px - caixa.left}px`);
  blocos.forEach((b) => {
    const r = b.getBoundingClientRect();
    b.classList.toggle('sob', px >= r.left && px <= r.right);
  });
};
const posicaoInicial = () => { const c = timeline.getBoundingClientRect(); mover(c.left + c.width * 0.36); };
posicaoInicial();
addEventListener('resize', posicaoInicial);
document.fonts?.ready.then(posicaoInicial);
timeline.addEventListener('pointermove', (e) => mover(e.clientX));

/* Copiar contato */
$$('[data-copiar]').forEach((b) => {
  const texto = $('span', b)!;
  const original = texto.textContent!;
  let volta: number;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copiar!); texto.textContent = b.dataset.ok!; }
    catch { texto.textContent = b.dataset.erro!; }
    clearTimeout(volta);
    volta = window.setTimeout(() => { texto.textContent = original; }, 2000);
  });
});

export {};
