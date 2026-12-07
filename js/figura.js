// Matriz de cenários por métodos (Lam et al., 2012), AF1 do módulo VIS (FADVW, UAb), feita com D3 v7.9.2.
// Os dados estão em dados.js. Cada linha é um cenário de avaliação e cada coluna é um método;
// um ponto marca que os autores dão o método como exemplo nesse cenário.

const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const corGrupo = id => css(GRUPOS.find(g => g.id === id).cor);
const cenarioDe = id => CENARIOS.find(c => c.id === id);

const metodos = METODOS.map((m, j) => ({ ...m, j, n: m.usos.length }));
const nPartilhados = metodos.filter(m => m.n > 1).length;
const usos = metodos.flatMap(m => m.usos.map(u => ({ ...u, metodo: m.metodo, j: m.j })));

// Dimensões
const width = 740, labelW = 296, colW = 34, gapColunas = 14;
const rowH = 30, groupH = 28, gapGrupos = 12, raio = 7;
const xCol = j => labelW + colW * j + colW / 2 + (j >= nPartilhados ? gapColunas : 0);

const svg = d3.select("#chart").append("svg")
  .attr("width", "100%")
  .attr("role", "group")
  .attr("aria-label", "Matriz de cenários de avaliação por métodos. Cinco métodos aparecem como exemplo em dois a quatro cenários, três deles nos dois grupos de cenários, e cada cenário tem dois a quatro métodos dados como exemplo. A mesma informação está na tabela a seguir à figura.");

// Legenda, em duas linhas por cima da matriz
const legenda = svg.append("g").attr("class", "legend").attr("aria-hidden", "true").attr("transform", "translate(0,10)");
const itens = [
  { texto: "Exemplo dado pelos autores", desenho: g => {
      g.append("circle").attr("cx", 7).attr("r", raio - 1).attr("fill", corGrupo("proc"));
      g.append("circle").attr("cx", 23).attr("r", raio - 1).attr("fill", corGrupo("vis")); } },
  { texto: "Liga os cenários do mesmo método", desenho: g => {
      g.append("line").attr("class", "link").attr("x1", 8).attr("x2", 8).attr("y1", -9).attr("y2", 9); } }
];
itens.forEach((it, i) => {
  const g = legenda.append("g").attr("transform", `translate(0,${i * 22})`);
  it.desenho(g);
  g.append("text").attr("x", 38).attr("dominant-baseline", "central").text(it.texto);
});

// Títulos dos dois blocos de colunas
const yBlocos = 64;
[
  { linhas: ["Em vários cenários"], j0: 0, j1: nPartilhados - 1 },
  { linhas: ["Num só cenário"], j0: nPartilhados, j1: metodos.length - 1 }
].forEach(b => {
  const x0 = xCol(b.j0) - colW / 2 + 2, x1 = xCol(b.j1) + colW / 2 - 2;
  const t = svg.append("text").attr("x", x0).attr("y", yBlocos).attr("aria-hidden", "true");
  b.linhas.forEach((l, i) => t.append("tspan").attr("x", x0).attr("dy", i === 0 ? 0 : 16)
    .attr("class", i === 0 ? "col-group" : "col-group-sub").text(l));
  svg.append("line").attr("class", "rule").attr("x1", x0).attr("x2", x1).attr("y1", yBlocos + 10).attr("y2", yBlocos + 10);
});
const headerH = yBlocos + 18;

// Posição vertical de cada cenário, com um título por grupo
let y = headerH;
const yLinha = {};
const blocos = [];
GRUPOS.forEach((g, gi) => {
  const inicio = y;
  y += groupH;
  CENARIOS.filter(c => c.grupo === g.id).forEach(c => { yLinha[c.id] = y + rowH / 2; y += rowH; });
  blocos.push({ ...g, y0: inicio, y1: y });
  if (gi < GRUPOS.length - 1) y += gapGrupos;
});
const yFundo = y;

// Títulos dos grupos de cenários, com uma barra da cor do grupo à esquerda
blocos.forEach(b => {
  svg.append("rect").attr("x", 0).attr("y", b.y0 + 4).attr("width", 4).attr("height", b.y1 - b.y0 - 8)
    .attr("rx", 2).attr("fill", corGrupo(b.id));
  svg.append("text").attr("class", "group-title").attr("x", 12).attr("y", b.y0 + groupH / 2 + 2)
    .attr("dominant-baseline", "central").text(b.nome);
});

// Cenários: sigla e nome
const linha = svg.selectAll("g.row").data(CENARIOS).join("g").attr("class", "row")
  .attr("transform", c => `translate(0,${yLinha[c.id]})`);
linha.append("text").attr("class", "row-id").attr("x", 12).attr("dominant-baseline", "central").text(c => c.id);
linha.append("text").attr("class", "row-name").attr("x", 58).attr("dominant-baseline", "central").text(c => c.longo);

// Métodos, por baixo da matriz, rodados
const rotulos = svg.selectAll("text.col-label").data(metodos).join("text").attr("class", "col-label")
  .attr("aria-hidden", "true").attr("text-anchor", "end")
  .attr("transform", m => `translate(${xCol(m.j) + 5},${yFundo + 8}) rotate(-45)`)
  .text(m => m.metodo);
