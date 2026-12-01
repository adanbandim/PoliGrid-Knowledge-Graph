// funcoes para simplificar o print na tela e agilizar processos
// separadas do KL principal para manter o código mais limpo e organizado

function imprimirLista(titulo, itens) {
  console.log(`\n${titulo}`);
  if (!itens || itens.length === 0) {
    console.log("Sem pré requisitos definido");
    return;
  }
  itens.forEach(item => console.log(`  - ${item}`));
}

export function mostrarRequisitos(grafo, materia) {
  imprimirLista(`Pré-requisitos de ${materia}`, grafo.consultarRequisitos(materia));
}

export function mostrarCoRequisitos(grafo, materia) {
  imprimirLista(`Co-requisitos de ${materia}`, grafo.consultarCoRequisitos(materia));
}

export function mostrarRoteiro(grafo, materia) {
  imprimirLista(`Roteiro para cursar ${materia}`, grafo.roteiroParaCursar(materia));
}

export function mostrarTrancamentos(grafo, materia, ciclo = null) {
  const sufixo = ciclo ? ` [${ciclo}]` : "";
  imprimirLista(`Trancadas por ${materia}${sufixo}`, grafo.cadeirasTrancadasPor(materia, ciclo));
}

export function mostrarPorPeriodo(grafo, periodo) {
  imprimirLista(`Matérias do ${periodo}º Período`, grafo.filtrarPorPeriodo(periodo));
}

export function mostrarPorCiclo(grafo, ciclo) {
  imprimirLista(`Matérias do Ciclo ${ciclo}`, grafo.filtrarPorCiclo(ciclo));
}