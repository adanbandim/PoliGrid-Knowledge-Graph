import { materiasPoli } from './Dados.js';
import { KnowledgeGraph } from './knowledge.js';
import {
  mostrarRequisitos,
  mostrarCoRequisitos,
  mostrarRoteiro,
  mostrarTrancamentos,
  mostrarPorPeriodo
} from './Display.js';

const poliGrid = new KnowledgeGraph();
poliGrid.carregarBase(materiasPoli);

console.log(`Grafo carregado: ${poliGrid.nodes.size} matérias.`);

//  Consultas diretas 
mostrarRequisitos(poliGrid, "Teoria da Computação");
mostrarCoRequisitos(poliGrid, "Sistemas Operacionais");

//  Travessia BFS 
mostrarRoteiro(poliGrid, "Lógica");
mostrarRoteiro(poliGrid, "Circuitos Elétricos");
mostrarTrancamentos(poliGrid, "Fundamentos da Mecânica");


//  Filtro por metadado
mostrarPorPeriodo(poliGrid, 5);

//  Demonstração de add e remover
poliGrid.adicionarNo("Tópicos em Grafos", "Profissional", 9, ["Teoria dos Grafos"]);
mostrarRequisitos(poliGrid, "Tópicos em Grafos");

poliGrid.removerRelacao("Tópicos em Grafos", "PRECISA_DE", "Teoria dos Grafos");
mostrarRequisitos(poliGrid, "Tópicos em Grafos");

poliGrid.removerNo("Tópicos em Grafos");
console.log(`\nApós remover matéria de teste: ${poliGrid.nodes.size} matérias.`);