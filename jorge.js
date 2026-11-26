// Módulo do Jorge: diagnóstico por matéria + treino de redação (estilo ENEM).
// Questões originais, alinhadas às matrizes públicas (BNCC, ENEM, PISA). Nível: 1 = 6º/7º, 2 = 9º ano, 3 = ENEM / referência mundial.
const MATERIAS = ['Matemática', 'Português', 'Ciências', 'História', 'Geografia', 'Inglês'];
const NIVEL_TXT = { 0: 'Abaixo do 7º ano', 1: '6º/7º ano', 2: '9º ano (esperado)', 3: 'Nível ENEM / referência mundial' };

// resp = índice da alternativa certa
const BANCO = [
  { m: 'Matemática', n: 1, q: 'Quanto é 3/4 de 20?', o: ['12', '15', '16', '18'], r: 1, e: '20 ÷ 4 = 5 e 5 × 3 = 15.' },
  { m: 'Matemática', n: 2, q: 'Quais são as raízes de x² − 5x + 6 = 0?', o: ['1 e 6', '2 e 3', '−2 e −3', '5 e 6'], r: 1, e: 'Soma = 5 e produto = 6, então 2 e 3.' },
  { m: 'Matemática', n: 2, q: 'Um triângulo retângulo tem catetos 6 cm e 8 cm. Quanto mede a hipotenusa?', o: ['10 cm', '12 cm', '14 cm', '48 cm'], r: 0, e: 'Pitágoras: 6² + 8² = 100, e √100 = 10.' },
  { m: 'Matemática', n: 3, q: 'O preço de um produto sobe 20% e depois cai 20%. Em relação ao preço original, o preço final é:', o: ['igual', '4% menor', '4% maior', '20% menor'], r: 1, e: '1,2 × 0,8 = 0,96, ou seja, 4% menor. Porcentagens sucessivas se multiplicam, não se somam.' },
  { m: 'Português', n: 1, q: 'Na frase "A menina corre rápido", qual palavra é um substantivo?', o: ['A', 'menina', 'corre', 'rápido'], r: 1, e: 'Substantivo nomeia seres; "menina" nomeia quem corre.' },
  { m: 'Português', n: 2, q: 'Qual frase está de acordo com a norma culta?', o: ['Fazem dois anos que moro aqui.', 'Faz dois anos que moro aqui.', 'Houveram muitos problemas.', 'Os alunos chegou cedo.'], r: 1, e: 'Verbos "fazer" (tempo) e "haver" (existir) são impessoais: ficam no singular.' },
  { m: 'Português', n: 2, q: 'Em "Fui ao mercado e comprei pão, leite e ovos", a vírgula separa:', o: ['oração subordinada', 'itens de uma enumeração', 'o vocativo', 'o aposto'], r: 1, e: 'Vírgula entre elementos de mesma função numa lista.' },
  { m: 'Português', n: 3, q: 'Em "Embora estivesse cansado, continuou o trabalho", a ideia da primeira oração é de:', o: ['causa', 'condição', 'concessão', 'finalidade'], r: 2, e: '"Embora" indica concessão: algo que seria obstáculo, mas não impede o fato principal.' },
  { m: 'Ciências', n: 1, q: 'Qual gás as plantas absorvem durante a fotossíntese?', o: ['Oxigênio', 'Gás carbônico', 'Nitrogênio', 'Hidrogênio'], r: 1, e: 'Elas absorvem CO₂ e liberam O₂.' },
  { m: 'Ciências', n: 2, q: 'Um corpo de 2 kg recebe aceleração de 3 m/s². Qual é a força resultante?', o: ['1,5 N', '5 N', '6 N', '9 N'], r: 2, e: 'Segunda lei de Newton: F = m·a = 2 × 3 = 6 N.' },
  { m: 'Ciências', n: 3, q: 'Uma ligação química com transferência de elétrons entre átomos é chamada de:', o: ['covalente', 'iônica', 'metálica', 'ponte de hidrogênio'], r: 1, e: 'Na ligação iônica um átomo doa e outro recebe elétrons.' },
  { m: 'História', n: 1, q: 'Em que ano o Brasil declarou a independência de Portugal?', o: ['1500', '1822', '1889', '1930'], r: 1, e: '7 de setembro de 1822.' },
  { m: 'História', n: 2, q: 'A Revolução Industrial começou em qual país?', o: ['França', 'Alemanha', 'Inglaterra', 'Estados Unidos'], r: 2, e: 'Começou na Inglaterra, no século XVIII.' },
  { m: 'História', n: 3, q: 'O Estado Novo (1937–1945) no Brasil foi:', o: ['um regime autoritário liderado por Getúlio Vargas', 'um período de eleições livres e partidos fortes', 'uma monarquia constitucional', 'o governo militar iniciado em 1964'], r: 0, e: 'Vargas fechou o Congresso e governou com poderes centralizados.' },
  { m: 'Geografia', n: 1, q: 'Qual é o maior oceano do planeta?', o: ['Atlântico', 'Índico', 'Pacífico', 'Ártico'], r: 2, e: 'O Pacífico cobre cerca de um terço da superfície da Terra.' },
  { m: 'Geografia', n: 2, q: 'Qual atividade mais contribui para intensificar o efeito estufa?', o: ['Queima de combustíveis fósseis', 'Reciclagem de papel', 'Plantio de árvores', 'Uso de energia solar'], r: 0, e: 'A queima libera CO₂, que retém calor na atmosfera.' },
  { m: 'Geografia', n: 3, q: 'O aumento da proporção da população que vive nas cidades chama-se:', o: ['migração pendular', 'urbanização', 'transumância', 'conurbação'], r: 1, e: 'Urbanização: crescimento da população urbana em relação à rural.' },
  { m: 'Inglês', n: 1, q: 'Como se diz "gato" em inglês?', o: ['Dog', 'Bird', 'Cat', 'Fish'], r: 2, e: 'Cat = gato.' },
  { m: 'Inglês', n: 2, q: 'Complete: "She ___ to school every day."', o: ['go', 'goes', 'going', 'gone'], r: 1, e: 'Terceira pessoa do singular no presente simples leva -s/-es.' },
  { m: 'Inglês', n: 3, q: 'Em "Despite the rain, we went out", a palavra "despite" expressa:', o: ['causa', 'contraste', 'tempo', 'adição'], r: 1, e: '"Despite" = apesar de: ideia de contraste.' }
];

