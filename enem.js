// Mais questões de diagnóstico, banco estilo ENEM e referências. Questões originais (não copiadas de provas ou editoras).
BANCO.push(
  { m: 'Matemática', n: 1, q: 'Quanto é 0,5 + 1/4?', o: ['0,6', '0,75', '0,9', '1,25'], r: 1, e: '1/4 = 0,25; 0,5 + 0,25 = 0,75.' },
  { m: 'Matemática', n: 2, q: 'Qual é o valor de (−3)² − 2³?', o: ['1', '−1', '17', '−17'], r: 0, e: '(−3)² = 9 e 2³ = 8; 9 − 8 = 1.' },
  { m: 'Português', n: 1, q: 'Qual é o plural de "pão"?', o: ['pãos', 'pães', 'pões', 'pãoes'], r: 1, e: 'O plural de pão é pães.' },
  { m: 'Português', n: 3, q: 'Qual frase tem uma oração com ideia de finalidade?', o: ['Estudou muito porque queria passar.', 'Estudou muito para que passasse no exame.', 'Estudou muito, mas não passou.', 'Se estudasse, passaria.'], r: 1, e: '"Para que" introduz finalidade: o objetivo da ação.' },
  { m: 'Ciências', n: 1, q: 'Qual órgão bombeia o sangue pelo corpo?', o: ['Pulmão', 'Fígado', 'Coração', 'Rim'], r: 2, e: 'O coração bombeia o sangue pelos vasos.' },
  { m: 'Ciências', n: 2, q: 'No Sistema Internacional, a unidade de energia é o:', o: ['newton', 'watt', 'joule', 'pascal'], r: 2, e: 'Joule (J). Newton é força, watt é potência e pascal é pressão.' },
  { m: 'História', n: 1, q: 'Quem foi o primeiro presidente do Brasil?', o: ['Deodoro da Fonseca', 'Getúlio Vargas', 'Dom Pedro II', 'Floriano Peixoto'], r: 0, e: 'Marechal Deodoro da Fonseca, após a Proclamação da República (1889).' },
  { m: 'História', n: 2, q: 'A Primeira Guerra Mundial ocorreu entre:', o: ['1939 e 1945', '1914 e 1918', '1850 e 1860', '1960 e 1975'], r: 1, e: 'De 1914 a 1918.' },
  { m: 'Geografia', n: 1, q: 'Qual é a capital do Brasil?', o: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], r: 2, e: 'Brasília, inaugurada em 1960.' },
  { m: 'Geografia', n: 2, q: 'O bioma do Brasil central, de árvores de troncos retorcidos e solo ácido, é o:', o: ['Pampa', 'Cerrado', 'Mata Atlântica', 'Pantanal'], r: 1, e: 'O Cerrado é a savana brasileira.' },
  { m: 'Inglês', n: 1, q: '"Apple" significa:', o: ['laranja', 'banana', 'maçã', 'uva'], r: 2, e: 'Apple = maçã.' },
  { m: 'Inglês', n: 2, q: 'Complete: "I ___ a student."', o: ['is', 'am', 'are', 'be'], r: 1, e: '"I am": verbo to be na 1ª pessoa.' },
  { m: 'Inglês', n: 3, q: '"If I had more time, I would study more." expressa:', o: ['um fato do passado', 'uma situação hipotética no presente', 'um plano futuro certo', 'uma ordem'], r: 1, e: 'Segunda condicional: situação irreal ou improvável.' }
);

