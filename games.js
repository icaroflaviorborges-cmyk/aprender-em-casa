// Jogos da Maria (4 anos). Cada jogo: (el, nivel, fim) -> fim({acertos, erros})
const RODADAS = 5;
const ANIMAIS = ['🐶','🐱','🐰','🐻','🦁','🐸','🐵','🐼','🐯','🐷'];
const FRUTAS = ['🍎','🍌','🍇','🍓','🍊','🍉'];
const FORMAS = [
  {n:'círculo', i:'🔴'}, {n:'quadrado', i:'🟦'}, {n:'triângulo', i:'🔺'}, {n:'estrela', i:'⭐'}
];
const CORES = [
  {n:'vermelho', i:'🟥'}, {n:'azul', i:'🟦'}, {n:'verde', i:'🟩'}, {n:'amarelo', i:'🟨'}, {n:'laranja', i:'🟧'}, {n:'roxo', i:'🟪'}
];

const rnd = n => Math.floor(Math.random() * n);
const embaralha = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const pega = (a, n) => embaralha(a).slice(0, n);

let falaOn = true;
function fala(txt) {
  if (!falaOn || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = 'pt-BR'; u.rate = 0.85; u.pitch = 1.15;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function setFala(v) { falaOn = v; if (!v && 'speechSynthesis' in window) speechSynthesis.cancel(); }

// Roda rodadas de escolha: gerador() devolve {pergunta, fala, opcoes:[{t,ok}]}
function escolhas(el, gerador, fim) {
  let r = 0, acertos = 0, erros = 0, travado = false;
  function proxima() {
    if (r >= RODADAS) return fim({ acertos, erros });
    r++; travado = false;
    const q = gerador();
    el.innerHTML = `<div class="fala" id="pq">${q.pergunta}</div>${q.extra || ''}<div class="opcoes"></div><div class="progresso">${Array.from({ length: RODADAS }, (_, k) => `<i class="${k < acertos ? 'on' : ''}"></i>`).join('')}</div>`;
    fala(q.fala || q.pergunta.replace(/<[^>]+>/g, ''));
    el.querySelector('#pq').onclick = () => fala(q.fala || q.pergunta.replace(/<[^>]+>/g, ''));
    const box = el.querySelector('.opcoes');
    let errouNesta = false;
    embaralha(q.opcoes).forEach(o => {
      const b = document.createElement('button');
      b.className = 'opc'; b.textContent = o.t;
      b.onclick = () => {
        if (travado) return;
        if (o.ok) {
          travado = true; b.classList.add('certo');
          if (!errouNesta) acertos++;
          fala('Muito bem!');
          setTimeout(proxima, 1100);
        } else {
          b.classList.add('errado'); errouNesta = true; erros++;
          fala('Tenta de novo!');
        }
      };
      box.appendChild(b);
    });
  }
  proxima();
}

const JOGOS = {
  memoria: {
    nome: 'Jogo da memória', icone: '🃏', habilidade: 'Memória',
    inicia(el, nivel, fim) {
      const pares = [3, 4, 6][nivel - 1] || 3;
      const cols = pares <= 3 ? 3 : 4;
      const base = pega(ANIMAIS, pares);
      const deck = embaralha([...base, ...base]);
      let abertas = [], achados = 0, erros = 0, tentativas = 0, trava = false;
      el.innerHTML = `<div class="fala">Ache os pares iguais</div><div class="mem" style="grid-template-columns:repeat(${cols},84px)"></div>`;
      fala('Ache os pares iguais');
      const g = el.querySelector('.mem');
      deck.forEach(a => {
        const b = document.createElement('button');
        b.className = 'carta'; b.textContent = '★';
        b.onclick = () => {
          if (trava || b.classList.contains('vira') || b.classList.contains('par')) return;
          b.textContent = a; b.classList.add('vira'); abertas.push([b, a]);
          if (abertas.length === 2) {
            tentativas++; trava = true;
            const [x, y] = abertas;
            if (x[1] === y[1]) {
              x[0].classList.replace('vira', 'par'); y[0].classList.replace('vira', 'par');
              achados++; abertas = []; trava = false; fala('Achou!');
              if (achados === pares) setTimeout(() => fim({ acertos: pares, erros }), 900);
            } else {
              erros++;
              setTimeout(() => {
                x[0].classList.remove('vira'); y[0].classList.remove('vira');
                x[0].textContent = '★'; y[0].textContent = '★';
                abertas = []; trava = false;
              }, 900);
            }
          }
        };
        g.appendChild(b);
      });
    }
  },
  contar: {
    nome: 'Vamos contar', icone: '🔢', habilidade: 'Contagem',
    inicia(el, nivel, fim) {
      const max = [3, 6, 10][nivel - 1] || 3;
      escolhas(el, () => {
        const n = 1 + rnd(max), fruta = FRUTAS[rnd(FRUTAS.length)];
        const ops = new Set([n]);
        while (ops.size < 3) ops.add(Math.max(1, Math.min(max + 1, n + rnd(5) - 2)));
        return {
          pergunta: 'Quantos tem?',
          extra: `<div class="figura" style="font-size:2.6rem">${fruta.repeat(n)}</div>`,
          fala: 'Quantos tem?',
          opcoes: [...ops].map(v => ({ t: String(v), ok: v === n }))
        };
      }, fim);
    }
  },
  diferente: {
    nome: 'Qual é diferente?', icone: '🔍', habilidade: 'Atenção',
    inicia(el, nivel, fim) {
      const total = [3, 4, 6][nivel - 1] || 3;
      escolhas(el, () => {
        const [a, b] = pega(ANIMAIS, 2), pos = rnd(total);
        const ops = Array.from({ length: total }, (_, i) => ({ t: i === pos ? b : a, ok: i === pos }));
        return { pergunta: 'Qual é diferente?', opcoes: ops };
      }, fim);
    }
  },
  padrao: {
    nome: 'O que vem depois?', icone: '🧩', habilidade: 'Lógica',
    inicia(el, nivel, fim) {
      escolhas(el, () => {
        const [a, b, c] = pega(ANIMAIS, 3);
        let seq, resp;
        if (nivel === 1) { seq = [a, b, a, b, a]; resp = b; }
        else if (nivel === 2) { seq = [a, a, b, a, a]; resp = b; }
        else { seq = [a, b, c, a, b]; resp = c; }
        const outros = ANIMAIS.filter(x => x !== resp);
        return {
          pergunta: 'O que vem depois?',
          extra: `<div class="figura" style="font-size:2.6rem">${seq.join(' ')} ❓</div>`,
          opcoes: [resp, ...pega(outros, 2)].map(t => ({ t, ok: t === resp }))
        };
      }, fim);
    }
  },
  formas: {
    nome: 'Formas e cores', icone: '🎨', habilidade: 'Formas e cores',
    inicia(el, nivel, fim) {
      escolhas(el, () => {
        const usaCor = nivel >= 2 && rnd(2) === 0;
        const lista = usaCor ? CORES : FORMAS;
        const alvo = lista[rnd(lista.length)];
        const q = `Toque ${alvo.n === 'estrela' ? 'na' : 'no'} ${alvo.n}`;
        const ops = [alvo, ...pega(lista.filter(x => x !== alvo), nivel === 1 ? 1 : 2)];
        return { pergunta: q, opcoes: ops.map(o => ({ t: o.i, ok: o === alvo })) };
      }, fim);
    }
  }
};

// ---- Letras e números (pré-alfabetização) ----
const PALAVRAS = [
  { i: '🐶', p: 'cachorro', l: 'C' }, { i: '🐱', p: 'gato', l: 'G' }, { i: '🍎', p: 'maçã', l: 'M' },
  { i: '🐘', p: 'elefante', l: 'E' }, { i: '🦁', p: 'leão', l: 'L' }, { i: '🐸', p: 'sapo', l: 'S' },
  { i: '🚗', p: 'carro', l: 'C' }, { i: '🍌', p: 'banana', l: 'B' }, { i: '🐟', p: 'peixe', l: 'P' },
  { i: '🍇', p: 'uva', l: 'U' }, { i: '🌙', p: 'lua', l: 'L' }, { i: '🏠', p: 'casa', l: 'C' }
];
const ALFABETO = 'ABCDEFGHIJLMNOPQRSTUV'.split('');

JOGOS.letras = {
  nome: 'Letras', icone: '🔤', habilidade: 'Letras e alfabeto',
  inicia(el, nivel, fim) {
    const nOps = [2, 3, 4][nivel - 1] || 2;
    escolhas(el, () => {
      if (nivel >= 2 && rnd(2) === 0) {
        const alvo = ALFABETO[rnd(ALFABETO.length)];
        const outros = pega(ALFABETO.filter(x => x !== alvo), nOps - 1);
        return { pergunta: `Toque na letra ${alvo}`, fala: `Toque na letra ${alvo.toLowerCase() === 'a' ? 'a' : alvo}`, opcoes: [alvo, ...outros].map(t => ({ t, ok: t === alvo })) };
      }
      const w = PALAVRAS[rnd(PALAVRAS.length)];
      const outros = pega(ALFABETO.filter(x => x !== w.l), nOps - 1);
      return {
        pergunta: `Com qual letra começa ${w.p}?`,
        extra: `<div class="figura" style="font-size:3.4rem">${w.i}</div>`,
        fala: `Com qual letra começa ${w.p}?`,
        opcoes: [w.l, ...outros].map(t => ({ t, ok: t === w.l }))
      };
    }, fim);
  }
};

JOGOS.numeros = {
  nome: 'Números', icone: '🔟', habilidade: 'Números',
  inicia(el, nivel, fim) {
    const max = [5, 10, 10][nivel - 1] || 5, nOps = nivel === 1 ? 2 : 3;
    escolhas(el, () => {
      const alvo = 1 + rnd(max);
      const outros = pega(Array.from({ length: max }, (_, k) => k + 1).filter(x => x !== alvo), nOps - 1);
      return { pergunta: `Toque no número ${alvo}`, opcoes: [alvo, ...outros].map(v => ({ t: String(v), ok: v === alvo })) };
    }, fim);
  }
};
