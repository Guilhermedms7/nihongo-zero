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
const kanaContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'kanaData.ts'), 'utf8');
const vocabContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'vocabularyData.ts'), 'utf8');
const m1 = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'modules', 'module1.ts'), 'utf8');
const m2 = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'modules', 'module2.ts'), 'utf8');
const m3 = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'modules', 'module3.ts'), 'utf8');
const m4 = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'modules', 'module4.ts'), 'utf8');

const allTexts = new Set();

for (const m of kanaContent.matchAll(/char:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
for (const m of kanaContent.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
for (const m of vocabContent.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());

for (const mod of [m1, m2, m3, m4]) {
  for (const m of mod.matchAll(/audioText:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/fullJp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/npcJp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
  for (const m of mod.matchAll(/jp:\s*'([^']+)'/g)) allTexts.add(m[1].trim());
}

allTexts.add('こんにちは！にほんごゼロへようこそ！');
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
  fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
}

async function run() {
  let completed = 0;
  for (let i = 0; i < textList.length; i += 5) {
    const chunk = textList.slice(i, i + 5);
    await Promise.all(
      chunk.map(async (text) => {
        try {
          await fetchAudio(text);
          completed++;
        } catch (err) {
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

  const manifestPath = path.join(__dirname, '..', 'src', 'data', 'audioManifest.ts');
  const manifestTs =
    'export const AUDIO_MANIFEST: Record<string, string> = ' +
    JSON.stringify(manifest, null, 2) +
    ';\n';
  fs.writeFileSync(manifestPath, manifestTs, 'utf8');
  console.log(`Manifest salvo com sucesso em ${manifestPath}!`);
}

run().catch(console.error);
