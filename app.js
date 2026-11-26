// Estado salvo no aparelho (localStorage). Estrutura pronta para trocar por nuvem depois.
const CHAVE = 'aec-v1';
function carrega() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || { niveis: {}, sessoes: [] }; }
  catch (e) { return { niveis: {}, sessoes: [] }; }
}
function salva(s) { try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch (e) {} }
let estado = carrega();

const tela = document.getElementById('tela');
const titulo = document.getElementById('titulo');
const btnVoltar = document.getElementById('btnVoltar');
const btnSom = document.getElementById('btnSom');
let voltarPara = null;

btnVoltar.onclick = () => voltarPara && voltarPara();
btnSom.onclick = () => {
  const novo = !falaOn; setFala(novo); btnSom.textContent = novo ? '🔊' : '🔇';
};

function cabecalho(t, voltar) {
  titulo.textContent = t; voltarPara = voltar || null; btnVoltar.hidden = !voltar;
}

function perfil(p) { document.body.dataset.perfil = p; }

// Mascote "Pipa": uma corujinha roxa.
function mascote() {
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Pipa, a corujinha">
    <ellipse cx="60" cy="112" rx="26" ry="5" fill="#1f244722"/>
    <polygon points="28,40 36,12 54,32" fill="#6c4cdf" stroke="#1f2447" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="92,40 84,12 66,32" fill="#6c4cdf" stroke="#1f2447" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="22" cy="72" rx="11" ry="22" fill="#5238c4" stroke="#1f2447" stroke-width="4" transform="rotate(14 22 72)"/>
    <ellipse cx="98" cy="72" rx="11" ry="22" fill="#5238c4" stroke="#1f2447" stroke-width="4" transform="rotate(-14 98 72)"/>
    <ellipse cx="60" cy="66" rx="39" ry="42" fill="#6c4cdf" stroke="#1f2447" stroke-width="4"/>
    <ellipse cx="60" cy="82" rx="23" ry="25" fill="#ffe08a"/>
    <path d="M45 78q15 8 30 0M45 90q15 8 30 0" stroke="#e8b83c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="44" cy="56" r="14" fill="#fff" stroke="#1f2447" stroke-width="4"/>
    <circle cx="76" cy="56" r="14" fill="#fff" stroke="#1f2447" stroke-width="4"/>
    <circle cx="46" cy="58" r="6" fill="#1f2447"/><circle cx="74" cy="58" r="6" fill="#1f2447"/>
    <circle cx="48" cy="55" r="2" fill="#fff"/><circle cx="76" cy="55" r="2" fill="#fff"/>
    <polygon points="53,66 67,66 60,78" fill="#ff9f1c" stroke="#1f2447" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="48" cy="109" rx="9" ry="5" fill="#ff9f1c" stroke="#1f2447" stroke-width="3.5"/>
    <ellipse cx="72" cy="109" rx="9" ry="5" fill="#ff9f1c" stroke="#1f2447" stroke-width="3.5"/>
  </svg>`;
}

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia!' : h < 18 ? 'Boa tarde!' : 'Boa noite!';
}

function home() {
  perfil('home'); cabecalho('Aprender em Casa');
  tela.innerHTML = `
    <div class="home">
      <div class="marca">${mascote()}<div><h2>Aprender em Casa</h2><p>${saudacao()} Quem vai estudar agora?</p></div></div>
      <div class="portas">
        <button class="porta maria" id="hMaria">
          ${mascote()}
          <h3>Maria</h3><p>Jogos, letras, números e colorir</p>
        </button>
        <button class="porta jorge" id="hJorge">
          <svg viewBox="0 0 200 160" aria-hidden="true"><g transform="rotate(-12 100 80)"><rect x="40" y="26" width="104" height="98" rx="8" fill="#fff" stroke="#2347c9" stroke-width="4"/><path d="M58 52h68M58 72h68M58 92h44" stroke="#2347c9" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M40 26v98" stroke="#e5484d" stroke-width="4"/></g><g transform="rotate(38 150 100)"><rect x="140" y="40" width="16" height="84" rx="3" fill="#ffcf3f" stroke="#14213d" stroke-width="4"/><polygon points="140,124 156,124 148,142" fill="#f4d9b0" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/></g></svg>
          <h3>Jorge</h3><p>Diagnóstico, ENEM e redação</p>
        </button>
        <button class="porta pais" id="hPais">
          <svg viewBox="0 0 200 140" aria-hidden="true"><rect x="40" y="70" width="28" height="56" rx="6" fill="#19b3a6" stroke="#1d2a3a" stroke-width="4"/><rect x="82" y="40" width="28" height="86" rx="6" fill="#6c4cdf" stroke="#1d2a3a" stroke-width="4"/><rect x="124" y="16" width="28" height="110" rx="6" fill="#ffcf3f" stroke="#1d2a3a" stroke-width="4"/></svg>
          <h3>Pais</h3><p>Evolução dos dois, com PIN</p>
        </button>
      </div>
    </div>`;
  tela.querySelector('#hMaria').onclick = menuMaria;
  tela.querySelector('#hJorge').onclick = telaJorge;
  tela.querySelector('#hPais').onclick = painelPais;
}

function estrelasDeNivel(id) { return estado.niveis[id] || 1; }

estado.trilha = estado.trilha || {};

// Trilha da Maria: cada fase é um jogo em um nível fixo; precisa de 2 estrelas para abrir a próxima.
const TRILHA = [
  { j: 'formas', n: 1 }, { j: 'contar', n: 1 }, { j: 'letras', n: 1 }, { j: 'memoria', n: 1 },
  { j: 'numeros', n: 1 }, { j: 'padrao', n: 1 }, { j: 'diferente', n: 2 }, { j: 'letras', n: 2 },
  { j: 'contar', n: 2 }, { j: 'memoria', n: 2 }, { j: 'padrao', n: 2 }, { j: 'numeros', n: 2 },
  { j: 'letras', n: 3 }, { j: 'formas', n: 3 }
];

function menuMaria() {
  perfil('maria'); cabecalho('Maria', home);
  tela.innerHTML = `<div class="grid">
    <button class="card" id="mTrilha"><span class="ico">🗺️</span>Trilha de aventura<small>${Object.values(estado.trilha).filter(s => s >= 2).length}/${TRILHA.length} fases</small></button>
    <button class="card" id="mLivres"><span class="ico">🎮</span>Jogos livres<small>Escolher o jogo</small></button>
    <button class="card" id="mColorir"><span class="ico">🖍️</span>Colorir<small>Desenho livre</small></button>
  </div>`;
  tela.querySelector('#mTrilha').onclick = trilha;
  tela.querySelector('#mLivres').onclick = jogosLivres;
  tela.querySelector('#mColorir').onclick = colorir;
}

function jogosLivres() {
  cabecalho('Jogos livres', menuMaria);
  tela.innerHTML = '<div class="grid"></div>';
  const g = tela.firstChild;
  Object.entries(JOGOS).forEach(([id, j]) => {
    const b = document.createElement('button');
    b.className = 'card';
    b.innerHTML = `<span class="ico">${j.icone}</span>${j.nome}<small>${j.habilidade} · nível ${estrelasDeNivel(id)}</small>`;
    b.onclick = () => joga(id, { voltar: jogosLivres });
    g.appendChild(b);
  });
}

function trilha() {
  cabecalho('Trilha de aventura', menuMaria);
  const ok = i => i === 0 || (estado.trilha[i - 1] || 0) >= 2;
  const PASSO = 140, TOPO = 70, H = TOPO * 2 + (TRILHA.length - 1) * PASSO;
  const xs = TRILHA.map((_, i) => 50 + 26 * Math.sin(i * 1.15));
  const atual = TRILHA.findIndex((_, i) => (estado.trilha[i] || 0) < 2);
  // caminho suave passando pelos pontos (x em %, y em px)
  let d = `M ${xs[0]} ${TOPO}`;
  for (let i = 1; i < TRILHA.length; i++) {
    const y0 = TOPO + (i - 1) * PASSO, y1 = TOPO + i * PASSO, m = (y0 + y1) / 2;
    d += ` C ${xs[i - 1]} ${m}, ${xs[i]} ${m}, ${xs[i]} ${y1}`;
  }
  tela.innerHTML = `<div class="trilha" style="height:${H}px"><svg class="caminho" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#1f2447" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 14" vector-effect="non-scaling-stroke"/></svg></div>`;
  const box = tela.firstChild;
  TRILHA.forEach((f, i) => {
    const j = JOGOS[f.j], est = estado.trilha[i] || 0, aberta = ok(i);
    const b = document.createElement('button');
    b.className = 'no' + (!aberta ? ' trancada' : '') + (est >= 2 ? ' feita' : '') + (i === atual ? ' atual' : '');
    b.style.left = xs[i] + '%'; b.style.top = (TOPO + i * PASSO - 37) + 'px';
    b.setAttribute('aria-label', `Fase ${i + 1}: ${j.nome}${aberta ? '' : ' (trancada)'}`);
    b.innerHTML = `${i === atual ? `<span class="mascote-no">${mascote()}</span>` : ''}<span class="bola">${aberta ? j.icone : '🔒'}</span><span class="rot">${j.nome}</span><span class="est">${'★'.repeat(est)}${'☆'.repeat(3 - est)}</span>`;
    b.onclick = () => {
      if (!aberta) { fala('Termine a fase de antes para abrir esta!'); return; }
      joga(f.j, { nivel: f.n, fase: i, voltar: trilha });
    };
    box.appendChild(b);
  });
  if (atual > 0) setTimeout(() => box.children[atual + 1]?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80);
}

