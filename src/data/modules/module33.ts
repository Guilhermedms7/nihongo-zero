import { Module } from '../../types';

// Módulo final: revisão guiada (L1–L2) + simulado honesto (L3).
// Decisões de desenho:
// - Conectores, frequência e despedidas são conteúdo final NOVO do N5,
//   assumidos como tal: ensinados em teoria curta + vocab-intro e praticados
//   com feedback antes de aparecerem misturados. Nada é cobrado antes de
//   ser apresentado. だから entra na teoria da L1 (deriva de だ + から,
//   já conhecidos); não há id de vocabulário para ele.
// - O simulado são as 10 questões finais da L3 (as 2 primeiras da lição são
//   prática guiada das despedidas e não contam). O app não impõe cronômetro,
//   nota nem limite de replay/repetição, então as regras (tempo sugerido,
//   listening uma vez, vale a primeira tentativa) estão escritas na teoria
//   que abre o simulado, e a autoavaliação por faixas fecha a lição.
// - Questões de escolha com 4 alternativas; labels sem romaji embutido,
//   highlight sem romaji e sem a resposta, áudio só em kana.
// - A formatura acontece uma única vez: no diálogo deste módulo.
export const MODULE_33: Module = {
  id: 'mod-33',
  number: 33,
  title: 'Revisão Final & Simulado N5',
  subtitle: 'Revisão guiada da trilha inteira, conteúdo final assumido e um simulado honesto',
  description: 'O módulo final, com os papéis ditos com todas as letras: duas lições de revisão guiada que misturam a gramática dos Módulos 1–23, o vocabulário temático dos Módulos 24–31 e os contadores, ensinando antes — como conteúdo final assumido, não como revisão disfarçada — os conectores (まず・つぎに・それから・そして・でも・しかし・だから), a frequência e o tempo próximo (たいてい・よく・たまに・すぐに・もうすぐ・さいきん) e as despedidas (おつかれさまでした・おせわになりました・これからもよろしくおねがいします・がんばってください・きをつけて・またあいましょう). A terceira lição traz um simulado de 10 questões com 4 alternativas, tempo sugerido e contagem da primeira tentativa, autoavaliação por faixas de prontidão e o mapa do que revisar — sem nota oficial prometida. O diálogo final é a formatura na escola em Osaka, a única conclusão da trilha.',
  iconName: 'GraduationCap',
  accentColor: 'slate',
  lessons: [
    {
      id: 'm33-l1',
      moduleId: 'mod-33',
      order: 1,
      title: 'Revisão Guiada I: Frases, Partículas & Conectores',
      subtitle: 'Conteúdo final ensinado primeiro; depois, a base da trilha misturada com estratégia de leitura',
      estimatedMinutes: 16,
      xpReward: 200,
      unlockedKanaIds: [],
      unlockedVocabIds: ['v-mazu', 'v-tsugini', 'v-sorekara', 'v-soshite', 'v-shikashi', 'v-dakara'],
      steps: [
        {
          id: 'm33-l1-s1',
          type: 'theory',
          title: 'Revisão final, sem fingir que é prova',
          subtitle: 'Como este módulo funciona — e o que é conteúdo novo, dito com todas as letras',
          paragraphs: [
            'Este módulo tem três lições com papéis diferentes. Nas Lições 1 e 2, você faz uma revisão guiada da trilha inteira: cada exercício mistura pontos de vários módulos, e o feedback explica a estratégia, não só a resposta. Na Lição 3, depois de praticar as despedidas, vem um simulado de 10 questões para você contar os acertos da primeira tentativa. É essa contagem — e só ela — que mede prontidão aqui.',
            'Honestidade sobre o formato: o simulado da Lição 3 é cronometrado pelo app (45 segundos por questão) e o placar conta a primeira tentativa, mas continua sendo amostra de estudo — sem nota oficial prometida. Em troca, nada aqui finge ser o que não é: sem nota oficial prometida e sem chamar de “revisão” o que você ainda não viu.',
            'E há conteúdo novo, assumido como conteúdo final: os conectores desta lição, a frequência da Lição 2 e as despedidas da Lição 3. Eles são vocabulário do N5 que faltava fechar, então são ensinados primeiro, praticados com feedback e só depois aparecem misturados. Nada é cobrado antes de ser apresentado. Na prova de verdade, lembre: vocabulário em 20 minutos, gramática e leitura em 40, listening em 30, textos com kanji básicos misturados ao kana — aqui os textos são só em kana, então a página de kanji do app faz parte da sua revisão final.'
          ],
          tipBox: {
            title: 'O combinado deste módulo',
            text: 'Lições 1–2: revisão guiada (pode errar, o feedback ensina). Lição 3: simulado de 10 questões contadas na primeira tentativa, com tempo sugerido. Conteúdo novo é ensinado antes de ser cobrado — sempre.'
          }
        },
        {
          id: 'm33-l1-s2',
          type: 'vocab-intro',
          title: 'Conteúdo final: os conectores',
          introText: 'Toque em cada conector novo. Eles organizam qualquer texto: sequência, adição e virada:',
          vocabIds: ['v-mazu', 'v-tsugini', 'v-sorekara', 'v-soshite', 'v-demo', 'v-shikashi']
        },
        {
          id: 'm33-l1-s1-parte2',
          type: 'theory',
          title: 'Conectores: as placas do texto',
          subtitle: 'Sequência, adição, virada — e o だから da consequência',
          paragraphs: [
            'Pense nos conectores como placas que anunciam a frase seguinte. Sequência: まず (mazu = primeiro), つぎに (tsugini = em seguida) e それから (sorekara = depois disso). Adição: そして (soshite = e então, e também), que soma sem marcar tanto a ordem. Virada: でも (demo = mas) na conversa e しかし (shikashi = porém) no texto escrito — é o しかし que aparece nos textos da prova.',
            'Falta a placa da consequência: だから (dakara = por isso, então). Ela nasce de peças suas — o だ da forma simples mais o から de motivo: あめです。だから、うちにいます (Ame desu. Dakara, uchi ni imasu = Está chovendo. Por isso, fico em casa). Repare no contraste: しかし vira a direção (chuva, porém saio); だから segue a lógica (chuva, por isso fico). Trocar um pelo outro inverte o sentido do texto inteiro.',
            'Estratégia de leitura para esta lição e para a prova: leia a pergunta primeiro e saiba o que procurar. Depois leia o texto inteiro — ele é curto — marcando conectores, números e o verbo no fim de cada frase, com tempo e negação. A resposta costuma morar depois da placa de virada ou de consequência, e as alternativas erradas repetem a primeira metade do texto ou negam a segunda. Elimine o que contradiz o texto antes de escolher.'
          ],
          tipBox: {
            title: 'As quatro placas',
            text: 'Sequência: まず → つぎに → それから. Adição: そして. Virada: でも (conversa) × しかし (texto). Consequência: だから (por isso). Pergunte sempre: a frase seguinte continua, vira ou conclui a anterior?'
          },
          examples: [
            {
              jp: 'まず、かお を あらいます。つぎに、あさごはん を たべます。それから、がっこう へ いきます。',
              romaji: 'Mazu, kao o araimasu. Tsugini, asa-gohan o tabemasu. Sorekara, gakkou e ikimasu.',
              pt: 'Primeiro, lavo o rosto. Em seguida, tomo café da manhã. Depois disso, vou para a escola.'
            },
            {
              jp: 'きょう は あめ です。しかし、がっこう へ いきます。',
              romaji: 'Kyou wa ame desu. Shikashi, gakkou e ikimasu.',
              pt: 'Hoje está chovendo. Porém, vou para a escola.'
            },
            {
              jp: 'きょう は あめ です。だから、うち に います。',
              romaji: 'Kyou wa ame desu. Dakara, uchi ni imasu.',
              pt: 'Hoje está chovendo. Por isso, fico em casa.'
            }
          ]
        },
        {
          id: 'm33-l1-s3',
          type: 'exercise',
          title: 'Revisão guiada: a manhã em ordem (leitura)',
          exercise: {
            id: 'ex-m33-l1-1',
            type: 'multiple-choice',
            prompt: 'Leia o texto. O que a pessoa faz depois do café da manhã?',
            highlightJp: 'わたし は まいあさ ろくじ に おきます。まず、かお を あらいます。つぎに、あさごはん を たべます。それから、でんしゃ で がっこう へ いきます。',
            options: [
              {
                id: 'opt-kao',
                label: 'かおをあらいます',
                jp: 'かお を あらいます',
                isCorrect: false,
                feedback: 'Lavar o rosto é o passo do まず (primeiro), antes do café. A pergunta pede o passo depois do つぎに: procure a frase do それから.'
              },
              {
                id: 'opt-gakkou',
                label: 'がっこうへいきます',
                jp: 'がっこう へ いきます',
                isCorrect: true,
                feedback: 'Isso! A placa それから (depois disso) abre a frase da resposta: がっこうへいきます (gakkou e ikimasu).'
              },
              {
                id: 'opt-asagohan',
                label: 'あさごはんをたべます',
                jp: 'あさごはん を たべます',
                isCorrect: false,
                feedback: 'Essa é a ação do próprio café da manhã, marcada pelo つぎに. “Depois dele” é a frase seguinte, a do それから.'
              },
              {
                id: 'opt-okimasu',
                label: 'ろくじにおきます',
                jp: 'ろくじ に おきます',
                isCorrect: false,
                feedback: 'Acordar às seis é a primeira informação do texto, antes de qualquer placa. Ordem se lê seguindo まず → つぎに → それから.'
              }
            ],
            explanation: 'Questão de ordem se resolve pela placa: a resposta está na frase depois do conector que a pergunta cita.'
          }
        },
        {
          id: 'm33-l1-s4',
          type: 'exercise',
          title: 'Revisão guiada: instruções em fila (listening)',
          exercise: {
            id: 'ex-m33-l1-2',
            type: 'audio-listen',
            prompt: 'Ouça as instruções e identifique a ordem. No simulado, seria uma vez só — aqui, ouça quantas vezes precisar e repare nas placas:',
            audioText: 'まずてをあらってくださいそれからあさごはんをたべてください',
            options: [
              {
                id: 'opt-te-asagohan',
                label: 'Primeiro lave as mãos; depois, tome café da manhã',
                jp: 'まず、て を あらってください。それから、あさごはん を たべてください',
                isCorrect: true,
                feedback: 'Perfeito! まず cola na primeira ação e それから na segunda: まず、てをあらってください。それから、あさごはんをたべてください。'
              },
              {
                id: 'opt-asagohan-te',
                label: 'Primeiro tome café da manhã; depois, lave as mãos',
                jp: 'まず、あさごはん を たべてください。それから、て を あらってください',
                isCorrect: false,
                feedback: 'As ações você ouviu, mas a ordem trocou: o まず veio com てをあらってください. No listening, a placa cola na ação logo depois dela.'
              },
              {
                id: 'opt-te-dake',
                label: 'Lave as mãos, mas não tome café da manhã',
                jp: 'て を あらってください。あさごはん は たべないでください',
                isCorrect: false,
                feedback: 'Não houve proibição no áudio: as duas ações foram pedidas com 〜てください, em fila. Negação inventada é armadilha clássica.'
              },
              {
                id: 'opt-asagohan-dake',
                label: 'Tome café da manhã, sem lavar as mãos',
                jp: 'あさごはん を たべてください。て は あらわないでください',
                isCorrect: false,
                feedback: 'Também não: ninguém proibiu lavar as mãos. O áudio só ordenou dois pedidos com まず e それから.'
              }
            ],
            explanation: 'No listening, conectores de sequência são âncoras: ouviu まず e それから, há dois passos — basta colar cada ação na sua placa.'
          }
        },
        {
          id: 'm33-l1-s5',
          type: 'exercise',
          title: 'Revisão guiada: partículas no lugar certo',
          exercise: {
            id: 'ex-m33-l1-3',
            type: 'multiple-choice',
            prompt: 'Escolha a frase que diz: “Vou de trem para a escola.”',
            options: [
              {
                id: 'opt-de-e',
                label: 'わたしはでんしゃでがっこうへいきます',
                jp: 'わたし は でんしゃ で がっこう へ いきます',
                isCorrect: true,
                feedback: 'Isso! で marca o meio de transporte (de trem) e へ marca a direção (para a escola): でんしゃでがっこうへいきます。'
              },
              {
                id: 'opt-ni-de',
                label: 'わたしはでんしゃにがっこうでいきます',
                jp: 'わたし は でんしゃ に がっこう で いきます',
                isCorrect: false,
                feedback: 'As partículas trocaram de papel: に não marca meio de transporte, e で aqui marcaria o lugar da ação, não o destino.'
              },
              {
                id: 'opt-o-ni',
                label: 'わたしはでんしゃをがっこうにいきます',
                jp: 'わたし は でんしゃ を がっこう に いきます',
                isCorrect: false,
                feedback: 'を marca objeto de verbo de ação, mas いきます não tem objeto: ninguém “vai o trem”. Transporte pede で.'
              },
              {
                id: 'opt-e-o',
                label: 'わたしはでんしゃへがっこうをいきます',
                jp: 'わたし は でんしゃ へ がっこう を いきます',
                isCorrect: false,
                feedback: 'Invertido: へ aponta a direção, então teria que vir depois de がっこう, não depois de でんしゃ.'
              }
            ],
            explanation: 'Cada partícula tem um emprego: は tema, を objeto, に destino/horário, へ direção, で lugar da ação ou meio de transporte. Na prova, elimine pela função, sem traduzir palavra por palavra.'
          }
        },
        {
          id: 'm33-l1-s6',
          type: 'exercise',
          title: 'Revisão guiada: onde está o gato? (leitura)',
          exercise: {
            id: 'ex-m33-l1-4',
            type: 'multiple-choice',
            prompt: 'Leia o texto. Onde está o gato?',
            highlightJp: 'へや に つくえ と いす が あります。ほん は つくえ の うえ に あります。ねこ は いす の した に います。',
            options: [
              {
                id: 'opt-tsukue-ue',
                label: 'つくえのうえにいます',
                jp: 'つくえ の うえ に います',
                isCorrect: false,
                feedback: 'Em cima da mesa está o livro (ほんはつくえのうえにあります). Coisa usa あります; ser vivo usa います — e o gato está em outro lugar.'
              },
              {
                id: 'opt-isu-shita',
                label: 'いすのしたにいます',
                jp: 'いす の した に います',
                isCorrect: true,
                feedback: 'Isso! ねこはいすのしたにいます (neko wa isu no shita ni imasu): posição com の e existência de ser vivo com います.'
              },
              {
                id: 'opt-heya-naka',
                label: 'へやのなかにあります',
                jp: 'へや の なか に あります',
                isCorrect: false,
                feedback: 'O gato está no quarto, mas a frase usa あります, que é para coisas. Para o gato, o verbo é います — e o texto diz o lugar exato.'
              },
              {
                id: 'opt-tsukue-shita',
                label: 'つくえのしたにいます',
                jp: 'つくえ の した に います',
                isCorrect: false,
                feedback: 'Quase: embaixo, sim — mas da cadeira (いす), não da mesa (つくえ). Confira o substantivo antes do の.'
              }
            ],
            explanation: 'あります para coisas, います para seres vivos; posição é [referência]の[うえ・した・まえ・うしろ・となり・なか].'
          }
        },
        {
          id: 'm33-l1-s7',
          type: 'exercise',
          title: 'Revisão guiada: ontem choveu (leitura)',
          exercise: {
            id: 'ex-m33-l1-5',
            type: 'multiple-choice',
            prompt: 'Leia o texto. Qual frase combina com ele?',
            highlightJp: 'きのう は あめ でした。さむかった です。だから、うち で えいが を みました。',
            options: [
              {
                id: 'opt-umi-ikimashita',
                label: 'ともだちとうみへいきました',
                jp: 'ともだち と うみ へ いきました',
                isCorrect: false,
                feedback: 'O texto não fala de mar nem de amigos: ontem foi chuva, frio e filme em casa. Alternativa com informação nova está fora.'
              },
              {
                id: 'opt-eiga-mimashita',
                label: 'うちでえいがをみました',
                jp: 'うち で えいが を みました',
                isCorrect: true,
                feedback: 'Isso! A última frase do texto: うちでえいがをみました (uchi de eiga o mimashita), passado afirmativo com ました.'
              },
              {
                id: 'opt-atatakakatta',
                label: 'きのうはあたたかかったです',
                jp: 'きのう は あたたかかった です',
                isCorrect: false,
                feedback: 'O texto diz さむかったです (estava frio), passado do adjetivo い. Essa alternativa troca o detalhe — confira o adjetivo e o tempo.'
              },
              {
                id: 'opt-hare-deshita',
                label: 'きのうははれでした',
                jp: 'きのう は はれ でした',
                isCorrect: false,
                feedback: 'O texto abre com あめでした (estava chovendo). はれ (céu limpo) é o oposto do que está escrito.'
              }
            ],
            explanation: 'Passado em três frentes: substantivo/clima com でした, adjetivo い com 〜かったです e verbo com 〜ました. A alternativa certa respeita as três.'
          }
        },
        {
          id: 'm33-l1-s8',
          type: 'exercise',
          title: 'Revisão guiada: a camisa na liquidação (listening)',
          exercise: {
            id: 'ex-m33-l1-6',
            type: 'audio-listen',
            prompt: 'Ouça e identifique quanto a pessoa pagou pela camisa:',
            audioText: 'このシャツはさんぜんえんでしたセールではんがくでしただからせんごひゃくえんでかいました',
            options: [
              {
                id: 'opt-3000',
                label: 'さんぜんえん',
                jp: 'さんぜんえん',
                isCorrect: false,
                feedback: 'Três mil ienes era o preço antes da liquidação. O だから anuncia a consequência: o preço que vale é o da última frase.'
              },
              {
                id: 'opt-1500',
                label: 'せんごひゃくえん',
                jp: 'せんごひゃくえん',
                isCorrect: true,
                feedback: 'Isso! さんぜんえん (3.000) com はんがく (metade do preço) vira せんごひゃくえん (1.500). Número se anota assim que se ouve.'
              },
              {
                id: 'opt-500',
                label: 'ごひゃくえん',
                jp: 'ごひゃくえん',
                isCorrect: false,
                feedback: 'ごひゃく (500) apareceu dentro de せんごひゃく (1.500), mas sozinho ele é outro valor. Ouça o número inteiro antes de marcar.'
              },
              {
                id: 'opt-3500',
                label: 'さんぜんごひゃくえん',
                jp: 'さんぜんごひゃくえん',
                isCorrect: false,
                feedback: 'Esse valor mistura os dois números do áudio (3.000 + 500). A prova adora essa soma inventada: fique com o número da frase final.'
              }
            ],
            explanation: 'Preço antigo + はんがく + だから + preço final: no listening de números, o valor que responde é o da última frase.'
          }
        },
        {
          id: 'm33-l1-s9',
          type: 'exercise',
          title: 'Revisão guiada: peça permissão (digitação)',
          exercise: {
            id: 'ex-m33-l1-7',
            type: 'typing',
            prompt: 'Digite em kana ou romaji: “Posso tirar uma foto aqui?”',
            acceptedAnswers: [
              'ここでしゃしんをとってもいいですか',
              'ここでしゃしんをとってもいいですか？',
              'kokode shashin o totte mo ii desu ka',
              'kokode shashin wo totte mo ii desu ka',
              'koko de shashin o totte mo ii desuka'
            ],
            answerJp: 'ここでしゃしんをとってもいいですか',
            answerRomaji: 'koko de shashin o totte mo ii desu ka',
            answerPt: 'Posso tirar uma foto aqui?',
            hint: 'Lugar com で + objeto com を + forma て do verbo とります + もいいですか.',
            explanation: 'Permissão é [forma て] + もいいですか: とって (de とります) + もいいですか. Não confunda com とってください (tire, por favor — pedido para o outro) nem com とってはいけません (é proibido), que você revisa na Lição 2.'
          }
        },
        {
          id: 'm33-l1-s10',
          type: 'exercise',
          title: 'Revisão guiada: monte a sequência (ordenação)',
          exercise: {
            id: 'ex-m33-l1-8',
            type: 'block-builder',
            promptPt: 'Primeiro, lavo as mãos. Depois disso, como o jantar.',
            contextTip: 'Na ordenação da prova, comece pelas placas: qual só pode abrir a sequência e qual liga o segundo passo?',
            availableBlocks: [
              {
                id: 'b-bangohan',
                jp: 'ばんごはん を たべます。',
                romaji: 'ban-gohan o tabemasu.'
              },
              {
                id: 'b-mazu',
                jp: 'まず、',
                romaji: 'mazu,'
              },
              {
                id: 'b-shikashi',
                jp: 'しかし、',
                romaji: 'shikashi,'
              },
              {
                id: 'b-sorekara',
                jp: 'それから、',
                romaji: 'sorekara,'
              },
              {
                id: 'b-te-arau',
                jp: 'て を あらいます。',
                romaji: 'te o araimasu.'
              }
            ],
            correctOrderIds: ['b-mazu', 'b-te-arau', 'b-sorekara', 'b-bangohan'],
            fullJp: 'まず、て を あらいます。それから、ばんごはん を たべます。',
            fullRomaji: 'Mazu, te o araimasu. Sorekara, ban-gohan o tabemasu.',
            explanation: 'まず abre, それから liga o segundo passo e しかし fica de fora: não há virada, há fila. Na questão de ordenação, as placas decidem as pontas da frase.'
          }
        },
        {
          id: 'm33-l1-s11',
          type: 'exercise',
          title: 'Revisão guiada: o convite recusado (leitura)',
          exercise: {
            id: 'ex-m33-l1-9',
            type: 'multiple-choice',
            prompt: 'Leia a conversa. Por que a pessoa recusa o convite?',
            highlightJp: 'あした ひまですか。いっしょに こうえん を さんぽしませんか。すみません、あした は アルバイト が あります。いそがしい です。',
            options: [
              {
                id: 'opt-arubaito',
                label: 'あしたアルバイトがあるからです',
                jp: 'あした アルバイト が あるからです',
                isCorrect: true,
                feedback: 'Isso! A recusa vem com o motivo: あしたはアルバイトがあります。いそがしいです (amanhã tenho trabalho de meio período; estou ocupado).'
              },
              {
                id: 'opt-suki-ja-nai',
                label: 'さんぽがすきじゃないからです',
                jp: 'さんぽ が すきじゃないからです',
                isCorrect: false,
                feedback: 'Ninguém disse que não gosta de passear. Recusa educada em japonês costuma vir com agenda, não com gosto — leia o motivo escrito.'
              },
              {
                id: 'opt-ame',
                label: 'あしたあめだからです',
                jp: 'あした あめだからです',
                isCorrect: false,
                feedback: 'Não há chuva na conversa. Essa alternativa inventa um motivo plausível que o texto não sustenta.'
              },
              {
                id: 'opt-hima',
                label: 'あしたひまだからです',
                jp: 'あした ひまだからです',
                isCorrect: false,
                feedback: 'É o contrário: a pergunta foi あしたひまですか (você está livre amanhã?) e a resposta é いそがしいです (estou ocupado).'
              }
            ],
            explanation: 'Convite com 〜ませんか, pergunta de agenda com ひまですか e recusa com motivo: leia a conversa inteira antes de julgar a intenção.'
          }
        }
      ]
    },
    {
      id: 'm33-l2',
      moduleId: 'mod-33',
      order: 2,
      title: 'Revisão Guiada II: Formas Verbais & Frequência',
      subtitle: 'て・た・ない・dicionário em ação, com a régua da frequência e estratégia de listening',
      estimatedMinutes: 16,
      xpReward: 200,
      unlockedKanaIds: [],
      unlockedVocabIds: ['v-taitei', 'v-yoku', 'v-tamani', 'v-suguni', 'v-mousugu', 'v-saikin'],
      steps: [
        {
          id: 'm33-l2-s1',
          type: 'theory',
          title: 'Frequência e listening: conteúdo final, estratégia honesta',
          subtitle: 'たいてい・よく・たまに・すぐに・もうすぐ・さいきん — ensinados agora, cobrados depois',
          paragraphs: [
            'Segunda frente do conteúdo final: a régua da frequência e o tempo próximo. Você já tinha いつも (sempre), ときどき (às vezes), あまり〜ません (não muito) e ぜんぜん〜ません (nunca). Entram agora たいてい (taitei = geralmente), よく (yoku = frequentemente) e たまに (tamani = de vez em quando, menos que ときどき). A régua inteira: いつも → たいてい → よく → ときどき → たまに → あまり〜ません → ぜんぜん〜ません.',
            'Dois cuidados. Primeiro: neste nível, あまり e ぜんぜん andam com verbo negativo — あまりのみません, ぜんぜんみません. (No japonês falado de hoje você pode ouvir ぜんぜん com afirmativo para ênfase; na prova e na escrita cuidada, fique com a negação.) Segundo: よく também significa “bem”, como em よくできました (muito bem!) e よくわかります (entendo bem). Com hábito, é “frequentemente”; com resultado, é “bem”. O contexto decide, e a prova sabe disso.',
            'Tempo próximo, três expressões que o ouvido confunde: すぐに (suguni = imediatamente) fala da pessoa que age já — すぐにきてください (venha já). もうすぐ (mousugu = daqui a pouco) fala do momento que chega — もうすぐしけんがはじまります (daqui a pouco a prova começa). さいきん (saikin = ultimamente) abre um período recente — さいきんまいばんにほんごをべんきょうします (ultimamente estudo japonês toda noite).',
            'Estratégia de listening, sem mágica: na prova, o áudio toca uma vez. Aqui você pode repetir — e deve, para estudar. Mas treine o reflexo certo: olhe as alternativas antes e preveja o que procurar (horário? lugar? pessoa?), anote números ao ouvir, e preste atenção na última frase e na negação do verbo final, que é onde a decisão muda. Perdeu uma questão? Solte e vá para a próxima; remoer custa a seguinte.'
          ],
          tipBox: {
            title: 'Régua e relógio',
            text: 'Frequência: いつも → たいてい → よく → ときどき → たまに → あまり〜ません → ぜんぜん〜ません. Relógio: すぐに (a pessoa age já) × もうすぐ (o momento chega) × さいきん (o período recente).'
          }
        },
        {
          id: 'm33-l2-s2',
          type: 'vocab-intro',
          title: 'Conteúdo final: frequência e tempo próximo',
          introText: 'Toque em cada expressão nova antes de praticar:',
          vocabIds: ['v-taitei', 'v-yoku', 'v-tamani', 'v-suguni', 'v-mousugu', 'v-saikin']
        },
        {
          id: 'm33-l2-s1-parte2',
          type: 'theory',
          title: 'O mapa das formas verbais (Módulos 15–23)',
          subtitle: 'て・た・ない・dicionário: quatro formas, quase todas as estruturas',
          paragraphs: [
            'A segunda metade da trilha gira em torno de quatro formas do verbo. Forma て: pedidos (〜てください), permissão (〜てもいいですか), proibição (〜てはいけません), sequência (〜てから), favores (〜てあげます・〜てもらいます・〜てくれます) e o agora (〜ています). Forma た: experiência (〜たことがあります) e conselho (〜たほうがいい). Forma ない: pedido negativo (〜ないでください), obrigação (〜なければなりません) e dispensa (〜なくてもいいです).',
            'Forma do dicionário: plano (〜つもりです), potencial (〜ことができます), opinião (〜とおもいます), antes de (〜まえに) e finalidade (〜にいきます). Se uma alternativa coloca ます colado antes de つもり, こと ou とおもいます, ela está errada sem precisar ler o resto — esse é o corte mais rápido da parte de gramática.',
            'Ao redor das formas, os conectores de frase que você já tem: 〜とき (quando), 〜ながら (ao mesmo tempo), 〜たり〜たりします (um pouco de tudo), どうして〜からです (por quê / porque), 〜や〜など (exemplos) e os indefinidos なにか・だれか・どこか contra だれも・なにも com negação. Os exercícios desta lição misturam tudo isso com vocabulário temático dos Módulos 24–31 — do jeito que a prova mistura.'
          ],
          tipBox: {
            title: 'Corte rápido de gramática',
            text: 'Antes de つもり・ことができます・とおもいます・まえに: forma do dicionário, nunca ます. Depois da forma て: ください・もいい・はいけません・から・います. A forma certa elimina metade das alternativas.'
          },
          examples: [
            {
              jp: 'さいきん、まいばん にほんご を べんきょうします。たまに えいが も みます。',
              romaji: 'Saikin, maiban nihongo o benkyou shimasu. Tamani eiga mo mimasu.',
              pt: 'Ultimamente, estudo japonês toda noite. De vez em quando, vejo um filme também.'
            },
            {
              jp: 'もうすぐ かいぎ が はじまります。すぐに きてください。',
              romaji: 'Mousugu kaigi ga hajimarimasu. Suguni kite kudasai.',
              pt: 'Daqui a pouco a reunião começa. Venha imediatamente, por favor.'
            }
          ]
        },
        {
          id: 'm33-l2-s3',
          type: 'exercise',
          title: 'Revisão guiada: café da manhã na régua (leitura)',
          exercise: {
            id: 'ex-m33-l2-1',
            type: 'multiple-choice',
            prompt: 'Leia o texto. Qual frase combina com ele?',
            highlightJp: 'わたし は たいてい うち で あさごはん を たべます。たまに レストラン で たべます。コーヒー は あまり のみません。',
            options: [
              {
                id: 'opt-taitei-resutoran',
                label: 'たいていレストランであさごはんをたべます',
                jp: 'たいてい レストラン で あさごはん を たべます',
                isCorrect: false,
                feedback: 'O restaurante aparece com たまに (de vez em quando). Com たいてい (geralmente), o lugar é うち. Advérbio e lugar andam em par.'
              },
              {
                id: 'opt-tamani-resutoran',
                label: 'たまにレストランであさごはんをたべます',
                jp: 'たまに レストラン で あさごはん を たべます',
                isCorrect: true,
                feedback: 'Isso! たまにレストランでたべます: confira o advérbio junto com o lugar, nunca sozinho.'
              },
              {
                id: 'opt-itsumo-koohii',
                label: 'いつもコーヒーをのみます',
                jp: 'いつも コーヒー を のみます',
                isCorrect: false,
                feedback: 'O texto diz あまりのみません (não bebe muito), com negação. Essa alternativa inverte frequência e polaridade de uma vez.'
              },
              {
                id: 'opt-zenzen-uchi',
                label: 'ぜんぜんうちでたべません',
                jp: 'ぜんぜん うち で たべません',
                isCorrect: false,
                feedback: 'É o contrário do texto: em casa é o hábito geral (たいていうちで). ぜんぜん〜ません fecha a porta — aqui ela está aberta.'
              }
            ],
            explanation: 'Frequência é detalhe cobrável: たいてい × たまに × あまり〜ません. Leia advérbio, lugar e negação como um bloco só.'
          }
        },
        {
          id: 'm33-l2-s4',
          type: 'exercise',
          title: 'Revisão guiada: reunião chamando (listening)',
          exercise: {
            id: 'ex-m33-l2-2',
            type: 'audio-listen',
            prompt: 'Ouça o aviso e identifique o que ele pede:',
            audioText: 'かいぎはもうすぐはじまりますすぐにきてください',
            options: [
              {
                id: 'opt-mousugu-suguni',
                label: 'A reunião começa daqui a pouco; venha imediatamente',
                jp: 'かいぎ は もうすぐ はじまります。すぐに きてください',
                isCorrect: true,
                feedback: 'Perfeito! Você separou os dois relógios: もうすぐ para o evento que chega, すぐに para a ação de quem ouve.'
              },
              {
                id: 'opt-suguni-mousugu',
                label: 'A reunião começa imediatamente; venha daqui a pouco',
                jp: 'かいぎ は すぐに はじまります。もうすぐ きてください',
                isCorrect: false,
                feedback: 'Os advérbios trocaram de lugar. No áudio, o evento é もうすぐ (daqui a pouco) e o pedido é すぐに (já).'
              },
              {
                id: 'opt-kaigi-owatta',
                label: 'A reunião já terminou; pode ir para casa',
                jp: 'かいぎ は おわりました。うち へ かえってもいいです',
                isCorrect: false,
                feedback: 'O verbo era はじまります (começa), não おわりました (terminou). Começo × fim é troca clássica de listening.'
              },
              {
                id: 'opt-kaigi-ashita',
                label: 'A reunião é amanhã; venha amanhã',
                jp: 'かいぎ は あした です。あした きてください',
                isCorrect: false,
                feedback: 'Ninguém falou あした. O aviso é para agora: もうすぐはじまります。すぐにきてください。'
              }
            ],
            explanation: 'もうすぐ (o momento chega) × すぐに (a pessoa age já): o listening coloca os dois na mesma frase para testar o par.'
          }
        },
        {
          id: 'm33-l2-s5',
          type: 'exercise',
          title: 'Revisão guiada: depois de voltar (gramática)',
          exercise: {
            id: 'ex-m33-l2-3',
            type: 'multiple-choice',
            prompt: 'Escolha a frase que diz: “Depois de voltar para casa, tomo banho.”',
            options: [
              {
                id: 'opt-kaeru-mae',
                label: 'うちへかえるまえに、シャワーをあびます',
                jp: 'うち へ かえるまえに、シャワーを あびます',
                isCorrect: false,
                feedback: '〜まえに é “antes de”: essa frase toma banho antes de voltar para casa. A ordem pedida é a inversa.'
              },
              {
                id: 'opt-kaette-kara',
                label: 'うちへかえってから、シャワーをあびます',
                jp: 'うち へ かえってから、シャワーを あびます',
                isCorrect: true,
                feedback: 'Isso! Forma て + から marca o passo concluído antes do seguinte: かえってから、シャワーをあびます。'
              },
              {
                id: 'opt-kaeri-nagara',
                label: 'うちへかえりながら、シャワーをあびます',
                jp: 'うち へ かえりながら、シャワーを あびます',
                isCorrect: false,
                feedback: '〜ながら é ao mesmo tempo — voltar e tomar banho juntos não funciona nem na gramática nem na vida.'
              },
              {
                id: 'opt-kaetta-ato-neru',
                label: 'うちへかえったあとで、ねます',
                jp: 'うち へ かえったあとで、ねます',
                isCorrect: false,
                feedback: '〜たあとで também é “depois de”, mas a ação final aqui é ねます (dormir), não tomar banho. Confira o verbo principal.'
              }
            ],
            explanation: 'Sequência tem três placas: 〜てから (depois de fazer), 〜たあとで (depois de) e 〜まえに (antes de, com forma do dicionário). A ação principal vem no fim da frase.'
          }
        },
        {
          id: 'm33-l2-s6',
          type: 'exercise',
          title: 'Revisão guiada: experiência e o que falta (leitura)',
          exercise: {
            id: 'ex-m33-l2-4',
            type: 'multiple-choice',
            prompt: 'Leia o texto. Qual frase combina com ele?',
            highlightJp: 'きょねん、ふじさん へ いったことが あります。でも、まだ うみ で およいだことが ありません。ことし の なつ、およぎたい です。',
            options: [
              {
                id: 'opt-fuji-nai',
                label: 'ふじさんへいったことがありません',
                jp: 'ふじさん へ いったことが ありません',
                isCorrect: false,
                feedback: 'A experiência com o Monte Fuji é afirmativa: いったことがあります. Essa alternativa nega a primeira frase do texto.'
              },
              {
                id: 'opt-umi-oyoida',
                label: 'うみでおよいだことがあります',
                jp: 'うみ で およいだことが あります',
                isCorrect: false,
                feedback: 'É justamente o que falta: まだおよいだことがありません (ainda não nadei). O まだ com negação marca o pendente.'
              },
              {
                id: 'opt-umi-mada',
                label: 'まだうみでおよいだことがありません',
                jp: 'まだ うみ で およいだことが ありません',
                isCorrect: true,
                feedback: 'Isso! まだ〜ていません/ありません diz “ainda não”: nadar no mar é a experiência que falta.'
              },
              {
                id: 'opt-fuji-rainen',
                label: 'らいねんふじさんへいったことがあります',
                jp: 'らいねん ふじさん へ いったことが あります',
                isCorrect: false,
                feedback: 'らいねん (ano que vem) não combina com experiência passada. Para o que já aconteceu, o tempo mora no passado: きょねん, せんしゅう.'
              }
            ],
            explanation: '〜たことがあります conta experiência; まだ com negação marca o que ainda não aconteceu. Tempo e polaridade decidem.'
          }
        },
        {
          id: 'm33-l2-s7',
          type: 'exercise',
          title: 'Revisão guiada: a placa do hospital (gramática)',
          exercise: {
            id: 'ex-m33-l2-5',
            type: 'multiple-choice',
            prompt: 'Você está no hospital e lê uma placa de proibição sobre cigarro. Qual frase está na placa?',
            options: [
              {
                id: 'opt-sutte-mo-ii',
                label: 'ここでたばこをすってもいいです',
                jp: 'ここ で たばこ を すってもいいです',
                isCorrect: false,
                feedback: '〜てもいいです é permissão: “pode fumar aqui”. Numa placa de hospital, é o sentido oposto do pedido.'
              },
              {
                id: 'opt-suwanakereba',
                label: 'ここでたばこをすわなければなりません',
                jp: 'ここ で たばこ を すわなければなりません',
                isCorrect: false,
                feedback: '〜なければなりません é obrigação: “tem que fumar aqui”. A forma está certa, o sentido é absurdo — confira a função, não só a forma.'
              },
              {
                id: 'opt-sutte-wa-ikemasen',
                label: 'ここでたばこをすってはいけません',
                jp: 'ここ で たばこ を すってはいけません',
                isCorrect: true,
                feedback: 'Isso! Forma て + はいけません é a proibição oficial, a frase das placas: すってはいけません。'
              },
              {
                id: 'opt-suwanakute-mo-ii',
                label: 'ここでたばこをすわなくてもいいです',
                jp: 'ここ で たばこ を すわなくてもいいです',
                isCorrect: false,
                feedback: '〜なくてもいいです é dispensa: “não precisa fumar”. Não é proibição — quem quiser, pela frase, poderia.'
              }
            ],
            explanation: 'Quatro funções com a mesma base: 〜てもいい (pode), 〜てはいけません (é proibido), 〜なければなりません (tem que), 〜なくてもいい (não precisa). A prova mistura as quatro de propósito.'
          }
        },
        {
          id: 'm33-l2-s8',
          type: 'exercise',
          title: 'Revisão guiada: quem deu as flores? (listening)',
          exercise: {
            id: 'ex-m33-l2-6',
            type: 'audio-listen',
            prompt: 'Ouça e identifique quem deu as flores:',
            audioText: 'たんじょうびにともだちがはなをくれましたわたしはてがみをあげました',
            options: [
              {
                id: 'opt-tomodachi-hana',
                label: 'O amigo me deu flores; eu dei uma carta',
                jp: 'ともだち が はな を くれました。わたし は てがみ を あげました',
                isCorrect: true,
                feedback: 'Perfeito! くれました aponta para mim: o amigo deu as flores. E あげました sai de mim: eu dei a carta.'
              },
              {
                id: 'opt-watashi-hana',
                label: 'Eu dei flores ao amigo; ele me deu uma carta',
                jp: 'わたし が はな を あげました。ともだち は てがみ を くれました',
                isCorrect: false,
                feedback: 'Os presentes trocaram de dono. Estratégia: くれる sempre chega em mim; あげる sempre sai de mim.'
              },
              {
                id: 'opt-ryoushin-hana',
                label: 'Meus pais me deram flores e uma carta',
                jp: 'りょうしん が はな と てがみ を くれました',
                isCorrect: false,
                feedback: 'りょうしん (pais) nem apareceu no áudio. Quem deu as flores foi ともだち (o amigo).'
              },
              {
                id: 'opt-hana-katta',
                label: 'Comprei flores e uma carta para o amigo',
                jp: 'ともだち に はな と てがみ を かいました',
                isCorrect: false,
                feedback: 'Não houve compra no áudio: houve troca de presentes com くれました e あげました.'
              }
            ],
            explanation: 'あげます (eu dou), もらいます (eu recebo) e くれます (alguém me dá): a direção do presente é a informação que o listening cobra.'
          }
        },
        {
          id: 'm33-l2-s9',
          type: 'exercise',
          title: 'Revisão guiada: sua opinião (digitação)',
          exercise: {
            id: 'ex-m33-l2-7',
            type: 'typing',
            prompt: 'Digite em kana ou romaji: “Acho que amanhã vai chover.”',
            acceptedAnswers: ['あしたはあめだとおもいます', 'あした、あめだとおもいます', 'ashita wa ame da to omoimasu', 'ashita wa amedato omoimasu'],
            answerJp: 'あしたはあめだとおもいます',
            answerRomaji: 'ashita wa ame da to omoimasu',
            answerPt: 'Acho que amanhã vai chover.',
            hint: 'Opinião: [frase na forma simples] + とおもいます. Substantivo antes do と pede uma palavrinha colada.',
            explanation: 'Substantivo antes do とおもいます leva だ: あめだとおもいます. Adjetivo い vai direto (たかいとおもいます) e verbo vai na forma do dicionário ou ない/た — nunca com ます ou です colados.'
          }
        },
        {
          id: 'm33-l2-s10',
          type: 'exercise',
          title: 'Revisão guiada: quando criança (ordenação)',
          exercise: {
            id: 'ex-m33-l2-8',
            type: 'block-builder',
            promptPt: 'Quando criança, eu brincava no mar com frequência.',
            contextTip: 'Pense no que abre a frase (o “quando”) e em onde o advérbio de frequência entra.',
            availableBlocks: [
              {
                id: 'b-umi-asonda',
                jp: 'うみ で あそびました。',
                romaji: 'umi de asobimashita.'
              },
              {
                id: 'b-kodomo-toki',
                jp: 'こども の とき、',
                romaji: 'kodomo no toki,'
              },
              {
                id: 'b-tamani',
                jp: 'たまに',
                romaji: 'tamani'
              },
              {
                id: 'b-yoku',
                jp: 'よく',
                romaji: 'yoku'
              }
            ],
            correctOrderIds: ['b-kodomo-toki', 'b-yoku', 'b-umi-asonda'],
            fullJp: 'こども の とき、よく うみ で あそびました。',
            fullRomaji: 'Kodomo no toki, yoku umi de asobimashita.',
            explanation: '〜とき abre a cena (こどものとき = quando criança), o advérbio よく entra antes do lugar e da ação, e たまに fica de fora porque a frase pede “com frequência”.'
          }
        },
        {
          id: 'm33-l2-s11',
          type: 'exercise',
          title: 'Revisão guiada: primavera no parque (leitura)',
          exercise: {
            id: 'ex-m33-l2-9',
            type: 'multiple-choice',
            prompt: 'Leia o texto. Qual frase combina com ele?',
            highlightJp: 'はる に なりました。あたたかく なりました。こうえん に だれか いますか。いいえ、だれも いません。',
            options: [
              {
                id: 'opt-dareka-iru',
                label: 'こうえんにだれかいます',
                jp: 'こうえん に だれか います',
                isCorrect: false,
                feedback: 'A pergunta do texto é だれかいますか (tem alguém?), mas a resposta nega: だれもいません. Não marque a pergunta como se fosse a resposta.'
              },
              {
                id: 'opt-samuku-natta',
                label: 'あたたかくなくなりました',
                jp: 'あたたかく なくなりました',
                isCorrect: false,
                feedback: 'O texto diz あたたかくなりました (ficou mais quente). Essa alternativa nega a mudança com なくなりました.'
              },
              {
                id: 'opt-daremo-inai',
                label: 'こうえんにだれもいません',
                jp: 'こうえん に だれも いません',
                isCorrect: true,
                feedback: 'Isso! だれも com negação é “ninguém”: だれもいません. O espelho afirmativo seria だれかいます.'
              },
              {
                id: 'opt-fuyu-natta',
                label: 'ふゆになりました',
                jp: 'ふゆ に なりました',
                isCorrect: false,
                feedback: 'A estação que chegou é はる (primavera), com substantivo + になりました. ふゆ (inverno) troca o detalhe.'
              }
            ],
            explanation: 'Mudança tem duas receitas: adjetivo い + 〜くなります e substantivo/adjetivo な + 〜になります. Indefinido afirmativo usa か (だれか), negativo usa も (だれも〜ません).'
          }
        }
      ]
    },
    {
      id: 'm33-l3',
      moduleId: 'mod-33',
      order: 3,
      title: 'Despedidas & Simulado: 10 Questões Contadas',
      subtitle: 'Pratique as despedidas, faça o simulado com tempo e primeira tentativa, e leia sua faixa de prontidão',
      estimatedMinutes: 21,
      xpReward: 260,
      unlockedKanaIds: [],
      unlockedVocabIds: [
        'v-otsukaresama-deshita',
        'v-osewa-ni-narimashita',
        'v-korekara-mo-yoroshiku',
        'v-ganbatte-kudasai',
        'v-ki-o-tsukete',
        'v-mata-aimashou'
      ],
      exam: {
        title: 'Simulado do N5',
        minutes: 12,
        note: '10 questões, múltipla escolha e escuta cronometradas (45s cada), placar da primeira tentativa. Amostra de estudo, não nota oficial.',
      },
      steps: [
        {
          id: 'm33-l3-s1',
          type: 'theory',
          title: 'Despedidas: conteúdo final antes da formatura',
          subtitle: 'おつかれさまでした・おせわになりました・これからもよろしくおねがいします・がんばってください・きをつけて・またあいましょう',
          paragraphs: [
            'Última frente do conteúdo final: as expressões que fecham um ciclo — ensinadas agora, praticadas em seguida e usadas de verdade no diálogo de formatura, a única conclusão da trilha, aqui no fim. Para a cena de hoje, duas palavras de celebração, apresentadas aqui para ninguém ser cobrado sem ter visto: そつぎょう (sotsugyou = formatura) e おめでとう (omedetou = parabéns).',
            'おつかれさまでした (otsukaresama deshita) reconhece o esforço do outro ao fim da aula ou do trabalho: じゅぎょうはおわりました。おつかれさまでした (Jugyou wa owarimashita. Otsukaresama deshita = A aula terminou. Obrigado pelo esforço de hoje). Não confunda com つかれました, que fala do seu próprio cansaço. Já おせわになりました (osewa ni narimashita) agradece por um período inteiro de cuidado — ao se formar, sair de um emprego ou deixar a casa de alguém.',
            'Para o futuro: これからもよろしくおねがいします (kore kara mo yoroshiku onegai shimasu = daqui em diante também conto com você) é bloco fixo, no presente, porque a relação continua. がんばってください (ganbatte kudasai = força!) incentiva quem enfrenta um desafio — entre amigos e colegas é caloroso, mas para um professor pode soar como ordem. きをつけて (ki o tsukete = cuide-se) acompanha quem sai ou viaja. E またあいましょう (mata aimashou = vamos nos encontrar de novo) é despedida com plano dentro, não adeus final.'
          ],
          tipBox: {
            title: 'Fechar um ciclo',
            text: 'Esforço reconhecido: おつかれさまでした. Cuidado agradecido: おせわになりました. Futuro aberto: これからもよろしくおねがいします. Incentivo: がんばってください (para amigo/colega). Cuidado: きをつけて. Reencontro: またあいましょう.'
          },
          examples: [
            {
              jp: 'じゅぎょう は おわりました。おつかれさまでした。',
              romaji: 'Jugyou wa owarimashita. Otsukaresama deshita.',
              pt: 'A aula terminou. Obrigado pelo esforço de hoje.'
            },
            {
              jp: 'そつぎょうしました。おせわになりました。これからも よろしく おねがいします。',
              romaji: 'Sotsugyou shimashita. Osewa ni narimashita. Kore kara mo yoroshiku onegai shimasu.',
              pt: 'Formei-me. Obrigado por tudo que fizeram por mim. Daqui em diante também conto com vocês.'
            }
          ]
        },
        {
          id: 'm33-l3-s2',
          type: 'vocab-intro',
          title: 'Conteúdo final: as despedidas',
          introText: 'Toque em cada expressão antes de praticar e de entrar no simulado:',
          vocabIds: [
            'v-otsukaresama-deshita',
            'v-osewa-ni-narimashita',
            'v-korekara-mo-yoroshiku',
            'v-ganbatte-kudasai',
            'v-ki-o-tsukete',
            'v-mata-aimashou'
          ]
        },
        {
          id: 'm33-l3-s3',
          type: 'exercise',
          title: 'Prática guiada (não conta no simulado): e-mail de despedida',
          exercise: {
            id: 'ex-m33-l3-1',
            type: 'multiple-choice',
            prompt: 'Leia a mensagem para a professora. O que a pessoa está fazendo?',
            highlightJp: 'せんせい、ありがとうございました。おせわになりました。これからも よろしく おねがいします。',
            options: [
              {
                id: 'opt-agradecendo',
                label: 'Agradecendo pelo período e dizendo que conta com ela daqui em diante',
                jp: 'おせわになりました。これからも よろしく おねがいします',
                isCorrect: true,
                feedback: 'Isso! おせわになりました olha para o passado de cuidado e これからもよろしくおねがいします abre o futuro: despedida que continua.'
              },
              {
                id: 'opt-licenca',
                label: 'Pedindo licença para entrar na sala',
                jp: 'しつれいします',
                isCorrect: false,
                feedback: 'しつれいします é o “com licença” da entrada e nem aparece na mensagem. Aqui só há agradecimento.'
              },
              {
                id: 'opt-reclamando',
                label: 'Reclamando que a aula foi difícil',
                jp: 'じゅぎょう は むずかしかった です',
                isCorrect: false,
                feedback: 'Não há reclamação no texto — há gratidão em três frases. Em questão de intenção, o tom das expressões decide.'
              },
              {
                id: 'opt-incentivando',
                label: 'Incentivando a professora para um desafio',
                jp: 'がんばってください',
                isCorrect: false,
                feedback: 'がんばってください nem aparece — e, para uma professora, soaria como ordem. Quem agradece aqui é o aluno.'
              }
            ],
            explanation: 'Expressões de fechamento se leem como blocos de intenção: passado agradecido (おせわになりました) + futuro aberto (これからもよろしくおねがいします).'
          }
        },
        {
          id: 'm33-l3-s4',
          type: 'exercise',
          title: 'Prática guiada (não conta no simulado): fim do expediente',
          exercise: {
            id: 'ex-m33-l3-2',
            type: 'audio-listen',
            prompt: 'Ouça a despedida e identifique a situação:',
            audioText: 'きょうはおつかれさまでしたきをつけて',
            options: [
              {
                id: 'opt-inicio',
                label: 'Começo da aula: a professora pedindo atenção',
                jp: 'じゅぎょう を はじめます',
                isCorrect: false,
                feedback: 'はじめます (começar) não apareceu; o áudio olha para trás, com でした no fim. É fechamento, não abertura.'
              },
              {
                id: 'opt-fim',
                label: 'Fim do dia de trabalho ou de aula: esforço reconhecido e “cuide-se”',
                jp: 'きょう は おつかれさまでした。きをつけて',
                isCorrect: true,
                feedback: 'Perfeito! おつかれさまでした marca o fim de um esforço compartilhado e きをつけて acompanha quem está saindo.'
              },
              {
                id: 'opt-cansada',
                label: 'A pessoa dizendo que ela mesma está cansada',
                jp: 'つかれました',
                isCorrect: false,
                feedback: 'Cuidado com o parente: つかれました fala do próprio cansaço; おつかれさまでした reconhece o esforço do outro.'
              },
              {
                id: 'opt-vespera',
                label: 'Incentivo para a prova de amanhã',
                jp: 'あした は しけん です。がんばってください',
                isCorrect: false,
                feedback: 'Não há prova nem incentivo no áudio. がんばってください olha para um desafio futuro; aqui o dia já terminou.'
              }
            ],
            explanation: 'No listening de expressões, o bloco inteiro é a pista: おつかれさまでした + きをつけて só acontece na saída, depois do esforço.'
          }
        },
        {
          id: 'm33-l3-s1-parte2',
          type: 'theory',
          title: 'Simulado: 10 questões, suas regras, contagem honesta',
          subtitle: 'A partir daqui, conte os acertos da primeira tentativa',
          paragraphs: [
            'Agora sim, o simulado — nos limites honestos do formato. São 10 questões misturando a trilha inteira: vocabulário temático, gramática dos Módulos 1–23, contadores e calendário, leitura, listening, digitação e ordenação, sempre com 4 alternativas nas questões de escolha, como na prova. Tempo sugerido: 18 minutos no total, sem pausar no meio. Listening: ouça uma vez, responda, e só depois repita se quiser conferir.',
            'Como o app não trava repetição nem cronometra, a regra é sua: vale a primeira resposta de cada questão. Anote num papel o número das que você errou na primeira tentativa — é esse papel, não a tela de acerto, que alimenta a autoavaliação no fim da lição. Errou? Leia o feedback, aprenda e siga: no simulado de verdade também não se volta para remoer.',
            'O que este simulado não é: ele não gera nota oficial, não tem kanji nos textos e amostra só 10 questões de uma prova de 90 minutos. Ele serve para localizar onde você está e o que revisar — e a última teoria desta lição traduz sua contagem em faixas de prontidão e próximos passos, sem promessa milagrosa. Prepare o papel, respire e comece.'
          ],
          tipBox: {
            title: 'Regras do simulado',
            text: '10 questões · 18 minutos sugeridos · listening uma vez antes de responder · vale a primeira tentativa · anote os números errados. Sem nota oficial: o objetivo é diagnosticar, não certificar.'
          }
        },
        {
          id: 'm33-l3-s5',
          type: 'exercise',
          title: 'Simulado 1/10 — vocabulário no restaurante',
          exercise: {
            id: 'ex-m33-l3-3',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Escolha a palavra que completa a frase:',
            highlightJp: 'この レストラン の ＿＿ は ラーメン です。',
            options: [
              {
                id: 'opt-menu',
                label: 'メニュー',
                jp: 'メニュー',
                isCorrect: false,
                feedback: 'メニュー é o cardápio — você pede o cardápio, mas a frase fala do prato recomendado da casa.'
              },
              {
                id: 'opt-osusume',
                label: 'おすすめ',
                jp: 'おすすめ',
                isCorrect: true,
                feedback: 'Isso! おすすめ é a recomendação: このレストランのおすすめはラーメンです (a recomendação deste restaurante é o lámen).'
              },
              {
                id: 'opt-okaikei',
                label: 'おかいけい',
                jp: 'おかいけい',
                isCorrect: false,
                feedback: 'おかいけい é a conta, pedida no fim da refeição. Não cabe como “o ___ deste restaurante é o lámen”.'
              },
              {
                id: 'opt-sara',
                label: 'さら',
                jp: 'さら',
                isCorrect: false,
                feedback: 'さら é o prato (o objeto). A frase pede a palavra para o prato recomendado: おすすめ.'
              }
            ],
            explanation: 'Vocabulário em contexto: a palavra certa é a que o resto da frase sustenta. Elimine pelo sentido da cena, não pela familiaridade da palavra.'
          }
        },
        {
          id: 'm33-l3-s6',
          type: 'exercise',
          title: 'Simulado 2/10 — gramática: trocar de transporte',
          exercise: {
            id: 'ex-m33-l3-4',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Escolha a forma que completa a frase:',
            highlightJp: 'えき で でんしゃ を ＿＿、バス に のります。',
            options: [
              {
                id: 'opt-notte',
                label: 'のって',
                jp: 'のって',
                isCorrect: false,
                feedback: 'のって é “embarcando/subindo”: でんしゃにのってバスにのります empilha dois embarques sem descer do primeiro.'
              },
              {
                id: 'opt-orite',
                label: 'おりて',
                jp: 'おりて',
                isCorrect: true,
                feedback: 'Isso! えきででんしゃをおりて、バスにのります: desce do trem (おりて, de おります) e sobe no ônibus (バスにのります).'
              },
              {
                id: 'opt-tsuite',
                label: 'ついて',
                jp: 'ついて',
                isCorrect: false,
                feedback: 'ついて vem de つきます (chegar): “chegando do trem” não monta a troca de transporte que a frase pede.'
              },
              {
                id: 'opt-watatte',
                label: 'わたって',
                jp: 'わたって',
                isCorrect: false,
                feedback: 'わたって é “atravessando” (rua, ponte). Não se atravessa um trem para pegar um ônibus.'
              }
            ],
            explanation: 'のります (subir/embarcar, com に) e おります (descer, com を) são o par do transporte; a forma て liga as duas ações em sequência.'
          }
        },
        {
          id: 'm33-l3-s7',
          type: 'exercise',
          title: 'Simulado 3/10 — contadores: canetas',
          exercise: {
            id: 'ex-m33-l3-5',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Escolha o contador que completa a frase:',
            highlightJp: 'ペン を ＿＿ かいました。',
            options: [
              {
                id: 'opt-sanmai',
                label: 'さんまい',
                jp: 'さんまい',
                isCorrect: false,
                feedback: '〜まい conta coisas planas, como papel (かみさんまい). Caneta é objeto longo: pede 〜ほん.'
              },
              {
                id: 'opt-sansatsu',
                label: 'さんさつ',
                jp: 'さんさつ',
                isCorrect: false,
                feedback: '〜さつ conta livros e volumes (ほんさんさつ). Para canetas, o contador é outro.'
              },
              {
                id: 'opt-sanhiki',
                label: 'さんひき',
                jp: 'さんひき',
                isCorrect: false,
                feedback: '〜ひき conta animais pequenos. Caneta não é animal — e a frase pede o contador de objetos longos.'
              },
              {
                id: 'opt-sanbon',
                label: 'さんぼん',
                jp: 'さんぼん',
                isCorrect: true,
                feedback: 'Isso! ペンをさんぼんかいました: 〜ほん conta objetos longos e, depois de さん, vira ぼん — さんぼん.'
              }
            ],
            explanation: 'Contador é vocabulário: 〜ほん (longos), 〜まい (planos), 〜さつ (livros), 〜ひき (animais pequenos), 〜わ (pássaros), 〜だい (máquinas/veículos). E atenção às mudanças sonoras: いっぽん・さんぼん・ろっぽん.'
          }
        },
        {
          id: 'm33-l3-s8',
          type: 'exercise',
          title: 'Simulado 4/10 — calendário e duração (leitura)',
          exercise: {
            id: 'ex-m33-l3-6',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Leia o texto. Qual frase combina com ele?',
            highlightJp: 'らいげつ の とおか から みっかかん、ともだち ふたり と りょこうします。',
            options: [
              {
                id: 'opt-quando',
                label: 'A viagem começa no dia 10 do mês que vem e dura três dias',
                jp: 'らいげつ の とおか から みっかかん りょこうします',
                isCorrect: true,
                feedback: 'Isso! らいげつのとおか (dia 10 do mês que vem) + みっかかん (por três dias): data e duração lidas sem trocar os números.'
              },
              {
                id: 'opt-mes-passado',
                label: 'A viagem foi no mês passado e durou dez dias',
                jp: 'せんげつ とおかかん りょこうしました',
                isCorrect: false,
                feedback: 'O texto fala do futuro (らいげつ) e a duração é みっかかん (três dias). とおか é o dia do mês, não a duração.'
              },
              {
                id: 'opt-sozinho',
                label: 'A pessoa viaja sozinha',
                jp: 'ひとり で りょこうします',
                isCorrect: false,
                feedback: 'Ela viaja com ともだちふたり (dois amigos). ふたり é o contador de pessoas que a alternativa apagou.'
              },
              {
                id: 'opt-hotel',
                label: 'O hotel já está reservado para três pessoas',
                jp: 'ホテル は さんにん よやくしました',
                isCorrect: false,
                feedback: 'O texto não menciona hotel nem reserva. Informação nova, por plausível que seja, não combina com o texto.'
              }
            ],
            explanation: 'Data (〜がつ・ついたち・とおか・はつか), duração (〜にちかん・〜しゅうかん・〜かげつ) e pessoas (ひとり・ふたり・さんにん) são os detalhes que a leitura cobra.'
          }
        },
        {
          id: 'm33-l3-s9',
          type: 'exercise',
          title: 'Simulado 5/10 — listening: saúde',
          exercise: {
            id: 'ex-m33-l3-7',
            type: 'audio-listen',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Ouça uma vez, responda, e só depois repita se quiser conferir. O que a pessoa vai fazer hoje?',
            audioText: 'のどがいたいですねつもありますだからきょうはびょういんへいきます',
            options: [
              {
                id: 'opt-escola',
                label: 'Ir para a escola normalmente',
                jp: 'がっこう へ いきます',
                isCorrect: false,
                feedback: 'Com dor de garganta e febre, a decisão depois do だから é o hospital, não a escola.'
              },
              {
                id: 'opt-hospital',
                label: 'Ir ao hospital, porque está com dor de garganta e febre',
                jp: 'のど が いたいです。ねつ も あります。だから、びょういん へ いきます',
                isCorrect: true,
                feedback: 'Isso! Sintomas (のどがいたい・ねつがある) + だから + decisão (びょういんへいきます): a resposta mora na última frase.'
              },
              {
                id: 'opt-farmacia',
                label: 'Ir à farmácia comprar remédio',
                jp: 'やっきょく で くすり を かいます',
                isCorrect: false,
                feedback: 'Farmácia e remédio são plausíveis na cena, mas o áudio diz びょういん (hospital). Não complete o áudio com o que ele não disse.'
              },
              {
                id: 'opt-casa',
                label: 'Ficar em casa e dormir o dia todo',
                jp: 'うち で ねます',
                isCorrect: false,
                feedback: 'Descansar seria sensato, mas não foi a decisão anunciada: きょうはびょういんへいきます.'
              }
            ],
            explanation: 'Sintoma + だから + decisão: no listening, a alternativa certa é a que a última frase assina, não a mais sensata da vida real.'
          }
        },
        {
          id: 'm33-l3-s10',
          type: 'exercise',
          title: 'Simulado 6/10 — listening: só mil ienes',
          exercise: {
            id: 'ex-m33-l3-8',
            type: 'audio-listen',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Ouça uma vez e responda. Por que a pessoa não compra a bolsa?',
            audioText: 'このかばんはさんぜんえんですさいふにせんえんしかありませんだからかいません',
            options: [
              {
                id: 'opt-so-mil',
                label: 'Porque só tem mil ienes na carteira, e a bolsa custa três mil',
                jp: 'さいふ に せんえんしか ありません。かばん は さんぜんえん です',
                isCorrect: true,
                feedback: 'Isso! 〜しかありません é “só tenho”: せんえんしかありません contra uma bolsa de さんぜんえん. Conta fechada.'
              },
              {
                id: 'opt-tem-muito',
                label: 'Porque tem muito dinheiro e prefere guardar',
                jp: 'おかね が たくさん あります',
                isCorrect: false,
                feedback: 'É o contrário: しかありません marca limite, não abundância. O par de たくさん seria あります sem o しか.'
              },
              {
                id: 'opt-nao-gosta',
                label: 'Porque não gosta da cor da bolsa',
                jp: 'かばん の いろ が すきじゃないです',
                isCorrect: false,
                feedback: 'Cor nem foi mencionada. O motivo ouvido é dinheiro: せんえんしかありません.'
              },
              {
                id: 'opt-ja-tem',
                label: 'Porque já tem uma bolsa igual em casa',
                jp: 'うち に かばん が あります',
                isCorrect: false,
                feedback: 'Nada de bolsa em casa no áudio. Alternativa plausível sem apoio no que foi dito está fora.'
              }
            ],
            explanation: 'だけ (só) e しか〜ません (só, com negação) marcam limite: せんえんだけあります = せんえんしかありません. O しか exige o verbo negativo.'
          }
        },
        {
          id: 'm33-l3-s11',
          type: 'exercise',
          title: 'Simulado 7/10 — leitura: o festival',
          exercise: {
            id: 'ex-m33-l3-9',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Leia o diário. Qual frase combina com ele?',
            highlightJp: 'しゅうまつ、ともだち と まつり へ いきました。てんき は よかった です。さくら を みながら、しゃしん を とりました。とても たのしかった です。らいねんも いきたい と おもいます。',
            options: [
              {
                id: 'opt-ame',
                label: 'No dia do festival, choveu e fez frio',
                jp: 'まつり の ひ は あめ で、さむかった です',
                isCorrect: false,
                feedback: 'O texto diz てんきはよかったです (o tempo estava bom). Essa alternativa inverte o clima inteiro.'
              },
              {
                id: 'opt-shashin',
                label: 'A pessoa tirou fotos enquanto via as cerejeiras',
                jp: 'さくら を みながら、しゃしん を とりました',
                isCorrect: true,
                feedback: 'Isso! 〜ながら liga as duas ações ao mesmo tempo: さくらをみながら、しゃしんをとりました。'
              },
              {
                id: 'opt-hitori',
                label: 'A pessoa foi ao festival sozinha',
                jp: 'ひとり で まつり へ いきました',
                isCorrect: false,
                feedback: 'Ela foi ともだちと (com amigos). O と de companhia é detalhe que a leitura cobra.'
              },
              {
                id: 'opt-ikitakunai',
                label: 'A pessoa não quer ir ao festival no ano que vem',
                jp: 'らいねん は まつり へ いきたくない です',
                isCorrect: false,
                feedback: 'É o contrário: らいねんもいきたいとおもいます (acho que quero ir ano que vem também), desejo com opinião.'
              }
            ],
            explanation: 'Diário de prova mistura estruturas conhecidas: 〜ながら, passado do adjetivo (よかった・たのしかった) e 〜たいとおもいます. A alternativa certa respeita todas.'
          }
        },
        {
          id: 'm33-l3-s12',
          type: 'exercise',
          title: 'Simulado 8/10 — gramática: potencial',
          exercise: {
            id: 'ex-m33-l3-10',
            type: 'multiple-choice',
            timeLimitSec: 45,
            examSection: 'Simulado N5',
            prompt: 'Escolha a forma que completa a frase:',
            highlightJp: 'にほんご の しんぶん を ＿＿こと が できますか。',
            options: [
              {
                id: 'opt-yomimasu',
                label: 'よみます',
                jp: 'よみます',
                isCorrect: false,
                feedback: 'よみます é a forma educada que fecha frase; antes de ことができます ela não entra. O potencial pede a forma do dicionário.'
              },
              {
                id: 'opt-yonde',
                label: 'よんで',
                jp: 'よんで',
                isCorrect: false,
                feedback: 'よんで é a forma て, ótima para pedidos e sequência — mas não é a forma que o ことができます pede.'
              },
              {
                id: 'opt-yomu',
                label: 'よむ',
                jp: 'よむ',
                isCorrect: true,
                feedback: 'Isso! にほんごのしんぶんをよむことができますか: forma do dicionário + ことができます = consegue ler.'
              },
              {
                id: 'opt-yonda',
                label: 'よんだ',
                jp: 'よんだ',
                isCorrect: false,
                feedback: 'よんだ é a forma た, do passado e da experiência (よんだことがあります). Potencial pede a forma do dicionário: よむ.'
              }
            ],
            explanation: 'Forma do dicionário + ことができます (potencial), + つもりです (plano) e + とおもいます (opinião): a mesma exigência em três estruturas.'
          }
        },
        {
          id: 'm33-l3-s13',
          type: 'exercise',
          title: 'Simulado 9/10 — produção: três livros (digitação)',
          exercise: {
            id: 'ex-m33-l3-11',
            type: 'typing',
            prompt: 'Digite em kana ou romaji: “Três livros, por favor.”',
            acceptedAnswers: [
              'ほんをさんさつください',
              'ほんさんさつください',
              'さんさつください',
              'hon o sansatsu kudasai',
              'hon wo sansatsu kudasai',
              'sansatsu kudasai'
            ],
            answerJp: 'ほんをさんさつください',
            answerRomaji: 'hon o sansatsu kudasai',
            answerPt: 'Três livros, por favor.',
            hint: 'Livro usa o contador 〜さつ: três livros é さんさつ. Feche com o pedido educado que você conhece desde o Módulo 3.',
            explanation: 'Contador de livros é 〜さつ: いっさつ・にさつ・さんさつ. Produzir a forma, sem alternativas para reconhecer, é o treino que a prova de múltipla escolha não faz por você — e é ele que fixa o contador.'
          }
        },
        {
          id: 'm33-l3-s14',
          type: 'exercise',
          title: 'Simulado 10/10 — ordenação: devolver o livro',
          exercise: {
            id: 'ex-m33-l3-12',
            type: 'block-builder',
            promptPt: 'Todo sábado, vou à biblioteca devolver um livro.',
            contextTip: 'Monte pensando nas funções: frequência, destino, finalidade e o verbo que fecha a frase.',
            availableBlocks: [
              {
                id: 'b-ikimasu',
                jp: 'いきます。',
                romaji: 'ikimasu.'
              },
              {
                id: 'b-toshokan-e',
                jp: 'としょかん へ',
                romaji: 'toshokan e'
              },
              {
                id: 'b-hon-karini',
                jp: 'ほん を かりに',
                romaji: 'hon o kari ni'
              },
              {
                id: 'b-watashi-wa',
                jp: 'わたし は',
                romaji: 'watashi wa'
              },
              {
                id: 'b-hon-kaeshini',
                jp: 'ほん を かえしに',
                romaji: 'hon o kaeshi ni'
              },
              {
                id: 'b-maishuu-doyoubi',
                jp: 'まいしゅう どようび に',
                romaji: 'maishuu doyoubi ni'
              }
            ],
            correctOrderIds: ['b-watashi-wa', 'b-maishuu-doyoubi', 'b-toshokan-e', 'b-hon-kaeshini', 'b-ikimasu'],
            fullJp: 'わたし は まいしゅう どようび に としょかん へ ほん を かえしに いきます。',
            fullRomaji: 'Watashi wa maishuu doyoubi ni toshokan e hon o kaeshi ni ikimasu.',
            explanation: 'Finalidade é [radical do verbo] + に + いきます: かえしにいきます (vou devolver). かりに seria “vou pegar emprestado” — gramatical, mas é o sentido contrário do pedido.'
          }
        },
        {
          id: 'm33-l3-s15',
          type: 'theory',
          title: 'Autoavaliação honesta: o que sua contagem diz',
          subtitle: 'Faixas de prontidão e o que revisar, questão por questão',
          paragraphs: [
            'Pegue o papel com os erros da primeira tentativa e conte os acertos em 10. De 9 a 10: a base está sólida para o formato — seu próximo passo é simulado oficial completo e cronometrado, com kanji, para testar resistência nos 90 minutos. De 7 a 8: você está perto; revise os blocos das questões erradas (mapa abaixo) e refaça esta lição em alguns dias, contando de novo.',
            'De 5 a 6: a trilha foi percorrida, mas há frentes frágeis — volte às lições indicadas antes de pensar em data de prova. Até 4: não é fracasso, é diagnóstico — refaça as revisões guiadas das Lições 1 e 2 com calma, flashcards em dia, e só então tente o simulado outra vez.',
            'Mapa de revisão por questão: errou a 1, revise vocabulário temático dos Módulos 24–31 nos flashcards. A 2, transporte e forma て (Módulos 5, 8 e 19). A 3 ou a 9, contadores (Módulos 21 e 32) — produza em voz alta, não só reconheça. A 4, calendário e duração (Módulo 32). A 5 ou a 6, listening: refaça os áudios das Lições 1 e 2 ouvindo uma vez antes de responder. A 7, leitura com estruturas misturadas (Módulos 15–23). A 8, formas verbais antes de こと・つもり・とおもいます. A 10, ordem da frase e finalidade com 〜にいきます (Módulo 22).',
            'E o aviso que vale para qualquer faixa: 10 questões em kana não são a prova. O exame real tem kanji básicos nos textos, três partes cronometradas e mínimos por bloco — não dá para zerar listening e compensar no resto. O caminho daqui: flashcards nos intervalos do app, página de kanji em doses pequenas, listening curto todo dia ouvindo uma vez, e simulados oficiais cronometrados com caderno de erros por tipo (partícula, negação, número, contador, conector). Erro classificado vira treino; erro solto vira ansiedade.',
            'Agora feche o ciclo como ele merece: no diálogo a seguir, é dia de formatura na sua escola em Osaka — a única da trilha, aqui no fim, com a professora e a Yumi. Use as despedidas que você acabou de aprender, celebre o caminho do primeiro kana até aqui e deixe a porta aberta. そつぎょう、おめでとう！'
          ],
          tipBox: {
            title: 'Sua faixa, seu próximo passo',
            text: '9–10: simulado oficial cronometrado com kanji. 7–8: revisar os blocos errados e recontar em dias. 5–6: voltar às lições do mapa antes de marcar prova. Até 4: refazer as revisões guiadas e os flashcards, sem pressa e sem vergonha — diagnóstico não é sentença.'
          }
        }
      ]
    }
  ],
  miniDialogue: {
    id: 'diag-mod-33',
    title: 'Formatura em Osaka: o dia da conclusão',
    settingDescription: 'Dia de formatura na sua escola de japonês em Osaka — a única conclusão da trilha, aqui no fim. A professora e a Yumi estão com você: seus pais vieram do Brasil, há foto na sala de aula, jantar de celebração e planos para depois da escola. Feche o ciclo em japonês, com as despedidas que você acabou de aprender.',
    exchanges: [
      {
        id: 'd33-e1',
        speakerName: 'Sensei',
        speakerAvatar: '👩‍🏫',
        npcJp: 'そつぎょう、おめでとうございます。りょうしんも きましたか。',
        npcRomaji: 'Sotsugyou, omedetou gozaimasu. Ryoushin mo kimashita ka?',
        npcPt: 'Parabéns pela formatura. Seus pais também vieram?',
        promptPt: 'Responda: sim, eles chegaram ontem do Brasil e você quer tirar uma foto com eles:',
        choices: [
          {
            id: 'd33-e1-c1',
            jp: 'はい、きのう ブラジル から きました。いっしょに しゃしん を とりたい です。',
            romaji: 'Hai, kinou Burajiru kara kimashita. Issho ni shashin o toritai desu.',
            pt: 'Sim, chegaram ontem do Brasil. Quero tirar uma foto com eles.',
            isCorrect: true,
            feedback: 'Perfeito! きのう marcando o passado, から marcando a origem e 〜たい para o desejo da foto. Formatura com a família presente!'
          },
          {
            id: 'd33-e1-c2',
            jp: 'はい、あした ブラジル から きました。いっしょに しゃしん を とりたい です。',
            romaji: 'Hai, ashita Burajiru kara kimashita. Issho ni shashin o toritai desu.',
            pt: 'Sim, chegaram amanhã do Brasil. Quero tirar uma foto com eles.',
            isCorrect: false,
            feedback: 'あした (amanhã) não combina com きました (chegaram, passado). Para ontem: きのうきました.'
          },
          {
            id: 'd33-e1-c3',
            jp: 'はい、りょうしん を ブラジル で かいました。いっしょに しゃしん を とりたい です。',
            romaji: 'Hai, ryoushin o Burajiru de kaimashita. Issho ni shashin o toritai desu.',
            pt: 'Sim, comprei meus pais no Brasil. Quero tirar uma foto com eles.',
            isCorrect: false,
            feedback: 'かいました é “comprei” — pais não se compram! O verbo da chegada é きました, com から para a origem.'
          }
        ]
      },
      {
        id: 'd33-e2',
        speakerName: 'Yumi',
        speakerAvatar: '👩🏻',
        npcJp: 'このあと、みんなで なにを しましょうか。',
        npcRomaji: 'Kono ato, minna de nani o shimashou ka?',
        npcPt: 'Depois daqui, o que vamos fazer todo mundo junto?',
        promptPt: 'Proponha o plano em ordem: primeiro foto na sala de aula, depois jantar no restaurante:',
        choices: [
          {
            id: 'd33-e2-c1',
            jp: 'まず、レストラン で ばんごはん を たべましょう。それから、きょうしつ で しゃしん を とりましょう。',
            romaji: 'Mazu, resutoran de ban-gohan o tabemashou. Sorekara, kyoushitsu de shashin o torimashou.',
            pt: 'Primeiro, vamos jantar no restaurante. Depois, vamos tirar foto na sala de aula.',
            isCorrect: false,
            feedback: 'O plano inverteu: a foto na sala vem primeiro, enquanto todo mundo ainda está na escola. まず cola na primeira ação do plano.'
          },
          {
            id: 'd33-e2-c2',
            jp: 'まず、きょうしつ で しゃしん を とりましょう。それから、レストラン で ばんごはん を たべましょう。',
            romaji: 'Mazu, kyoushitsu de shashin o torimashou. Sorekara, resutoran de ban-gohan o tabemashou.',
            pt: 'Primeiro, vamos tirar foto na sala de aula. Depois, vamos jantar no restaurante.',
            isCorrect: true,
            feedback: 'Isso! まず e それから organizando a celebração, com 〜ましょう convidando todo mundo. Foto primeiro, jantar depois!'
          },
          {
            id: 'd33-e2-c3',
            jp: 'きょうしつ で しゃしん を とりましょう。しかし、レストラン で ばんごはん を たべましょう。',
            romaji: 'Kyoushitsu de shashin o torimashou. Shikashi, resutoran de ban-gohan o tabemashou.',
            pt: 'Vamos tirar foto na sala de aula. Porém, vamos jantar no restaurante.',
            isCorrect: false,
            feedback: 'しかし marca virada, como se o jantar fosse contra a foto. Aqui há sequência, não contraste: まず〜それから.'
          }
        ]
      },
      {
        id: 'd33-e3',
        speakerName: 'Sensei',
        speakerAvatar: '👩‍🏫',
        npcJp: 'がっこうの あとで、なにを したいですか。',
        npcRomaji: 'Gakkou no ato de, nani o shitai desu ka?',
        npcPt: 'Depois da escola, o que você quer fazer?',
        promptPt: 'Conte o plano em ordem: depois de prestar o exame de japonês, quer trabalhar numa empresa:',
        choices: [
          {
            id: 'd33-e3-c1',
            jp: 'にほんごの しけんを うけてから、かいしゃで はたらきたいです。',
            romaji: 'Nihongo no shiken o ukete kara, kaisha de hatarakitai desu.',
            pt: 'Depois de prestar o exame de japonês, quero trabalhar numa empresa.',
            isCorrect: true,
            feedback: 'Plano completo! 〜てから ordenando os passos e 〜たい para o desejo: exame primeiro, trabalho depois.'
          },
          {
            id: 'd33-e3-c2',
            jp: 'にほんごの しけんを うけるまえに、かいしゃで はたらきたいです。',
            romaji: 'Nihongo no shiken o ukeru mae ni, kaisha de hatarakitai desu.',
            pt: 'Antes de prestar o exame de japonês, quero trabalhar numa empresa.',
            isCorrect: false,
            feedback: '〜まえに inverte o plano: trabalhar antes do exame. A ordem pedida é exame primeiro: うけてから.'
          },
          {
            id: 'd33-e3-c3',
            jp: 'にほんごの しけんを うけなければ なりません。かいしゃは だめです。',
            romaji: 'Nihongo no shiken o ukenakereba narimasen. Kaisha wa dame desu.',
            pt: 'Tenho que prestar o exame de japonês. Empresa é proibido.',
            isCorrect: false,
            feedback: 'Obrigação e proibição não são o plano: você quer prestar o exame e trabalhar. Desejo se diz com 〜たい.'
          }
        ]
      },
      {
        id: 'd33-e4',
        speakerName: 'Yumi',
        speakerAvatar: '👩🏻',
        npcJp: 'わたしは あしたから あたらしい しごとが はじまります。',
        npcRomaji: 'Watashi wa ashita kara atarashii shigoto ga hajimarimasu.',
        npcPt: 'Amanhã começo um trabalho novo.',
        promptPt: 'Incentive a Yumi para o desafio de amanhã e deseje cuidado:',
        choices: [
          {
            id: 'd33-e4-c1',
            jp: 'おせわになりました。ありがとうございました。',
            romaji: 'Osewa ni narimashita. Arigatou gozaimashita.',
            pt: 'Obrigado por tudo que fez por mim. Muito obrigado.',
            isCorrect: false,
            feedback: 'Gratidão pelo passado é linda, mas não é o momento: a Yumi anunciou um desafio futuro e espera incentivo.'
          },
          {
            id: 'd33-e4-c2',
            jp: 'がんばってください。きをつけて。',
            romaji: 'Ganbatte kudasai. Ki o tsukete.',
            pt: 'Força! Cuide-se.',
            isCorrect: true,
            feedback: 'Isso! がんばってください diante do desafio de uma amiga e きをつけて fechando com cuidado. Incentivo no tom certo.'
          },
          {
            id: 'd33-e4-c3',
            jp: 'おつかれさまでした。よくできました。',
            romaji: 'Otsukaresama deshita. Yoku dekimashita.',
            pt: 'Obrigado pelo esforço de hoje. Muito bem!',
            isCorrect: false,
            feedback: 'Isso reconhece um esforço que já terminou. O trabalho da Yumi começa amanhã: o momento pede がんばってください.'
          }
        ]
      },
      {
        id: 'd33-e5',
        speakerName: 'Sensei',
        speakerAvatar: '👩‍🏫',
        npcJp: 'おつかれさまでした。これからも にほんごを つづけてください。',
        npcRomaji: 'Otsukaresama deshita. Kore kara mo nihongo o tsuzukete kudasai.',
        npcPt: 'Obrigada pelo seu esforço em toda a trilha. Continue com o japonês daqui em diante também.',
        promptPt: 'Agradeça à professora por todo o período de cuidado:',
        choices: [
          {
            id: 'd33-e5-c1',
            jp: 'がんばってください。きをつけてください。',
            romaji: 'Ganbatte kudasai. Ki o tsukete kudasai.',
            pt: 'Força! Cuide-se, por favor.',
            isCorrect: false,
            feedback: 'Para a professora, がんばってください soa como ordem — e não agradece nada. Quem foi cuidado aqui é você.'
          },
          {
            id: 'd33-e5-c2',
            jp: 'おせわになりました。ありがとうございました。',
            romaji: 'Osewa ni narimashita. Arigatou gozaimashita.',
            pt: 'Obrigado por tudo que fez por mim. Muito obrigado.',
            isCorrect: true,
            feedback: 'Gratidão completa: おせわになりました pelo período inteiro de cuidado e ありがとうございました fechando o ciclo.'
          },
          {
            id: 'd33-e5-c3',
            jp: 'また あいましょう。きをつけて。',
            romaji: 'Mata aimashou. Ki o tsukete.',
            pt: 'Vamos nos encontrar de novo. Cuide-se.',
            isCorrect: false,
            feedback: 'またあいましょう e きをつけて são ótimos para a despedida, mas faltou o agradecimento pelo período de cuidado: おせわになりました.'
          }
        ]
      },
      {
        id: 'd33-e6',
        speakerName: 'Yumi',
        speakerAvatar: '👩🏻',
        npcJp: 'じゃあ、また あいましょう。おおさかで まっています。',
        npcRomaji: 'Jaa, mata aimashou. Oosaka de matte imasu.',
        npcPt: 'Então, vamos nos encontrar de novo. Estou te esperando em Osaka.',
        promptPt: 'Feche a trilha: confirme o reencontro e diga que conta com ela daqui em diante também:',
        choices: [
          {
            id: 'd33-e6-c1',
            jp: 'はい、また あいましょう。これからも よろしく おねがいします。',
            romaji: 'Hai, mata aimashou. Kore kara mo yoroshiku onegai shimasu.',
            pt: 'Sim, vamos nos encontrar de novo. Daqui em diante também conto com você.',
            isCorrect: true,
            feedback: 'Despedida completa e formatura celebrada! Reencontro marcado, futuro aberto e a trilha inteira atrás de você. そつぎょう、おめでとう — você chegou ao fim do N5!'
          },
          {
            id: 'd33-e6-c2',
            jp: 'いいえ、もう あいません。ありがとうございました。',
            romaji: 'Iie, mou aimasen. Arigatou gozaimashita.',
            pt: 'Não, não vamos mais nos encontrar. Muito obrigado.',
            isCorrect: false,
            feedback: 'Isso fecha a porta que a Yumi acabou de abrir. A despedida da trilha é com reencontro: またあいましょう.'
          },
          {
            id: 'd33-e6-c3',
            jp: 'はい、また あいましょう。これからも よろしく おねがいしました。',
            romaji: 'Hai, mata aimashou. Kore kara mo yoroshiku onegai shimashita.',
            pt: 'Sim, vamos nos encontrar de novo. Daqui em diante também contei com você.',
            isCorrect: false,
            feedback: 'Quase! O bloco é fixo no presente: よろしくおねがいします, porque o futuro ainda está aberto.'
          }
        ]
      }
    ]
  }
};
