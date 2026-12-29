const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function hashText(text) {
  return crypto.createHash('md5').update(text.trim()).digest('hex').slice(0, 12);
}

const audioDir = path.join(__dirname, '..', 'public', 'audio');
if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

// 1. Coleta todos os textos
const dataDir = path.join(__dirname, '..', 'src', 'data');
const readData = (file) => fs.readFileSync(path.join(dataDir, file), 'utf8');
const kanaContent = readData('kanaData.ts');
const advancedContent = readData('kanaAdvanced.ts');
// Vocabulário e kanji vivem em vários arquivos (vocabularyN5Data*.ts,
// vocabularyN4Data*.ts, kanjiData.ts, kanjiN4Data*.ts): lê todos.
const dataFiles = fs.readdirSync(dataDir).filter((file) => file.endsWith('.ts'));
const kanjiContents = dataFiles
  .filter((file) => file.startsWith('kanji') && !file.endsWith('.test.ts'))
  .map(readData);
const vocabContents = dataFiles
  .filter((file) => file.startsWith('vocabulary') && file !== 'vocabularyData.ts')
  .map(readData);
const modules = fs
  .readdirSync(path.join(dataDir, 'modules'))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => readData(path.join('modules', file)));

const allTexts = new Set();

for (const content of [kanaContent, advancedContent]) {
  for (const m of content.matchAll(/char:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of content.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
}
// Kanji: o áudio fala a leitura em kana (kana:), nunca o kanji em si.
for (const content of kanjiContents) {
  for (const m of content.matchAll(/kana:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
}
for (const content of vocabContents) {
  for (const m of content.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
}

for (const mod of modules) {
  for (const m of mod.matchAll(/audioText:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/fullJp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/npcJp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
}

allTexts.add('こんにちは！にほんごゼロへようこそ！');
// Kanji nunca vai para o áudio: textos com kanji (leitura em kanji misto)
// falam pela leitura em kana (audioText/kana), já coletada acima.
for (const text of [...allTexts]) {
  if (/[㐀-鿿]/.test(text)) allTexts.delete(text);
}
// Remove any empty string
allTexts.delete('');

const textList = Array.from(allTexts);
console.log(`Total de áudios a processar: ${textList.length}`);

const manifest = {};

async function fetchAudio(text) {
  const hash = hashText(text);
  const fileName = `${hash}.mp3`;
  const filePath = path.join(audioDir, fileName);
  const relativeUrl = `/audio/${fileName}`;

  manifest[text] = relativeUrl;

  if (fs.existsSync(filePath) && fs.statSync(filePath).size > 100) {
    return; // Já baixado
  }

  const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  });

  if (!res.ok) {
    throw new Error(`Falha ao baixar "${text}": HTTP ${res.status}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  if (buffer.length <= 100) {
    throw new Error(`Download suspeito para "${text}": só ${buffer.length} bytes`);
  }
  fs.writeFileSync(filePath, buffer);
}

async function run() {
  let completed = 0;
  const failures = [];
  for (let i = 0; i < textList.length; i += 5) {
    const chunk = textList.slice(i, i + 5);
    await Promise.all(
      chunk.map(async (text) => {
        try {
          await fetchAudio(text);
          completed++;
        } catch (err) {
          failures.push(err.message);
          console.warn(`Aviso: ${err.message}`);
        }
      })
    );
    if (completed % 25 === 0 || completed === textList.length) {
      console.log(`Progresso: ${completed}/${textList.length} áudios concluídos...`);
    }
    // Pequena pausa para evitar flood
    await new Promise((r) => setTimeout(r, 60));
  }

  if (failures.length > 0) {
    // Nunca sobrescrever o manifesto com um conjunto incompleto: o app
    // passaria a apontar para MP3 que não existem. Falha alto e claro.
    console.error(
      `\nERRO: ${failures.length} de ${textList.length} áudios falharam. ` +
        'O manifesto NÃO foi atualizado. Rode de novo (os já baixados são reaproveitados).'
    );
    for (const failure of failures.slice(0, 20)) console.error(`  - ${failure}`);
    if (failures.length > 20) console.error(`  ... e mais ${failures.length - 20}`);
    process.exitCode = 1;
    return;
  }

  const manifestPath = path.join(__dirname, '..', 'src', 'data', 'audioManifest.ts');
  const manifestTs =
    'export const AUDIO_MANIFEST: Record<string, string> = ' +
    JSON.stringify(manifest, null, 2) +
    ';\n';
  fs.writeFileSync(manifestPath, manifestTs, 'utf8');
  console.log(`Manifest salvo com sucesso em ${manifestPath}!`);
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
