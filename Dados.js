// Todas as matérias da grade curricular de 
// engenharia da computação da poli
// tá grandinho aq, mas é só as matérias e dados com a mesma base para todos
// nao há necessidade de ler tudo 

export const materiasPoli = [
  // ----------------------- 1 Período
  {
    nome: "Cálculo 1",
    ciclo: "Básico",
    periodo: 1,
    preRequisitos: [],
    coRequisitos: []
  },

  {
    nome: "Introdução a Engenharia",
    ciclo: "Profissional",
    periodo: 1,
    preRequisitos: [],
    coRequisitos: []
  },

  { 
    nome:"Geometria Analítica",
    ciclo:"Básico",
    periodo:1,
    preRequisitos:[],
    coRequisitos: [],
  },

  { 
    nome:"Química",
    ciclo:"Básico",
    periodo:1,
    preRequisitos:[],
    coRequisitos: [],
  },

  { 
    nome:"Fundamentos da Programação",
    ciclo:"Profissional",
    periodo:1,
    preRequisitos:[],
    coRequisitos: [],
  },

  { 
    nome:"Sociologia",
    ciclo:"Básico",
    periodo:1,
    preRequisitos:[],
    coRequisitos: [],
  },

  { 
    nome:"Português Instrumental",
    ciclo:"Básico",
    periodo:1,
    preRequisitos:[],
    coRequisitos: [],
  },

  // ------------------ 2 período
  {
    nome: "Cálculo 2",
    ciclo: "Básico",
    periodo: 2,
    preRequisitos: ["Cálculo 1"],
    coRequisitos: []
  },

  { 
    nome:"Fundamentos da Mecânica",
    ciclo:"Básico",
    periodo:2,
    preRequisitos:["Cálculo 1"],
    coRequisitos: [],
  },

  { 
    nome:"Programação Imperativa",
    ciclo:"Profissional",
    periodo:2,
    preRequisitos:["Fundamentos da Programação"],
    coRequisitos: [],
  },

  { 
    nome:"Probabilidade e Estatística",
    ciclo:"Básico",
    periodo:2,
    preRequisitos:["Cálculo 1"],
    coRequisitos: ["Cálculo 2"],
  },

  { 
    nome:"Álgebra Linear",
    ciclo:"Básico",
    periodo:2,
    preRequisitos:["Geometria Analítica"],
    coRequisitos: [],
  },

  { 
    nome:"Expressão Gráfica",
    ciclo:"Básico",
    periodo:2,
    preRequisitos:[],
    coRequisitos: [],
  },

  // ------------------- 3 Período

  { 
    nome:"Linguagem de Programação Orientada a Objetos",
    ciclo:"Profissional",
    periodo:3,
    preRequisitos:["Programação Imperativa"],
    coRequisitos: [],
  },

  { 
    nome:"Lógica",
    ciclo:"Profissional",
    periodo:3,
    preRequisitos:[],
    coRequisitos: [],
  },

  { 
    nome:"Cálculo 3",
    ciclo:"Básico",
    periodo:3,
    preRequisitos:["Cálculo 2"],
    coRequisitos: [],
  },

  { 
    nome:"Cálculo Numérico",
    ciclo:"Básico",
    periodo:3,
    preRequisitos:["Fundamentos da Programação", "Cálculo 2"],
    coRequisitos: ["Cálculo 3"],
  },

  { 
    nome:"Fundamentos do Eletromagnetismo",
    ciclo:"Básico",
    periodo:3,
    preRequisitos:["Fundamentos da Mecânica"],
    coRequisitos: ["Cálculo 3"],
  },

  { 
    nome:"Materiais e Dispositivos Semicondutores",
    ciclo:"Profissional",
    periodo:3,
    preRequisitos:[],
    coRequisitos: ["Fundamentos do Eletromagnetismo"],
  },

  // 4 periodo --------------------------------------

  { 
    nome:"Algoritmos e Estrutura de Dados",
    ciclo:"Profissional",
    periodo:4,
    preRequisitos:["Linguagem de Programação Orientada a Objetos"],
    coRequisitos: [],
  },

  { 
    nome:"Matemática Discreta",
    ciclo:"Profissional",
    periodo:4,
    preRequisitos:["Lógica", "Cálculo 2"],
    coRequisitos: [],
  },

  { 
    nome:"Cálculo 4",
    ciclo:"Básico",
    periodo:4,
    preRequisitos:["Cálculo 3"],
    coRequisitos: [],
  },

  { 
    nome:"Laboratório de Física",
    ciclo:"Básico",
    periodo:4,
    preRequisitos:["Fundamentos da Mecânica"],
    coRequisitos: ["Fundamentos da Ondulatória"],
  },

  { 
    nome:"Fundamentos da Ondulatória",
    ciclo:"Básico",
    periodo:4,
    preRequisitos:["Fundamentos do Eletromagnetismo"],
    coRequisitos: [],
  },

  { 
    nome:"Circuitos Elétricos",
    ciclo:"Profissional",
    periodo:4,
    preRequisitos:["Fundamentos do Eletromagnetismo", "Cálculo 3"],
    coRequisitos: [],
  },

  { 
    nome:"Informática, Economia e Sociedade",
    ciclo:"Profissional",
    periodo:4,
    preRequisitos:[],
    coRequisitos: [],
  },

  // 5 Periodo ----------------------

  { 
    nome:"Engenharia de Software",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Algoritmos e Estrutura de Dados"],
    coRequisitos: [],
  },

  { 
    nome:"Teoria da Computação",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Algoritmos e Estrutura de Dados", "Matemática Discreta"],
    coRequisitos: [],
  },

  { 
    nome:"Teoria dos Grafos",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Algoritmos e Estrutura de Dados"],
    coRequisitos: [],
  },

  { 
    nome:"Sistemas de Multimídia",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Álgebra Linear"],
    coRequisitos: [],
  },

  { 
    nome:"Sinais e Sistemas",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Algoritmos e Estrutura de Dados"],
    coRequisitos: [],
  },

  { 
    nome:"Eletrônica para Computação",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Circuitos Elétricos"],
    coRequisitos: [],
  },

  { 
    nome:"Metodologia Científica",
    ciclo:"Profissional",
    periodo:5,
    preRequisitos:["Português Instrumental"],
    coRequisitos: [],
  },

  // 6 periodo --------------

  {  // faço o resto dps
    nome:"Análise e Projeto de Software",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:["Engenharia de Software"],
    coRequisitos: [],
  },

  { nome: "Inteligência Artificial",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:["Teoria da Computação"],
    coRequisitos: [],
  },

  { nome: "Sistemas de Comunicação",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:["Sinais e Sistemas"],
    coRequisitos: [],
  },

  { nome: "Organização de Computadores",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:[],
    coRequisitos: [],
  },

  { nome: "Eletrônica Digital",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:["Eletrônica para Computação", "Sinais e Sistemas"],
    coRequisitos: [],
  },

  { nome: "Construção de Compiladores",
    ciclo:"Profissional",
    periodo:6,
    preRequisitos:["Teoria da Computação"],
    coRequisitos: [],
  },

  // 7 periodo -----------------

  { nome: "Banco de Dados",
    ciclo:"Profissional",
    periodo:7,
    preRequisitos:["Teoria da Computação"],
    coRequisitos: [],
  },

  { nome: "Aprendizagem de Máquina",
    ciclo:"Profissional",
    periodo:7,
    preRequisitos:["Inteligência Artificial"],
    coRequisitos: [],
  },

  { nome: "Redes de Computadores I",
    ciclo:"Profissional",
    periodo:7,
    preRequisitos:["Probabilidade e Estatística", "Algoritmos e Estrutura de Dados"],
    coRequisitos: [],
  },

  { nome: "Sistemas Operacionais",
    ciclo:"Profissional",
    periodo:7,
    preRequisitos:["Eletrônica para Computação"],
    coRequisitos: ["Organização de Computadores"],
  },

  { nome: "Pesquisa Operacional",
    ciclo:"Profissional",
    periodo:7,
    preRequisitos:["Cálculo 3", "Cálculo Numérico"],
    coRequisitos: [],
  },

  // 8 periodo -----------------

  { nome: "Projeto de Eng. da Computação",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:["Aprendizagem de Máquina"],
    coRequisitos: ["Interface Humano-Computador", "Sistemas Embarcados"],
  },

  { nome: "Interface Humano-Computador",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:["Teoria da Computação"],
    coRequisitos: [],
  },

  { nome: "Controle de Processos",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:["Sinais e Sistemas"],
    coRequisitos: [],
  },

  { nome: "Redes de Computadores II",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:["Redes de Computadores I"],
    coRequisitos: [],
  },

  { nome: "Elementos de Robótica",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:["Inteligência Artificial", "Fundamentos do Eletromagnetismo"],
    coRequisitos: [],
  },

  { nome: "Sistemas Embarcados",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:[],
    coRequisitos: [],
  },

  { nome: "Projeto Final de Curso",
    ciclo:"Profissional",
    periodo:8,
    preRequisitos:[],
    coRequisitos: [],
  },

  // 9 e ultimo periodo ------------

  { nome: "Gestão de TIC e Empreendedorismo",
    ciclo:"Profissional",
    periodo:9,
    preRequisitos:[],
    coRequisitos: [],
  },

  { nome: "Automação Industrial",
    ciclo:"Profissional",
    periodo:9,
    preRequisitos:["Sistemas Embarcados"],
    coRequisitos: [],
  },

  // 10 periodo é mais eletivas e afins, tal qual o 9

];
