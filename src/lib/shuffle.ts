/**
 * Embaralhamento determinístico com seed.
 *
 * Por quê: nos dados autorais a alternativa correta é sempre a primeira
 * (diálogos e múltipla escolha). Embaralhamos só na exibição, sem tocar
 * nos dados, preservando ids e feedbacks.
 *
 * Seed = `${seedDaSessao}:${idDoExercicio}`:
 * - estável enquanto o aluno está na questão (errar e tentar de novo NÃO
 *   reordena as opções — ele continua vendo o mesmo layout);
 * - nova a cada entrada na lição/diálogo (a seed da sessão é sorteada no
 *   mount da página), então a posição da correta varia entre visitas.
 */

/** Hash FNV-1a de 32 bits: transforma a seed textual em número. */
export function hashSeed(seed: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** PRNG mulberry32: rápido, determinístico e com distribuição uniforme. */
export function mulberry32(seedNumber: number): () => number {
  let state = seedNumber >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher–Yates com seed: mesma seed + mesma lista => mesma ordem, sempre.
 * Não muta a lista original.
 */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const result = [...items];
  const random = mulberry32(hashSeed(seed));
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Seed aleatória de sessão. Chamar uma única vez por mount da página
 * (ex.: `useState(createSessionSeed)`), nunca a cada render.
 */
export function createSessionSeed(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