const ENEM = [
  { a: 'Linguagens', t: 'Cada vez mais, as pessoas leem notícias apenas pelos títulos e as compartilham sem abrir o conteúdo. Esse hábito favorece a circulação de informações distorcidas.', q: 'Segundo o texto, o hábito descrito leva a:', o: ['mais tempo dedicado à leitura', 'circulação de informações distorcidas', 'maior confiança na imprensa', 'redução do uso de redes sociais', 'melhora do debate público'], r: 1, e: 'A última frase afirma a consequência: informações distorcidas circulam. Em questões de interpretação, a resposta está no texto, não na sua opinião.' },
  { a: 'Linguagens', t: '"O tempo é um rio que leva tudo."', q: 'A figura de linguagem predominante no trecho é:', o: ['metáfora', 'ironia', 'hipérbole', 'eufemismo', 'onomatopeia'], r: 0, e: 'O tempo é comparado a um rio sem "como": metáfora.' },
  { a: 'Humanas', t: 'No século XVIII, a mecanização da produção têxtil na Inglaterra concentrou trabalhadores em fábricas e ampliou a urbanização.', q: 'Uma transformação social associada a esse processo foi:', o: ['o fortalecimento do feudalismo', 'o crescimento das cidades industriais e do operariado', 'o fim do comércio entre países', 'o retorno do trabalho servil no campo', 'o isolamento das áreas urbanas'], r: 1, e: 'Fábricas atraíram trabalhadores do campo e as cidades cresceram: surge o operariado urbano.' },
  { a: 'Humanas', t: 'O desmatamento na Amazônia reduz a evapotranspiração da floresta e pode alterar o regime de chuvas em outras regiões do país, afetando a agricultura e a geração de energia.', q: 'O texto relaciona o desmatamento a:', o: ['efeitos restritos à área desmatada', 'impacto ambiental local com reflexos econômicos em outras regiões', 'aumento das chuvas em todo o país', 'substituição da energia hidrelétrica', 'queda do consumo de água'], r: 1, e: 'O texto liga um problema local a consequências em outras regiões e na economia.' },
  { a: 'Natureza', t: 'Uma lâmpada de 100 W ficou ligada por 5 horas.', q: 'Qual foi o consumo de energia, em kWh?', o: ['0,02', '0,5', '5', '50', '500'], r: 1, e: '100 W = 0,1 kW; 0,1 × 5 = 0,5 kWh.' },
  { a: 'Natureza', t: 'Em uma cadeia alimentar, o capim é comido pelo gafanhoto, que é comido pelo sapo, que é comido pela cobra.', q: 'Se a população de sapos diminuir muito, o efeito imediato mais provável é:', o: ['diminuição dos gafanhotos', 'aumento dos gafanhotos', 'aumento do capim', 'aumento das cobras', 'extinção do capim'], r: 1, e: 'Com menos predadores, os gafanhotos aumentam; as cobras, sem alimento, tendem a diminuir.' },
  { a: 'Natureza', t: 'Transformações químicas formam novas substâncias; as físicas mudam só o estado ou a forma.', q: 'Qual das opções é uma transformação química?', o: ['fusão do gelo', 'evaporação da água', 'queima da madeira', 'dissolução do sal na água', 'quebra de um vidro'], r: 2, e: 'Na queima surgem substâncias novas (cinzas, gás carbônico). As demais são físicas.' },
  { a: 'Matemática', t: 'Uma loja vendeu 120 unidades em janeiro, 150 em fevereiro e 180 em março.', q: 'Qual foi o aumento mensal médio, em unidades?', o: ['20', '25', '30', '35', '60'], r: 2, e: '150 − 120 = 30 e 180 − 150 = 30: aumento constante de 30.' },
  { a: 'Matemática', t: 'Uma receita para 4 pessoas usa 300 g de farinha.', q: 'Quantos gramas são necessários para 10 pessoas?', o: ['600', '650', '700', '750', '800'], r: 3, e: 'Regra de três: 300 × 10 ÷ 4 = 750 g.' },
  { a: 'Matemática', t: 'Em uma urna há 3 bolas vermelhas e 7 azuis.', q: 'Qual a probabilidade de sortear uma bola vermelha?', o: ['3/7', '3/10', '7/10', '1/3', '1/10'], r: 1, e: 'Casos favoráveis ÷ total = 3 ÷ 10.' },
  { a: 'Matemática', t: 'Um produto de R$ 200,00 recebe desconto de 15%.', q: 'Qual o novo preço?', o: ['R$ 150,00', 'R$ 165,00', 'R$ 170,00', 'R$ 175,00', 'R$ 185,00'], r: 2, e: '15% de 200 = 30; 200 − 30 = 170.' },
  { a: 'Matemática', t: 'Uma piscina retangular tem 10 m de comprimento, 4 m de largura e 2 m de profundidade. 1 m³ equivale a 1.000 litros.', q: 'Quantos litros cabem na piscina cheia?', o: ['8.000', '20.000', '40.000', '80.000', '800.000'], r: 3, e: '10 × 4 × 2 = 80 m³ = 80.000 L.' }
];

