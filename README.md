# 🌸 Nihongo Zero — Japonês do Absoluto Zero

Aplicação web **100% estática, gratuita e sem backend** para ensinar Japonês do Absoluto Zero para falantes de Português Brasileiro, pronta para deploy gratuito no **Cloudflare Pages**. A trilha é um **N5 forte** (33 módulos): núcleo gramatical completo, ~85% do vocabulário de conteúdo do exame e kanji de reconhecimento — sem prometer "N5 completo" (ver [`docs/mapa-n5.md`](docs/mapa-n5.md)). A Unidade N4 está em desenvolvimento em branch própria (PR empilhado).

## ✨ Funcionalidades Principais

- **Trilha Guiada em 33 Módulos (99 lições + 33 mini-diálogos, 129 trocas de conversa):**
  1. *Boas-vindas ao Japonês & Primeiros Sons* (Hiragana/Katakana/Kanji em 1 min, Vogais, Linha K e cumprimentos).
  2. *Quem Sou Eu & Peças de Lego* (Novos Hiraganas, `Watashi wa ... desu`, partículas `は` e `か`).
  3. *Katakana Descomplicado & Pedidos* (Palavras estrangeiras como `コーヒー`, `ゲーム`, `テレビ`, `ホテル`, `これ/それ` e `... ください`).
  4. *Primeiras Ações & Números* (Números 1–10, verbos `-masu` sem conjugação por pessoa e partícula `を`).
  5. *Lugares, Direção & Transporte* (partículas `に`/`へ` de destino, `どこ/ここ/そこ/あそこ`, `で` de transporte e de local da ação).
  6. *Tempo, Adjetivos & Passado* (horas e dias da semana, adjetivos `い`/`な`, passado educado `-ました`).
  7. *Casa, Família & Onde as Coisas Estão* (existência `あります`/`います`, posições `うえ`/`した`/`まえ`/`うしろ` com `の`, família e `これ`/`それ`/`あれ` completo).
  8. *Pedidos, Permissão & Vontades* (forma `て` + `ください`, permissão `〜てもいいですか`, contadores `ひとつ`〜`よっつ`, vontade `〜たい` e negação `〜ません`).
  9. *Gostos, Habilidades & Comparações* (partícula `が` com `すき`/`きらい`/`だいすき`, `じょうず`/`へた`/`できます`, comparações com `より`/`いちばん`/`どちら`).
  10. *Rotina, Convites & Clima* (frequência `まいにち`/`いつも`/`ときどき`, convites `〜ませんか`/`〜ましょう`, tempo e estações `はる`/`なつ`/`あき`/`ふゆ`).
  11. *Corpo, Saúde & Cuidados* (partes do corpo, `[parte]がいたいです`, `びょういん`/`いしゃ`/`くすり`, `ねつがあります`, `おだいじに`).
  12. *Compras, Roupas & Cores* (cores com `[cor]の[peça]`, roupas e tamanho, experimentar com `〜てみてもいいですか`, razões com `から`).
  13. *Dinheiro, Preços & Ienes* (números grandes `ひゃく`/`せん`/`まん` com mudanças sonoras, preços em `えん`, total com `ぜんぶで`, troco, cartão × dinheiro vivo, liquidação `セール`/`はんがく`/`ただ`).
  14. *Trabalho, Estudos & Planos* (`しごと`/`かいしゃ`/`アルバイト`, ação em curso e estado com `〜ています`, planos com `つもり`, `いそがしい` × `ひま` e `やすみ`).
  15. *Sequência & Rotina* (`〜てから`, `〜まえに`, `〜あとで`, `〜たり〜たりします`, demonstrativos `この・その・あの・どの・どれ`, `と` de companhia, `から〜まで`, `ごろ` e o "mas" com `けど`・`が`・`でも`).
  16. *Experiências & Conselhos* (`〜たことがあります`, `まだ〜ていません`, `〜たほうがいい`/`〜ないほうがいい`, `いくつ` e `なんがつ`).
  17. *Forma ない: Regras & Obrigações* (conjugação como sistema: Grupo 1/godan, Grupo 2/ichidan e Grupo 3/irregulares, na convenção dos livros — dicionário, `ない`, `て` e `た` por regra; `〜ないでください`, `〜てはいけません`, `〜なければなりません`, `〜なくてもいいです`).
  18. *Dar, Receber & Favores* (`あげます`/`もらいます`/`くれます`, favores com forma `て`, família humilde `はは・ちち・あね・あに`, aniversário com `おめでとう` e `どうぞ`).
  19. *Viagem & Hotel* (reserva para `とうきょう`, check-in, `こちら・そちら・あちら`, quarto lido dígito a dígito com `まる`, contador de noites, aeroporto, `つぎ` e baldeação).
  20. *Opiniões, Potencial & Marco de Etapa* (`〜と思います`, `〜といいます`, `〜ことができます`, `〜でしょう` e celebração de etapa — a formatura é só no módulo 33).
  21. *Desejos, Limites & Quantidades* (`〜がほしい`, `〜だけ`/`〜しか〜ない`, `あまり`/`ぜんぜん`, `ぐらい`/`ずつ`, contadores de pessoas/minutos/vezes).
  22. *Tempo, Motivos & Companhia* (`〜とき`, `〜ながら`, `どうして〜からです`, `〜や〜など`, finalidade `〜に行きます`).
  23. *Adjetivos Completos & Indefinidos* (passado/negativo de adjetivos, `〜くなります`/`〜になります`, `なにか`/`だれも〜ない`).
  24–32. *Vocabulário temático com reciclagem da gramática* (comida, casa, cidade, escola/trabalho, natureza, saúde, pessoas, lazer/cultura, calendário/contadores — cerca de 45 cartões novos por módulo, praticados nas estruturas dos módulos 1–23).
  33. *Revisão & Simulado honesto* (conteúdo final assumido — conectores incl. `だから`, frequência e despedidas —, revisão guiada, simulado de 10 questões com 4 alternativas e tempo sugerido, e diálogo de formatura).