const TEMAS_REDACAO = [
  'Desafios para reduzir o tempo excessivo de telas entre crianças e adolescentes no Brasil',
  'Caminhos para ampliar o acesso à leitura no Brasil',
  'A importância do cuidado com a saúde mental dos jovens',
  'Como combater o desperdício de alimentos em uma sociedade com fome',
  'Desafios para a valorização do ensino básico no Brasil'
];

const CONECTIVOS = {
  'Adição': ['além disso', 'ademais', 'outrossim', 'bem como'],
  'Oposição': ['porém', 'contudo', 'entretanto', 'todavia', 'no entanto', 'embora', 'apesar'],
  'Causa/Consequência': ['pois', 'visto que', 'uma vez que', 'portanto', 'logo', 'por conseguinte', 'dessa forma', 'assim'],
  'Conclusão': ['em suma', 'por fim', 'diante disso', 'portanto', 'dessa maneira', 'logo']
};

// ---------- Diagnóstico ----------
function diagnosticoInicia(el, fim) {
  const fila = BANCO.slice();
  let i = 0; const resp = [];
  function mostra() {
    if (i >= fila.length) return fim(resp);
    const q = fila[i];
    el.innerHTML = `<div class="pill">${q.m} · ${i + 1}/${fila.length}</div>
      <div class="fala" style="text-align:left">${q.q}</div>
      <div id="ops" style="display:grid;gap:10px"></div>`;
    const box = el.querySelector('#ops');
    q.o.map((t, k) => [t, k]).sort(() => Math.random() - 0.5).forEach(([t, k]) => {
      const b = document.createElement('button');
      b.className = 'card'; b.style.textAlign = 'left'; b.textContent = t;
      b.onclick = () => { resp.push({ ...q, escolha: k, ok: k === q.r }); i++; mostra(); };
      box.appendChild(b);
    });
  }
  mostra();
}

