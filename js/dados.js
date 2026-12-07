// Métodos que Lam et al. (2012) dão como exemplo em cada cenário de avaliação.
// Regra de extração: os métodos são os títulos dos parágrafos das secções 6.1.3 a 6.7.3
// ("Methods and Examples", pp. 1525-1531 da versão publicada), traduzidos.
// Três títulos juntam dois métodos e contam nas duas colunas.
// "Análise de registos" junta "Log analysis" (CDA) e "Field logs" (UP).
// "Num só cenário" refere-se ao título do parágrafo: o texto menciona alguns destes métodos
// noutros cenários, como o teste de usabilidade na VDAR (p. 1527) e o estudo de caso na UE (p. 1530).

const CENARIOS = [
  { id: "UWP",  longo: "Ambientes e práticas de trabalho",    grupo: "proc", seccao: "6.1.3", pagina: 1525 },
  { id: "VDAR", longo: "Análise visual e raciocínio",         grupo: "proc", seccao: "6.2.3", pagina: 1526 },
  { id: "CTV",  longo: "Comunicação através da visualização", grupo: "proc", seccao: "6.3.3", pagina: 1527 },
  { id: "CDA",  longo: "Análise colaborativa",                grupo: "proc", seccao: "6.4.3", pagina: 1528 },
  { id: "UP",   longo: "Desempenho dos utilizadores",         grupo: "vis",  seccao: "6.5.3", pagina: 1529 },
  { id: "UE",   longo: "Experiência dos utilizadores",        grupo: "vis",  seccao: "6.6.3", pagina: 1530 },
  { id: "VA",   longo: "Algoritmos de visualização",          grupo: "vis",  seccao: "6.7.3", pagina: 1531 }
];

// Os dois grupos de cenários (p. 1520)
const GRUPOS = [
  { id: "proc", nome: "O processo de análise", cor: "--series-2" },
  { id: "vis",  nome: "A visualização em si",  cor: "--series-1" }
];

// Ordem das colunas: primeiro os métodos dados como exemplo em vários cenários, depois os de
// um só cenário, pela ordem dos cenários.
const METODOS = [
  { metodo: "Experiência controlada", usos: [
      { cenario: "VDAR", titulo: "Controlled experiment" },
      { cenario: "CTV",  titulo: "Controlled experiments" },
      { cenario: "UP",   titulo: "Controlled experiments" } ] },
  { metodo: "Observação de campo", usos: [
      { cenario: "UWP", titulo: "Field observation" },
      { cenario: "CTV", titulo: "Field observation and interviews" },
      { cenario: "CDA", titulo: "Field or laboratory observation" },
      { cenario: "UE",  titulo: "Field observation" } ] },
  { metodo: "Análise de registos", usos: [
      { cenario: "CDA", titulo: "Log analysis" },
      { cenario: "UP",  titulo: "Field logs" } ] },
  { metodo: "Observação em laboratório", usos: [
      { cenario: "UWP",  titulo: "Laboratory observation" },
      { cenario: "VDAR", titulo: "Laboratory observation and interviews" },
      { cenario: "CDA",  titulo: "Field or laboratory observation" } ] },
  { metodo: "Entrevistas", usos: [
      { cenario: "UWP",  titulo: "Interviews" },
      { cenario: "VDAR", titulo: "Laboratory observation and interviews" },
      { cenario: "CTV",  titulo: "Field observation and interviews" } ] },
  { metodo: "Estudo de caso",              usos: [ { cenario: "VDAR", titulo: "Case studies" } ] },
  { metodo: "Avaliação heurística",        usos: [ { cenario: "CDA",  titulo: "Heuristic evaluation" } ] },
  { metodo: "Teste de usabilidade",        usos: [ { cenario: "UE",   titulo: "Usability test" } ] },
  { metodo: "Questionário em laboratório", usos: [ { cenario: "UE",   titulo: "Laboratory questionnaire" } ] },
  { metodo: "Avaliação informal",          usos: [ { cenario: "UE",   titulo: "Informal evaluation" } ] },
  { metodo: "Qualidade da visualização",   usos: [ { cenario: "VA",   titulo: "Visualization quality assessment" } ] },
  { metodo: "Desempenho do algoritmo",     usos: [ { cenario: "VA",   titulo: "Algorithmic performance" } ] }
];
