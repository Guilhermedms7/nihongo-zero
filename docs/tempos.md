# Tempos estimados das lições — calibração

Os `estimatedMinutes` de cada lição são calculados pela carga real do
conteúdo, não chutados por módulo. Fórmula (minutos):

| Componente | Peso |
|---|---|
| Base (abrir, navegar, concluir) | 1,0 |
| Teoria | caracteres dos parágrafos + tipBox ÷ 1.000 (~leitura atenta) |
| Exemplo falado na teoria | 0,3 cada |
| Palavra nova apresentada | 0,5 cada |
| Kana novo apresentado | 0,5 cada |
| Exercício de múltipla escolha | 0,8 |
| Exercício de escuta | 1,0 |
| Construtor de frases (blocos) | 1,2 |
| Digitação/produção | 1,5 |
| Shadowing | 1,5 |

Resultado arredondado, mínimo de 5 minutos. Um teste em
`src/data/content.test.ts` ("tempos estimados calibrados pela carga real da
lição") recalcula a fórmula e falha se alguma lição divergir mais de
1 minuto — ao editar conteúdo, recalibre o tempo junto.

## Efeito da calibração (2026-12-29)

- Média por lição: 15,2 → 16,1 min; total da trilha: 2.786 → 2.948 min
  (~49 horas de lições, sem contar diálogos e revisão SRS).
- Lições pesadas (15 palavras novas + teoria longa + 7 exercícios) subiram
  de 17–18 para 19–22 min — era o otimismo apontado na auditoria.
- Lições leves de revisão caíram (ex.: simulados finais de 25–35 para
  18–20 min, alinhados ao tempo declarado das questões + teoria).
- Faixa final: 7–22 min por lição.

Os tempos de simulado (`exam.minutes`) são o tempo declarado das questões
cronometradas e não entram nesta fórmula; o `estimatedMinutes` da lição
inclui teoria e revisão ao redor do simulado.