function nivelPorMateria(resp) {
  const out = {};
  MATERIAS.forEach(m => {
    const rs = resp.filter(r => r.m === m);
    // maior nível N tal que todos os itens dos níveis <= N foram acertados (exceto 1 erro tolerado no nível 2)
    let nivel = 0;
    for (const n of [1, 2, 3]) {
      const grupo = rs.filter(r => r.n === n);
      const certos = grupo.filter(r => r.ok).length;
      if (certos >= Math.ceil(grupo.length * 0.5) && certos > 0) nivel = n; else break;
    }
    out[m] = { nivel, acertos: rs.filter(r => r.ok).length, total: rs.length };
  });
  return out;
}

// ---------- Redação ----------
function analisaRedacao(texto) {
  const t = texto.trim();
  const paragrafos = t.split(/\n\s*\n|\n/).map(p => p.trim()).filter(Boolean);
  const titulo = paragrafos.length > 1 && paragrafos[0].split(/\s+/).length <= 14 && !/[.!?]$/.test(paragrafos[0]);
  const corpo = titulo ? paragrafos.slice(1) : paragrafos;
  const palavras = (titulo ? corpo.join(' ') : t).split(/\s+/).filter(Boolean).length;
  const low = t.toLowerCase();
  const usados = {};
  Object.entries(CONECTIVOS).forEach(([k, lista]) => { usados[k] = lista.filter(c => low.includes(c)); });
  const totalConectivos = new Set(Object.values(usados).flat()).size;
  const ultimo = (corpo[corpo.length - 1] || '').toLowerCase();
  const prop = {
    agente: /(governo|ministério|estado|escola|mídia|família|congresso|poder público|sociedade)/.test(ultimo),
    acao: /(deve|devem|cabe|cabem|precisa|precisam|criar|promover|implementar|ampliar|investir)/.test(ultimo),
    meio: /(por meio de|mediante|através de|a partir de|com o auxílio)/.test(ultimo),
    finalidade: /(a fim de|para que|com o objetivo|com a finalidade|de modo a|de forma a)/.test(ultimo)
  };
  const eu = /\b(eu acho|eu penso|na minha opinião|acho que)\b/.test(low);
  const gir = /\b(a gente|tipo assim|né|vc|pq|tb|mto)\b/.test(low);
  const checks = [
    { ok: titulo, t: 'Título curto na primeira linha', d: 'Dê um título de poucas palavras (sem ponto final).' },
    { ok: corpo.length >= 4, t: 'Pelo menos 4 parágrafos (introdução, 2 de desenvolvimento, conclusão)', d: `Você tem ${corpo.length}. Estrutura: 1 apresenta o tema e a tese; 2 e 3 defendem com argumentos; 4 fecha com a proposta.` },
    { ok: palavras >= 250 && palavras <= 450, t: 'Tamanho adequado (250 a 450 palavras)', d: `Você escreveu ${palavras}. O ENEM pede de 7 a 30 linhas; o ideal fica perto de 25.` },
    { ok: totalConectivos >= 5, t: 'Conectivos variados (5 ou mais)', d: `Achei ${totalConectivos}. Conectivos ligam as ideias e valem na competência 4. Veja a lista no guia.` },
    { ok: prop.agente, t: 'Proposta: tem agente (quem vai agir)', d: 'Na conclusão, diga quem: Governo, Ministério da Educação, escolas, mídia, família...' },
    { ok: prop.acao, t: 'Proposta: tem ação (o que fazer)', d: 'Use verbos como "deve criar", "cabe ampliar", "precisa implementar".' },
    { ok: prop.meio, t: 'Proposta: tem meio (como fazer)', d: 'Use "por meio de", "mediante", "a partir de" + o instrumento.' },
    { ok: prop.finalidade, t: 'Proposta: tem finalidade (para quê)', d: 'Use "a fim de", "para que", "com o objetivo de" + o resultado esperado.' },
    { ok: !eu, t: 'Sem 1ª pessoa de opinião ("eu acho")', d: 'Texto dissertativo-argumentativo usa 3ª pessoa e argumentos, não "eu acho".' },
    { ok: !gir, t: 'Sem gírias ou abreviações', d: 'Competência 1: norma culta. Evite "a gente", "né", "vc", "pq".' }
  ];
  return { checks, usados, palavras, paragrafos: corpo.length };
}