const fundoRotulos = d3.max(rotulos.nodes(), n => n.getComputedTextLength()) * Math.SQRT1_2;
svg.attr("viewBox", `0 0 ${width} ${Math.ceil(yFundo + 8 + fundoRotulos + 12)}`);

// Ligação vertical entre os cenários em que o mesmo método é dado como exemplo
svg.selectAll("line.link-m").data(metodos.filter(m => m.n > 1)).join("line")
  .attr("class", "link").attr("aria-hidden", "true")
  .attr("x1", m => xCol(m.j)).attr("x2", m => xCol(m.j))
  .attr("y1", m => d3.min(m.usos, u => yLinha[u.cenario]))
  .attr("y2", m => d3.max(m.usos, u => yLinha[u.cenario]));

// Pontos cinzentos nas células sem exemplo, para a grelha se ler
const vazias = metodos.flatMap(m => CENARIOS.filter(c => !m.usos.some(u => u.cenario === c.id)).map(c => ({ j: m.j, c: c.id })));
svg.selectAll("circle.empty-cell").data(vazias).join("circle").attr("class", "empty").attr("aria-hidden", "true")
  .attr("cx", d => xCol(d.j)).attr("cy", d => yLinha[d.c]).attr("r", 2.5);

// Dicas: o título original do parágrafo e a página
const tooltip = d3.select("#tooltip");
const textoDica = d => {
  const c = cenarioDe(d.cenario);
  return `<strong>${c.id}: ${c.longo}</strong><br>${d.metodo}: "${d.titulo}" (secção ${c.seccao}, p. ${c.pagina})`;
};
const mostrar = (x, y, html) => tooltip.style("opacity", 1).html(html)
  .style("left", (x + 12) + "px").style("top", (y + 12) + "px");
const esconder = () => tooltip.style("opacity", 0);

// Um clique num ponto marca-o e fixa a dica, como o foco do teclado; um segundo clique no mesmo
// ponto, ou a tecla Esc, desmarca-o e esconde a dica.
let fixado = null;     // o ponto marcado
let silenciado = null; // o ponto acabado de desmarcar, sem dica até o rato sair dele
const mostrarNoPonto = el => {
  const r = el.getBoundingClientRect();
  mostrar(r.left, r.bottom, textoDica(d3.select(el).datum()));
};
const repor = () => fixado ? mostrarNoPonto(fixado) : esconder();
const soltar = () => {
  if (fixado) d3.select(fixado).classed("selecionado", false);
  fixado = null;
  esconder();
};

// Um ponto por exemplo, da cor do grupo do cenário
svg.selectAll("circle.dot").data(usos).join("circle")
  .attr("class", "dot")
  .attr("cx", d => xCol(d.j)).attr("cy", d => yLinha[d.cenario]).attr("r", raio)
  .attr("fill", d => corGrupo(cenarioDe(d.cenario).grupo))
  .attr("stroke", css("--surface")).attr("stroke-width", 1.5)
  .attr("tabindex", 0).attr("role", "img").attr("aria-describedby", "tooltip")
  .attr("aria-label", d => `${d.metodo} em ${d.cenario}, ${cenarioDe(d.cenario).longo}: título dos autores "${d.titulo}"`)
  .on("mousemove", function (event, d) {
    // Com um ponto marcado, passar o rato nos outros não mostra a dica deles.
    if (!fixado && this !== silenciado) mostrar(event.clientX, event.clientY, textoDica(d));
  })
  .on("mouseleave", function () {
    if (this === silenciado) silenciado = null;
    repor();
  })
  .on("focus", function () { mostrarNoPonto(this); })
  .on("blur", repor)
  .on("click", function () {
    if (this === fixado) { soltar(); silenciado = this; return; }
    if (fixado) d3.select(fixado).classed("selecionado", false);
    fixado = this;
    silenciado = null;
    d3.select(this).classed("selecionado", true);
    mostrarNoPonto(this);
  });
// Esc: o ponto marcado com um clique perde também o foco, para não ficar com o anel do teclado;
// com o foco do teclado, só se esconde a dica e o foco fica onde está.
d3.select(document).on("keydown", event => {
  if (event.key !== "Escape") return;
  const el = fixado;
  soltar();
  if (el) el.blur();
});
// Um clique numa zona vazia, fora dos pontos, também desmarca o ponto e esconde a dica.
d3.select(document).on("click", event => {
  if (fixado && !event.target.closest("circle.dot")) soltar();
});
d3.select(window).on("scroll resize", () => { if (fixado) mostrarNoPonto(fixado); });

// A mesma informação numa tabela, só para leitores de ecrã
const tabela = d3.select("#tabela").append("table");
tabela.append("caption").text("Métodos que Lam et al. (2012) dão como exemplo em cada cenário de avaliação");
const cab = tabela.append("thead").append("tr");
cab.append("th").attr("scope", "col").text("Cenário");
metodos.forEach(m => cab.append("th").attr("scope", "col").text(m.metodo));
const corpo = tabela.append("tbody");
CENARIOS.forEach(c => {
  const tr = corpo.append("tr");
  tr.append("th").attr("scope", "row").text(`${c.id}, ${c.longo} (${GRUPOS.find(g => g.id === c.grupo).nome.toLowerCase()})`);
  metodos.forEach(m => tr.append("td").text(m.usos.some(u => u.cenario === c.id) ? "exemplo" : "não"));
});