function joga(id, opts) {
  opts = opts || {};
  const j = JOGOS[id], nivel = opts.nivel || estrelasDeNivel(id), voltar = opts.voltar || menuMaria;
  cabecalho(j.nome, voltar);
  const t0 = Date.now();
  j.inicia(tela, nivel, r => {
    const total = r.acertos + r.erros || 1;
    const taxa = r.acertos / total;
    const estrelas = taxa >= 0.85 ? 3 : taxa >= 0.6 ? 2 : 1;
    let novo = nivel;
    if (!opts.nivel) { // jogo livre: dificuldade adaptativa
      if (taxa >= 0.85 && nivel < 3) novo = nivel + 1;
      else if (taxa < 0.5 && nivel > 1) novo = nivel - 1;
      estado.niveis[id] = novo;
    }
    if (opts.fase !== undefined) estado.trilha[opts.fase] = Math.max(estado.trilha[opts.fase] || 0, estrelas);
    estado.sessoes.push({ quem: 'maria', jogo: id, nivel, fase: opts.fase, acertos: r.acertos, erros: r.erros, seg: Math.round((Date.now() - t0) / 1000), em: new Date().toISOString() });
    salva(estado);
    const passou = opts.fase === undefined || estrelas >= 2;
    fala(passou ? 'Parabéns, Maria!' : 'Vamos tentar de novo!');
    const cores = ['#ff6b57', '#ffcf3f', '#19b3a6', '#6c4cdf', '#ff6fb5'];
    const confete = passou ? Array.from({ length: 36 }, (_, k) => `<i style="left:${Math.round(Math.random() * 100)}%;background:${cores[k % 5]};animation-delay:${(Math.random() * 0.7).toFixed(2)}s"></i>`).join('') : '';
    tela.innerHTML = `
      <div class="festa"><div class="confete">${confete}</div>
        ${mascote()}
        <div class="msg">${passou ? 'Parabéns, Maria!' : 'Vamos tentar de novo!'}</div>
        <div class="estrelas">${'★'.repeat(estrelas)}<span style="opacity:.25">${'★'.repeat(3 - estrelas)}</span></div>
        <div class="msg" style="font-size:1.15rem;font-weight:500">${novo > nivel ? 'Subiu de nível!' : novo < nivel ? 'Vamos treinar mais um pouco.' : opts.fase !== undefined && passou ? 'Fase nova aberta!' : 'Muito bem!'}</div>
        <div class="opcoes"><button class="btn" id="again">Jogar de novo</button><button class="btn sec" id="menu">${opts.fase !== undefined ? 'Voltar à trilha' : 'Outros jogos'}</button></div>
      </div>`;
    tela.querySelector('#again').onclick = () => joga(id, opts);
    tela.querySelector('#menu').onclick = voltar;
  });
}

