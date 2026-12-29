# Áudio — regeneração concluída

> Os MP3 de todo o conteúdo do curso básico (N5 + N4) foram gerados e
> versionados em 2026-12-29 (5.983 textos processados, commit `ea781aa`
> na main). Não há textos pendentes desta etapa.
>
> Para conteúdo futuro: rode `node scripts/generate-audio.cjs` — o
> script coleta os textos de kana, kanji (pela leitura em kana),
> vocabulário e módulos, baixa só os que faltam para `public/audio/` e
> reescreve `src/data/audioManifest.ts`. Se qualquer download falhar, o
> script termina com código de erro e **não** sobrescreve o manifesto,
> para nunca versionar um manifesto incompleto. Depois é commitar
> `public/audio/` + manifesto. Kanji nunca vai para o TTS: leitura em
> kanji misto fala pela leitura em kana.