function jEnem() {
  cabecalho('Questões estilo ENEM', telaJorge);
  const fila = ENEM.slice().sort(() => Math.random() - 0.5);
  let i = 0, acertos = 0; const porArea = {};
  function mostra() {
    if (i >= fila.length) {
      estado.enem = estado.enem || [];
      estado.enem.push({ em: new Date().toISOString(), acertos, total: fila.length, porArea });
      salva(estado);
      tela.innerHTML = `<div class="msg">Você acertou ${acertos} de ${fila.length}</div>
        <table class="tab"><tr><th>Área</th><th>Acertos</th></tr>${Object.entries(porArea).map(([a, v]) => `<tr><td>${a}</td><td>${v[0]}/${v[1]}</td></tr>`).join('')}</table>
        <p><button class="btn" id="de-novo">Fazer de novo</button></p>`;
      tela.querySelector('#de-novo').onclick = jEnem;
      return;
    }
    const q = fila[i];
    tela.innerHTML = `<span class="pill">${q.a} · ${i + 1}/${fila.length}</span>
      <div class="texto-base">${q.t}</div>
      <div class="fala" style="text-align:left">${q.q}</div><div id="ops" style="display:grid;gap:10px"></div><div id="fb"></div>`;
    const box = tela.querySelector('#ops');
    q.o.forEach((t, k) => {
      const b = document.createElement('button');
      b.className = 'card'; b.style.textAlign = 'left'; b.textContent = 'ABCDE'[k] + ') ' + t;
      b.onclick = () => {
        [...box.children].forEach((x, n) => { x.disabled = true; if (n === q.r) x.style.border = '3px solid var(--ok)'; });
        if (k !== q.r) b.style.border = '3px solid var(--no)';
        const ok = k === q.r; if (ok) acertos++;
        porArea[q.a] = porArea[q.a] || [0, 0]; porArea[q.a][1]++; if (ok) porArea[q.a][0]++;
        tela.querySelector('#fb').innerHTML = `<div class="aviso">${ok ? '✅ Certo! ' : '❌ Resposta certa: ' + 'ABCDE'[q.r] + '. '}${q.e}</div><button class="btn" id="prox">Próxima</button>`;
        tela.querySelector('#prox').onclick = () => { i++; mostra(); };
      };
      box.appendChild(b);
    });
  }
  mostra();
}

function jReferencias() {
  cabecalho('Referências', telaJorge);
  tela.innerHTML = `
    <div class="aviso">Resumo das fontes consultadas. Confira nos sites oficiais antes de decidir algo importante.</div>
    <h3>Escola atual: Sistema Positivo (9º ano)</h3>
    <p>Componentes: Língua Portuguesa, Produção de textos, Matemática, Ciências, História, Geografia, Língua Inglesa, Filosofia, Artes e Educação Física, com simulados de ENEM no 9º ano. Os títulos exatos da edição em uso devem ser conferidos nos livros dele.</p>
    <h3>ENEM</h3>
    <p>A redação vale até 1.000 pontos (5 competências de 200), corrigida por dois avaliadores. Fonte: Cartilha do Participante da Redação do ENEM, INEP.</p>
    <h3>Referências internacionais</h3>
    <ul>
      <li><b>Singapura:</b> currículo explícito e progressivo, série a série. Liderou o PISA 2022 em matemática (575 pontos); 73% dos brasileiros ficaram abaixo do nível mínimo.</li>
      <li><b>Cambridge Lower Secondary:</b> Stages 7 a 9 (cerca de 11 a 14 anos), com prova Checkpoint no fim do Stage 9. A lista oficial de tópicos é restrita a escolas credenciadas.</li>
      <li><b>IB MYP:</b> oito grupos de disciplinas; nos anos 4 e 5 o aluno cursa pelo menos seis, incluindo língua e literatura, matemática, ciências e indivíduos e sociedades.</li>
    </ul>
    <h3>Como usamos isso no app</h3>
    <p>O diagnóstico compara com três réguas: 6º/7º ano, 9º ano e nível ENEM / referência mundial. À medida que acrescentarmos questões, cada matéria passa a ter uma estimativa mais precisa.</p>`;
}