function colorir() {
  cabecalho('Colorir', menuMaria);
  const cores = ['#ff4d4d', '#ff9f1c', '#ffd93d', '#2bb673', '#3a86ff', '#8338ec', '#ff6fb5', '#8d5a2b', '#222222', '#ffffff'];
  tela.innerHTML = `<div class="opcoes" id="cores"></div>
    <div class="opcoes" style="margin:10px 0"><button class="btn sec" id="fino">Fino</button><button class="btn sec" id="grosso">Grosso</button><button class="btn sec" id="limpa">🗑️ Limpar</button></div>
    <canvas id="tela-desenho" style="width:100%;max-width:700px;aspect-ratio:4/3;background:#fff;border-radius:22px;box-shadow:0 4px 14px #0001;touch-action:none;display:block;margin:0 auto"></canvas>`;
  const cv = tela.querySelector('#tela-desenho'), ctx = cv.getContext('2d');
  cv.width = 1000; cv.height = 750;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = cores[0];
  const caixa = tela.querySelector('#cores');
  cores.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'opc'; b.style.cssText = `background:${c};min-width:56px;min-height:56px;width:56px;height:56px;border-radius:50%;font-size:1rem`;
    b.onclick = () => { ctx.strokeStyle = c; caixa.querySelectorAll('button').forEach(x => x.style.outline = ''); b.style.outline = '4px solid #5b6cff'; };
    if (i === 0) b.style.outline = '4px solid #5b6cff';
    caixa.appendChild(b);
  });
  tela.querySelector('#fino').onclick = () => ctx.lineWidth = 6;
  tela.querySelector('#grosso').onclick = () => ctx.lineWidth = 28;
  tela.querySelector('#limpa').onclick = () => ctx.clearRect(0, 0, cv.width, cv.height);
  let desenhando = false;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { desenhando = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y); ctx.stroke(); };
  cv.onpointermove = e => { if (!desenhando) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); };
  cv.onpointerup = cv.onpointercancel = () => { desenhando = false; };
}

