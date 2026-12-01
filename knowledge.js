export class KnowledgeGraph {
  constructor() {
    this.nodes = new Map();
  }
  // carrega a base de dados inicial
  carregarBase(listaMaterias) {
    listaMaterias.forEach(m => {
      if (m.nome) this.adicionarNo(m.nome, m.ciclo, m.periodo);
    });

    listaMaterias.forEach(m => {
      if (!m.nome) return;
      m.preRequisitos.forEach(req => this.adicionarRelacao(m.nome, "PRECISA_DE", req));
      m.coRequisitos.forEach(coReq => this.adicionarRelacao(m.nome, "CO_REQUISITO", coReq));
    });
  }

  // operações de adição e remoção de nós e arestas (relacionamentos)
  adicionarNo(nome, ciclo, periodo, preRequisitos = [], coRequisitos = []) {
    if (!this.nodes.has(nome)) {
      this.nodes.set(nome, {
        nome,
        ciclo,
        periodo,
        outgoing: [], // Arestas que saem deste nó (dependências)
        incoming: []  // Arestas que chegam neste nó (quem depende dele)
      });
    }

    preRequisitos.forEach(req => this.adicionarRelacao(nome, "PRECISA_DE", req));
    coRequisitos.forEach(coReq => this.adicionarRelacao(nome, "CO_REQUISITO", coReq));
  }

  // Remove o vértice e varre os vizinhos para eliminar arestas órfãs
  removerNo(nome) {
    const no = this.nodes.get(nome);
    if (!no) return false;

    no.outgoing.forEach(aresta => {
      const alvo = this.nodes.get(aresta.destino);
      if (alvo) alvo.incoming = alvo.incoming.filter(a => a.origem !== nome);
    });

    no.incoming.forEach(aresta => {
      const origem = this.nodes.get(aresta.origem);
      if (origem) origem.outgoing = origem.outgoing.filter(a => a.destino !== nome);
    });

    return this.nodes.delete(nome);
  }

  adicionarRelacao(origem, tipoRelacao, destino) {
    const noOrigem = this.nodes.get(origem);
    const noDestino = this.nodes.get(destino);
    if (!noOrigem || !noDestino) return false;

    // Evita duplicidade caso a mesma relação seja inserida duas vezes
    const jaExiste = noOrigem.outgoing.some(
      a => a.relacao === tipoRelacao && a.destino === destino
    );
    if (jaExiste) return false;

    noOrigem.outgoing.push({ relacao: tipoRelacao, destino });
    noDestino.incoming.push({ relacao: tipoRelacao, origem });
    return true;
  }

  removerRelacao(origem, tipoRelacao, destino) {
    const noOrigem = this.nodes.get(origem);
    const noDestino = this.nodes.get(destino);
    if (!noOrigem || !noDestino) return false;

    noOrigem.outgoing = noOrigem.outgoing.filter(
      a => !(a.relacao === tipoRelacao && a.destino === destino)
    );
    noDestino.incoming = noDestino.incoming.filter(
      a => !(a.relacao === tipoRelacao && a.origem === origem)
    );
    return true;
  }

  // consulta e filtragem de dados
 
  consultarNo(nome) {
    return this.nodes.get(nome) || null;
  }

  consultarRequisitos(nome) {
    const no = this.nodes.get(nome);
    if (!no) return [];
    return no.outgoing
      .filter(a => a.relacao === "PRECISA_DE")
      .map(a => a.destino);
  }

  consultarCoRequisitos(nome) {
    const no = this.nodes.get(nome);
    if (!no) return [];
    return no.outgoing
      .filter(a => a.relacao === "CO_REQUISITO")
      .map(a => a.destino);
  }

  filtrarPorCiclo(ciclo) {
    const resultado = [];
    for (const no of this.nodes.values()) {
      if (no.ciclo.toLowerCase() === ciclo.toLowerCase()) {
        resultado.push(no);
      }
    }
    return resultado
      .sort((a, b) => a.periodo - b.periodo)
      .map(m => `${m.periodo}º Período: ${m.nome}`);
  }

  filtrarPorPeriodo(periodo) {
    const resultado = [];
    for (const no of this.nodes.values()) {
      if (no.periodo === periodo) {
        resultado.push(`${no.nome} (${no.ciclo})`);
      }
    }
    return resultado;
  }


  // bfs de travessia para encontrar todos os pré-requisitos e co-requisitos de uma matéria
 
  
  // BFS Direcional (outgoing): Traça toda a árvore de dependências até o 1º período,
  // incluindo pré-requisitos e co-requisitos necessários na trilha
  roteiroParaCursar(nome) {
    if (!this.nodes.has(nome)) return [];

    const visitados = new Set([nome]);
    const fila = [nome];
    const dependencias = [];

    while (fila.length > 0) {
      const atual = fila.shift();
      const no = this.nodes.get(atual);

      for (const aresta of no.outgoing) {
        if (!visitados.has(aresta.destino)) {
          visitados.add(aresta.destino);
          const noDestino = this.nodes.get(aresta.destino);
          dependencias.push({
            nome: noDestino.nome,
            periodo: noDestino.periodo,
            tipo: aresta.relacao === "CO_REQUISITO" ? "Co-requisito" : "Pré-requisito"
          });
          fila.push(aresta.destino);
        }
      }
    }

    return dependencias
      .sort((a, b) => a.periodo - b.periodo)
      .map(m => `${m.periodo}º Período: ${m.nome} [${m.tipo}]`);
  }

  // BFS Reverso (incoming): Mostra o efeito dominó se reprovar na matéria.
  // Aceita filtro opcional de ciclo ("Básico" ou "Profissional").
  cadeirasTrancadasPor(nome, filtroCiclo = null) {
    if (!this.nodes.has(nome)) return [];

    const visitados = new Set([nome]);
    const fila = [nome];
    const bloqueadas = [];

    while (fila.length > 0) {
      const atual = fila.shift();
      const no = this.nodes.get(atual);

      for (const aresta of no.incoming) {
        if (!visitados.has(aresta.origem)) {
          visitados.add(aresta.origem);
          const noBloqueado = this.nodes.get(aresta.origem);
          bloqueadas.push({
            nome: noBloqueado.nome,
            periodo: noBloqueado.periodo,
            ciclo: noBloqueado.ciclo,
            vinculo: aresta.relacao === "CO_REQUISITO" ? "Trava Co-requisito" : "Trava Pré-requisito"
          });
          fila.push(aresta.origem);
        }
      }
    }

    return bloqueadas
      .filter(m => !filtroCiclo || m.ciclo.toLowerCase() === filtroCiclo.toLowerCase())
      .sort((a, b) => a.periodo - b.periodo)
      .map(m => `${m.periodo}º Período: ${m.nome} (${m.ciclo}) -> [${m.vinculo}]`);
  }
}