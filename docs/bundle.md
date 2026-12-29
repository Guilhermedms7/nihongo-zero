# Bundle inicial — análise e próximo passo

Medição (build de produção, 2026-12-29):

| Chunk | Tamanho | Gzip |
|---|---|---|
| `index` (inicial) | 3.041 kB | 741 kB |
| `audioManifest` (sob demanda) | 368 kB | 98 kB |
| `kanjiUnlock` (sob demanda) | 110 kB | 35 kB |
| Páginas lazy (lição, diálogo, kana, kanji, flashcards, ajustes) | 6–40 kB cada | — |

## Por que o chunk inicial é grande

Quase tudo são os **dados do curso**: `src/data/modules/` soma ~3,0 MB de
fonte (61 módulos) e é importado estaticamente por `src/data/modulesData.ts`,
que o `ProgressContext` usa para validar o progresso salvo
(`LESSON_BY_ID`/`MODULE_BY_ID`) e a `TrailPage` usa para listar a trilha.
Como o import é estático e síncrono, `manualChunks` só renomearia o arquivo —
o navegador continuaria baixando tudo na primeira tela.

As rotas fora da trilha já são lazy (`React.lazy` em `src/App.tsx`) e o
manifesto de áudio já carrega sob demanda; foi isso que reduziu o inicial de
3,61 MB para ~3,04 MB na revisão anterior.

## Próximo passo seguro (etapa própria)

Separar **metadados** de **conteúdo**:

1. Gerar um índice leve de módulos/lições (id, título, ícone, cor, ordem,
   ids de lição/diálogo, desbloqueios) a partir dos dados atuais, com teste
   garantindo que o índice bate com os módulos reais.
2. `ProgressContext` e `TrailPage` passam a usar só o índice.
3. `LessonPlayerPage`/`DialoguePage` carregam o módulo da rota com
   `import()` dinâmico por módulo (um chunk por módulo, ~50 kB cada).
4. Flashcards/SRS carregam vocabulário sob demanda (hoje ~560 kB de fonte).

Isso derrubaria o inicial para a casa de poucas centenas de kB, mas mexe no
carregamento do progresso salvo — o caminho mais sensível do app (migração,
sanitização, desbloqueios). Por isso fica como etapa própria, com testes de
migração antes/depois, em vez de entrar de carona numa correção pontual.

Enquanto isso, o custo prático é um download único de ~741 kB gzip na
primeira visita (cacheável); o áudio continua fora do bundle, em MP3
separados em `public/audio`.