estado.diagnosticos = estado.diagnosticos || [];
estado.redacoes = estado.redacoes || [];

function telaJorge() {
  perfil('jorge'); cabecalho('Jorge', home);
  tela.innerHTML = `
    <div class="grid">
      <button class="card" id="jDiag"><span class="ico">🧭</span>Diagnóstico de nível<small>6 matérias · ${BANCO.length} questões</small></button>
      <button class="card" id="jGuia"><span class="ico">📖</span>Guia da redação<small>Estrutura + 5 competências</small></button>
      <button class="card" id="jEscrever"><span class="ico">✍️</span>Escrever redação<small>Com checagem automática</small></button>
      <button class="card" id="jEnem"><span class="ico">📝</span>Questões estilo ENEM<small>${ENEM.length} questões com explicação</small></button>
      <button class="card" id="jRef"><span class="ico">🌍</span>Referências<small>Positivo · ENEM · escolas de ponta</small></button>
    </div>`;
  tela.querySelector('#jEnem').onclick = jEnem;
  tela.querySelector('#jRef').onclick = jReferencias;
  tela.querySelector('#jDiag').onclick = jDiagnostico;
  tela.querySelector('#jGuia').onclick = jGuia;
  tela.querySelector('#jEscrever').onclick = jEscrever;
}

function jDiagnostico() {
  cabecalho('Diagnóstico', telaJorge);
  diagnosticoInicia(tela, resp => {
    const res = nivelPorMateria(resp);
    estado.diagnosticos.push({ em: new Date().toISOString(), res });
    salva(estado);
    jResultado(res, resp);
  });
}

function jResultado(res, resp) {
  cabecalho('Resultado', telaJorge);
  const linhas = MATERIAS.map(m => {
    const r = res[m], ok = r.nivel >= 2;
    return `<tr><td>${m}</td><td>${r.acertos}/${r.total}</td><td>${NIVEL_TXT[r.nivel]}</td><td>${ok ? '✅' : '⚠️ reforçar'}</td></tr>`;
  }).join('');
  const erros = (resp || []).filter(r => !r.ok).map(r => `<li><b>${r.m}:</b> ${r.q}<br>Resposta certa: <b>${r.o[r.r]}</b>. ${r.e}</li>`).join('');
  tela.innerHTML = `
    <table class="tab"><tr><th>Matéria</th><th>Acertos</th><th>Nível estimado</th><th>9º ano</th></tr>${linhas}</table>
    <div class="aviso">Este teste é uma triagem inicial. Mais questões por matéria deixam o resultado mais preciso.</div>
    ${erros ? `<h3>O que revisar</h3><ul>${erros}</ul>` : '<div class="msg">🎉 Acertou tudo!</div>'}`;
}

