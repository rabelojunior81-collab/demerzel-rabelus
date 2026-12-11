// Gate do catálogo — Demerzel's Quant Space.
//
// Compara os contadores declarados em CATALOGO.md e README.md com os dados
// em github-trending/dados/ (fonte da verdade) e com os artefatos
// (pesquisas/omarchy.html, familia/lars.html).
//
// Uso: node scripts/check-catalogo.cjs
//   (rodar a partir da raiz do repositório; pode ser rodado de qualquer lugar)
// Saída: 0 se tudo confere; 1 se algum contador divergir.
// A publicação é reprovada se este gate falhar — ver GOVERNANCE.md §13.
//
// Método: episódios são deduplicados por video_id (os arquivos
// episodes-*.json incluem subconjuntos sobrepostos, ex.: episodes-43-62.json
// e episodes-63.json dentro de episodes-43-63.json); projetos são
// identificados pela URL normalizada do GitHub (owner/repo em minúsculas,
// sem barra final e sem .git). Nenhum número é inventado: tudo é derivado
// dos arquivos de dados do próprio repositório.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DADOS = path.join(ROOT, 'github-trending', 'dados');

function read(p) { return fs.readFileSync(p, 'utf8'); }

function parsePtBr(s) {
  // "2.438" -> 2438 ; "74" -> 74
  return parseInt(String(s).replace(/\./g, ''), 10);
}