- **828 cartões de vocabulário** desbloqueados ao longo da trilha, com notas em português. Nem todos são "palavras de conteúdo": são 682 de conteúdo, 36 padrões gramaticais, 16 partículas, 62 números/contadores e 32 formas prontas (contagem e baldes em [`docs/mapa-n5.md`](docs/mapa-n5.md)).
- **Apoio Inteligente de Romaji, com ocultação progressiva:** o romaji some sozinho das palavras formadas só por kana já dominados (modo inteligente), pode ficar sempre visível ou só aparecer ao clicar (modo Nunca) — para a leitura em kana virar hábito, não muleta.
- **Áudio Nativo Gratuito (`ja-JP`):** Áudios pré-gerados + Web Speech API com reprodução em velocidade normal (`1.0x`) e lenta (`0.65x`), mais aviso amigável de fallback. Conteúdo sem arquivo de áudio (por exemplo, texto novo ainda não incluído no manifesto) usa a voz `ja-JP` do navegador automaticamente — ver [Áudio: fallback e geração](#-áudio-fallback-e-geração).
- **Tabela Kana Completa:** 92 caracteres básicos (46 Hiragana + 46 Katakana) com som, mnemônicos visuais em português e palavra de exemplo — **mais o kana avançado**: dakuten/handakuten (`が ざ だ ば ぱ...`), combinações yōon (`きゃ しゃ ちゃ...`) e os sons especiais `っ`, `ー` e vogais longas.
- **Kanji:** 126 no total — os 103 da lista padrão do N5 e 23 extras úteis fora das listas (marcados como extra) — com leituras on/kun, mnemônico, palavra de exemplo com áudio e quiz de reconhecimento. É apresentação para **reconhecimento**; a trilha ensina e cobra em kana.
- **514 exercícios** (226 de múltipla escolha, 98 de escuta, 104 de construtor de frases em blocos e 86 de digitação/produção em kana ou romaji) — com alternativas **embaralhadas** a cada entrada na lição (a resposta certa não mora sempre na primeira opção), romaji/tradução ocultos por padrão com revelar por clique, feedback explicativo e chat simulado nos diálogos.
- **Flashcards com Repetição Espaçada (SRS):** cada cartão é agendado (estilo SM-2 simplificado) conforme sua avaliação — *Errei / Difícil / Bom / Fácil* — com fila de vencidos, estatísticas, meta diária de revisões e XP sem farm. Progresso antigo é migrado automaticamente.
- **Conquistas:** marcos de lições, kana, ofensiva, revisões e XP na página de configurações.
- **Persistência Local + Backup JSON:** Salva progresso, XP, ofensiva diária, Kanas dominados e agendamento SRS no `localStorage`, com exportação e importação em `.json` (com sanitização dos dados importados).

## 🚀 Como Rodar Localmente

```bash
npm install
npm run dev
```

## 🧪 Testes e Validação de Conteúdo

```bash
npm test          # testes unitários (SRS, ofensiva, migração de progresso) + validação
npm run validate  # só a validação de conteúdo (ids referenciados, exercícios, diálogos)
npm run build     # type-check + build de produção
```

A validação de conteúdo garante que lições, kana, vocabulário, exercícios e diálogos não tenham referências quebradas nem opções corretas duplicadas — e que a **progressão pedagógica** se sustente: todo kana desbloqueado foi apresentado em `kana-intro` na mesma lição ou antes (sem desbloqueios fantasma ou duplicados), os 92 kana básicos são apresentados até o fim da trilha e cada palavra é desbloqueada exatamente na lição declarada. Rode antes de adicionar conteúdo novo. O CI (GitHub Actions) executa validação, testes e build a cada push/PR.

## 🔊 Áudio: fallback e geração

O áudio tem duas camadas, nesta ordem:

1. **MP3 pré-gerado:** se o texto está em `src/data/audioManifest.ts`, o app toca o arquivo correspondente de `public/audio/` (velocidades `1.0x` e `0.65x`).
2. **Fallback Web Speech:** se o texto não está no manifesto — conteúdo novo, por exemplo —, o app usa a voz `ja-JP` do navegador automaticamente, com aviso amigável quando nenhuma voz japonesa está disponível. A qualidade desse fallback varia por aparelho/navegador; nada quebra sem o MP3.

Para gerar os MP3 que faltam depois de adicionar conteúdo:

```bash
node scripts/generate-audio.cjs
```

O script coleta os textos de kana, kanji (pela leitura em kana), vocabulário e todos os módulos em `src/data/modules/`, baixa só os áudios que ainda não existem em `public/audio/` e reescreve `src/data/audioManifest.ts`. Precisa de rede. Depois de rodar, confira o diff e versione os MP3 novos junto com o manifesto atualizado.

## ☁️ Deploy no Cloudflare Pages

1. Conecte o repositório no **Cloudflare Pages** (ou faça upload direto da pasta `dist`).
2. Configure o build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. O arquivo `public/_redirects` (`/* /index.html 200`) é copiado automaticamente para `dist/_redirects`, garantindo suporte total às rotas SPA do React Router sem erro 404.

## 🎯 Cobertura do JLPT N5 — sem selo exagerado

A trilha cobre a gramática da lista padrão do N5 e apresenta 828 cartões (682 palavras de conteúdo — o exame cobra cerca de 800 palavras, então o vocabulário de conteúdo é o ponto mais fino da cobertura) e 126 kanji para reconhecimento (103 do N5 + 23 extras). Limites ditos com todas as letras: a leitura em kanji misto do exame aqui é **reconhecimento** na página de kanji, não leitura cobrada em texto; o simulado do módulo 33 **não é oficial** nem cronometrado pelo app (10 questões, tempo sugerido, contagem da primeira tentativa por você); e nenhuma lista de vocabulário/kanji é oficial do JLPT. O mapa detalhado — coberto, parcial e faltando — vive em [`docs/mapa-n5.md`](docs/mapa-n5.md).