function jGuia() {
  cabecalho('Guia da redação', telaJorge);
  const conect = Object.entries(CONECTIVOS).map(([k, l]) => `<li><b>${k}:</b> ${l.join(', ')}</li>`).join('');
  tela.innerHTML = `
    <h2>Estrutura do texto dissertativo-argumentativo</h2>
    <ol>
      <li><b>Título:</b> curto, sem ponto final.</li>
      <li><b>Introdução:</b> apresenta o tema e a tese (sua posição).</li>
      <li><b>Desenvolvimento 1:</b> primeiro argumento, com repertório (dado, fato histórico, lei, obra).</li>
      <li><b>Desenvolvimento 2:</b> segundo argumento, com outro repertório.</li>
      <li><b>Conclusão:</b> retoma a tese e traz a proposta de intervenção completa.</li>
    </ol>
    <h2>As 5 competências (200 pontos cada, total 1000)</h2>
    <ol>
      <li>Domínio da norma culta da língua escrita.</li>
      <li>Compreensão do tema e do tipo de texto, com repertório.</li>
      <li>Seleção e organização de argumentos em defesa de um ponto de vista.</li>
      <li>Coesão: uso de conectivos e mecanismos linguísticos.</li>
      <li>Proposta de intervenção que respeite os direitos humanos.</li>
    </ol>
    <h2>Proposta de intervenção: 5 elementos</h2>
    <p><b>Agente</b> (quem) + <b>ação</b> (o quê) + <b>meio</b> (como) + <b>finalidade</b> (para quê) + <b>detalhamento</b> (explica um dos anteriores).</p>
    <p><i>Exemplo:</i> "O Ministério da Educação (agente) deve ampliar bibliotecas escolares (ação) por meio de verba federal e parcerias com municípios (meio), a fim de incentivar a leitura desde a infância (finalidade). Essas bibliotecas teriam acervo atualizado e mediadores de leitura (detalhamento)."</p>
    <h2>Conectivos</h2><ul>${conect}</ul>
    <div class="aviso">Fonte oficial dos critérios: Cartilha do Participante da Redação do ENEM (INEP).</div>
    <p><button class="btn" id="vai">Escrever uma redação</button></p>`;
  tela.querySelector('#vai').onclick = jEscrever;
}

function jEscrever() {
  cabecalho('Escrever redação', telaJorge);
  const tema = TEMAS_REDACAO[Math.floor(Math.random() * TEMAS_REDACAO.length)];
  tela.innerHTML = `
    <div class="aviso"><b>Tema:</b> ${tema}</div>
    <p>Primeira linha = título. Depois, 4 parágrafos ou mais (separe com linha em branco).</p>
    <textarea id="txt" class="folha" rows="16" placeholder="Título&#10;&#10;Introdução..."></textarea>
    <p><button class="btn" id="conf">Conferir</button></p><div id="out"></div>`;
  tela.querySelector('#conf').onclick = () => {
    const texto = tela.querySelector('#txt').value;
    if (texto.trim().split(/\s+/).length < 30) { tela.querySelector('#out').innerHTML = '<div class="aviso">Escreva um pouco mais antes de conferir.</div>'; return; }
    const a = analisaRedacao(texto);
    const feitos = a.checks.filter(c => c.ok).length;
    estado.redacoes.push({ em: new Date().toISOString(), tema, palavras: a.palavras, feitos, total: a.checks.length });
    salva(estado);
    tela.querySelector('#out').innerHTML = `
      <h3>${feitos} de ${a.checks.length} itens ✅</h3>
      <ul style="list-style:none;padding:0">${a.checks.map(c => `<li style="margin:8px 0">${c.ok ? '✅' : '❌'} <b>${c.t}</b>${c.ok ? '' : `<br><small>${c.d}</small>`}</li>`).join('')}</ul>
      <div class="aviso">Esta conferência checa estrutura e forma. Ela <b>não</b> é a nota do ENEM: o conteúdo, os argumentos e a norma culta precisam de leitura humana.</div>`;
  };
}