function normGithubUrl(u) {
  let s = String(u || '').trim().toLowerCase();
  s = s.replace(/^https?:\/\/(www\.)?github\.com\//, '');
  s = s.replace(/\/+$/, '').replace(/\.git$/, '');
  return s;
}

function semverMax(versions) {
  const cmp = (a, b) => {
    const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
    for (let i = 0; i < 3; i++) { if (pa[i] !== pb[i]) return pa[i] - pb[i]; }
    return 0;
  };
  return versions.sort(cmp).pop();
}

// ---- 1. Contadores derivados dos dados ----
const episodeFiles = fs.readdirSync(DADOS)
  .filter((f) => /^episodes-.*\.json$/.test(f))
  .sort();
const episodesByVideo = new Map();
for (const f of episodeFiles) {
  const d = JSON.parse(read(path.join(DADOS, f)));
  const eps = d.episodes || [d];
  for (const ep of eps) {
    const vid = ep.video_id || ep.youtube_url || `${ep.series || '?'}#${ep.episode}`;
    if (!episodesByVideo.has(vid)) episodesByVideo.set(vid, ep);
  }
}
let appearances = 0;
const unique = new Set();
for (const ep of episodesByVideo.values()) {
  for (const p of ep.projects || []) {
    appearances += 1;
    const u = normGithubUrl(p.github_url);
    if (u) unique.add(u);
  }
}
const computed = {
  episodes: episodesByVideo.size,
  appearances,
  unique: unique.size,
};

const matrix = JSON.parse(read(path.join(DADOS, 'matrix-rabelus.json')));
computed.matrixSwept = matrix.totals.swept;
computed.matrixRelevant = matrix.totals.relevant;
computed.matrixEpisodes = matrix.totals.episodes_swept;

const meta = JSON.parse(read(path.join(DADOS, 'repo-metadata.json')));
computed.metadataTotal = meta.counts.total;

const omarchyHtml = read(path.join(ROOT, 'pesquisas', 'omarchy.html'));
const omarchyVersions = [...omarchyHtml.matchAll(/Omarchy\s+(\d+\.\d+\.\d+)/g)].map((m) => m[1]);
computed.omarchy = semverMax(omarchyVersions);

const larsHtml = read(path.join(ROOT, 'familia', 'lars.html'));
const larsMatch = larsHtml.match(/(\d+)\s+posts de LARS/);
computed.larsPosts = larsMatch ? parseInt(larsMatch[1], 10) : null;

// ---- 2. Contadores declarados em CATALOGO.md e README.md ----
function declared(text, label) {
  const first = (re) => { const m = text.match(re); return m ? m[1] : null; };
  const out = {};
  const ep = first(/(\d+)\s+episódios/);
  if (ep) out.episodes = parseInt(ep, 10);
  const ap = first(/([\d.]+)\s+aparições/);
  if (ap) out.appearances = parsePtBr(ap);
  const un = first(/([\d.]+)\s+projetos únicos/);
  if (un) out.unique = parsePtBr(un);
  const sw = first(/([\d.]+)\s+projetos varridos/);
  if (sw) out.matrixSwept = parsePtBr(sw);
  const rel = first(/(\d+)\s+relevantes/);
  if (rel) out.matrixRelevant = parseInt(rel, 10);
  const me = text.match(/(\d+)\s+de\s+(\d+)\s+episódios/);
  if (me) { out.matrixEpisodes = parseInt(me[1], 10); out.matrixEpisodesTotal = parseInt(me[2], 10); }
  const om = first(/Omarchy\s+(\d+\.\d+\.\d+)/) || first(/versão\s+(\d+\.\d+\.\d+)/);
  if (om) out.omarchy = om;
  const lp = first(/(\d+)\s+posts/);
  if (lp) out.larsPosts = parseInt(lp, 10);
  return out;
}

const catalogo = declared(read(path.join(ROOT, 'CATALOGO.md')), 'CATALOGO.md');
const readme = declared(read(path.join(ROOT, 'README.md')), 'README.md');

// ---- 3. Comparação ----
const CHECKS = [
  { key: 'episodes', label: 'episódios (Wikipedia)', fmt: (v) => String(v) },
  { key: 'appearances', label: 'aparições (Wikipedia)', fmt: (v) => String(v) },
  { key: 'unique', label: 'projetos únicos (Wikipedia)', fmt: (v) => String(v) },
  { key: 'matrixSwept', label: 'projetos varridos (matriz)', fmt: (v) => String(v) },
  { key: 'matrixRelevant', label: 'projetos relevantes (matriz)', fmt: (v) => String(v) },
  { key: 'matrixEpisodes', label: 'episódios varridos (matriz)', fmt: (v) => String(v) },
  { key: 'omarchy', label: 'versão do Omarchy', fmt: (v) => v },
  { key: 'larsPosts', label: 'posts de LARS lidos', fmt: (v) => String(v) },
];

let failures = 0;
console.log('GATE DO CATÁLOGO — Demerzel\'s Quant Space');
console.log('fonte: github-trending/dados/ + artefatos | alvo: CATALOGO.md e README.md');
console.log('------------------------------------------------------------');
for (const c of CHECKS) {
  const expected = computed[c.key];
  const cat = catalogo[c.key];
  const rd = readme[c.key];
  let ok = true;
  const problems = [];
  const notes = [];
  if (expected === null || expected === undefined) { problems.push('não foi possível derivar dos dados'); ok = false; }
  if (cat === undefined) notes.push('CATALOGO.md não declara');
  else if (cat !== expected) { problems.push(`CATALOGO.md diz ${c.fmt(cat)}, dados dizem ${c.fmt(expected)}`); ok = false; }
  if (c.key === 'appearances') {
    // README.md não declara aparições; só o catálogo é conferido aqui
    notes.push('README.md não declara (só o catálogo)');
  } else if (rd === undefined) notes.push('README.md não declara');
  else if (rd !== expected) { problems.push(`README.md diz ${c.fmt(rd)}, dados dizem ${c.fmt(expected)}`); ok = false; }
  if (c.key === 'matrixEpisodes') {
    const catTot = catalogo.matrixEpisodesTotal, rdTot = readme.matrixEpisodesTotal;
    if (catTot !== undefined && catTot !== computed.episodes) { problems.push(`CATALOGO.md diz escopo de ${catTot} episódios, total é ${computed.episodes}`); ok = false; }
    if (rdTot !== undefined && rdTot !== computed.episodes) { problems.push(`README.md diz escopo de ${rdTot} episódios, total é ${computed.episodes}`); ok = false; }
  }
  if (ok) console.log(`  OK    ${c.label}: ${c.fmt(expected)}${notes.length ? ` (${notes.join('; ')})` : ''}`);
  else { failures += 1; console.log(`  FALHA ${c.label}: ${problems.join('; ')}`); }
}
// Consistência interna dos dados: o snapshot de metadados tem que cobrir
// todos os projetos únicos (não é um número declarado no catálogo).
if (computed.metadataTotal !== computed.unique) {
  failures += 1;
  console.log(`  FALHA snapshot de metadados: ${computed.metadataTotal} repositórios, mas ${computed.unique} projetos únicos`);
} else {
  console.log(`  OK    snapshot de metadados cobre os ${computed.unique} projetos únicos`);
}
console.log('------------------------------------------------------------');
if (failures === 0) {
  console.log('GATE: PASS — catálogo e README conferem com os dados.');
  process.exit(0);
} else {
  console.log(`GATE: FAIL — ${failures} divergência(s). Atualize CATALOGO.md/README.md a partir dos dados e rode novamente. Publicação reprovada (GOVERNANCE.md §13).`);
  process.exit(1);
}
