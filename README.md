# PoliGrid-Knowledge-Graph

Implementação em JavaScript de um **Knowledge Graph** (Grafo de Conhecimento) aplicado à matriz curricular do curso de Engenharia da Computação da Escola Politécnica de Pernambuco (**POLI – UPE**).

O projeto modela 52 disciplinas como vértices dotados de propriedades (`nome`, `ciclo` e `periodo`) e suas dependências acadêmicas como arestas direcionadas (`PRECISA_DE` e `CO_REQUISITO`), permitindo consultas estruturais, operações CRUD e travessias para planejamento curricular.

## Estrutura do Projeto

```text
├── Dados.js        # Base de conhecimento com 52 disciplinas (1º ao 9º período)
├── knowledge.js    # Classe KnowledgeGraph (CRUD, filtros e algoritmos BFS)
├── Display.js      # Funções auxiliares de formatação e saída no console
├── Main.js         # Script principal com exemplos de carregamento e consultas
└── package.json    # Configuração de módulos ES ("type": "module")

```
A execução e teste de funções como mostrar requisitos, matérias, relacionamentos e afins estão no Main.js com prévias de funções já definidas.