// Trava dos pais: PIN de 4 dígitos criado no primeiro acesso, guardado só neste aparelho.
// (É uma trava para crianças pequenas, não segurança forte.)
function painelPais() {
  perfil('pais'); cabecalho('Pais', home);
  const pinSalvo = estado.pin;
  tela.innerHTML = `<div class="msg">${pinSalvo ? 'Digite o PIN dos pais' : 'Crie um PIN de 4 números para a área dos pais'}</div>
    <div class="opcoes"><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" style="font-size:2rem;width:7ch;text-align:center;border-radius:16px;border:3px solid #ddd;padding:8px"></div>
    <p id="pinMsg" class="msg" style="font-size:1rem;color:var(--no)"></p>
    <div class="opcoes"><button class="btn" id="pinOk">Entrar</button></div>`;
  const entra = () => {
    const v = tela.querySelector('#pin').value;
    if (!/^\d{4}$/.test(v)) { tela.querySelector('#pinMsg').textContent = 'Use 4 números.'; return; }
    if (!pinSalvo) { estado.pin = v; salva(estado); painelPaisConteudo(); }
    else if (v === pinSalvo) painelPaisConteudo();
    else tela.querySelector('#pinMsg').textContent = 'PIN errado.';
  };
  tela.querySelector('#pinOk').onclick = entra;
  tela.querySelector('#pin').onkeydown = e => { if (e.key === 'Enter') entra(); };
}

function painelPaisConteudo() {
  cabecalho('Pais', home);
  const mar = estado.sessoes.filter(s => s.quem === 'maria');
  const linhas = Object.entries(JOGOS).map(([id, j]) => {
    const ss = mar.filter(s => s.jogo === id);
    const ac = ss.reduce((a, s) => a + s.acertos, 0), er = ss.reduce((a, s) => a + s.erros, 0);
    const pct = ac + er ? Math.round(100 * ac / (ac + er)) : '-';
    return `<tr><td>${j.icone} ${j.nome}</td><td><span class="pill">${j.habilidade}</span></td><td>${estrelasDeNivel(id)}</td><td>${ss.length}</td><td>${pct === '-' ? '-' : `<span class="barra"><b style="width:${pct}%"></b></span>${pct}%`}</td></tr>`;
  }).join('');
  const ultimas = mar.slice(-8).reverse().map(s =>
    `<tr><td>${new Date(s.em).toLocaleDateString('pt-BR')}</td><td>${JOGOS[s.jogo].nome}</td><td>${s.acertos} certos / ${s.erros} erros</td><td>${s.seg}s</td></tr>`).join('');
  tela.innerHTML = `
    <h2>Maria</h2>
    <table class="tab"><tr><th>Jogo</th><th>Habilidade</th><th>Nível</th><th>Sessões</th><th>Acerto</th></tr>${linhas}</table>
    <h3>Últimas sessões</h3>
    <table class="tab"><tr><th>Dia</th><th>Jogo</th><th>Resultado</th><th>Tempo</th></tr>${ultimas || '<tr><td colspan="4">Ainda sem sessões.</td></tr>'}</table>
    <h2>Jorge</h2>
    ${(() => {
      const d = estado.diagnosticos[estado.diagnosticos.length - 1];
      const dTxt = d ? `<table class="tab"><tr><th>Matéria</th><th>Nível estimado</th></tr>${MATERIAS.map(m => `<tr><td>${m}</td><td>${NIVEL_TXT[d.res[m].nivel]}</td></tr>`).join('')}</table><small>Diagnóstico de ${new Date(d.em).toLocaleDateString('pt-BR')}</small>` : '<p>Diagnóstico ainda não feito.</p>';
      const rs = estado.redacoes.slice(-5).reverse().map(r => `<tr><td>${new Date(r.em).toLocaleDateString('pt-BR')}</td><td>${r.tema}</td><td>${r.palavras}</td><td>${r.feitos}/${r.total}</td></tr>`).join('');
      return dTxt + `<h3>Redações</h3><table class="tab"><tr><th>Dia</th><th>Tema</th><th>Palavras</th><th>Itens ok</th></tr>${rs || '<tr><td colspan="4">Nenhuma ainda.</td></tr>'}</table>`;
    })()}
    <p><button class="btn sec" id="zera">Apagar progresso</button></p>`;
  tela.querySelector('#zera').onclick = () => {
    if (confirm('Apagar todo o progresso salvo neste aparelho?')) { estado = { niveis: {}, sessoes: [], diagnosticos: [], redacoes: [], trilha: {}, pin: estado.pin }; salva(estado); painelPaisConteudo(); }
  };
}

home();
