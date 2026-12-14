/**
 * Builds the curated experiment data for the marketing site from the app's
 * checked content library. Run with:
 *   node scripts/build-labs.mjs
 *
 * Source of truth: ../assets/content/library/lab-reactions.json and
 * practical-guides.json (relative to this Astro project).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const library = resolve(root, 'assets', 'content', 'library');

const reactions = JSON.parse(readFileSync(resolve(library, 'lab-reactions.json'), 'utf8')).items;
const guides = JSON.parse(readFileSync(resolve(library, 'practical-guides.json'), 'utf8')).items;

const en = (value) => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value.en ?? '';
};

const sourceName = (id) => ({
  'ncert-10-en': 'NCERT Class 10',
  'ncert-11-en': 'NCERT Class 11',
  'ncert-12-en': 'NCERT Class 12',
  'cbse-chem-11-12': 'CBSE Classes 11–12',
})[id] ?? id;

const sourceLabel = (item) => {
  const first = item.sources?.[0];
  if (!first) return '';
  return `${sourceName(first.sourceId)} · ${first.section}`;
};

const reactionMeta = {
  'rx-lead-iodide': {
    category: 'reaction',
    categoryLabel: 'Precipitation',
    tags: ['Double displacement', 'Precipitation'],
    palette: { liquid: '#F2D21B', liquidTop: '#F7EBA0', accent: '#F2D21B', bubbles: false, precipitate: true },
  },
  'rx-zinc-sulphuric-acid': {
    category: 'reaction',
    categoryLabel: 'Gas evolution',
    tags: ['Metal + acid', 'Gas test'],
    palette: { liquid: '#E8EEF5', liquidTop: '#F5F8FB', accent: '#6AA8FF', bubbles: true },
  },
  'rx-quicklime-water': {
    category: 'reaction',
    categoryLabel: 'Exothermic',
    tags: ['Combination', 'Exothermic'],
    palette: { liquid: '#DDF3EC', liquidTop: '#F0FAF7', accent: '#34D399', steam: true },
  },
  'rx-ferrous-sulphate-heat': {
    category: 'reaction',
    categoryLabel: 'Decomposition',
    tags: ['Thermal decomposition', 'Colour change'],
    palette: { liquid: '#C9B79C', liquidTop: '#E4D8C6', accent: '#FBBF24', smoke: true },
  },
  'rx-iron-copper-sulphate': {
    category: 'reaction',
    categoryLabel: 'Displacement',
    tags: ['Redox', 'Displacement'],
    palette: { liquid: '#3B82F6', liquidTop: '#60A5FA', accent: '#6AA8FF', precipitate: true },
  },
  'rx-silver-chloride-sunlight': {
    category: 'reaction',
    categoryLabel: 'Photochemical',
    tags: ['Photolysis', 'Colour change'],
    palette: { liquid: '#E9E9F0', liquidTop: '#F7F7FA', accent: '#A78BFA', sunlight: true },
  },
  'rx-tollens-test': {
    category: 'organic',
    categoryLabel: 'Aldehyde test',
    tags: ['Organic test', 'Silver mirror'],
    palette: { liquid: '#E8EEF5', liquidTop: '#F5F8FB', accent: '#C0C0D8', mirror: true },
  },
  'rx-fehling-test': {
    category: 'organic',
    categoryLabel: 'Aldehyde test',
    tags: ['Organic test', 'Red precipitate'],
    palette: { liquid: '#2563EB', liquidTop: '#60A5FA', accent: '#FB923C', precipitate: true },
  },
  'rx-ferric-thiocyanate': {
    category: 'equilibrium',
    categoryLabel: 'Equilibrium',
    tags: ['Le Chatelier', 'Colour change'],
    palette: { liquid: '#B91C1C', liquidTop: '#DC2626', accent: '#F87171' },
  },
  'rx-phenol-bromine-water': {
    category: 'organic',
    categoryLabel: 'Phenol test',
    tags: ['Bromination', 'Precipitate'],
    palette: { liquid: '#F6E8B1', liquidTop: '#FBF3D2', accent: '#FBBF24', precipitate: true },
  },
};

const guideMeta = {
  acid_base_titration: {
    title: 'Acid–base titration',
    category: 'titration',
    categoryLabel: 'Acid–base titration',
    tags: ['Titration', 'Phenolphthalein'],
    palette: { liquid: '#F9A8D4', liquidTop: '#FBCFE8', accent: '#F472B6' },
  },
  kmno4_oxalic_titration: {
    title: 'KMnO₄ vs oxalic acid',
    category: 'titration',
    categoryLabel: 'Redox titration',
    tags: ['Titration', 'KMnO₄'],
    palette: { liquid: '#7C3AED', liquidTop: '#A78BFA', accent: '#A78BFA' },
  },
  hcl_sodium_carbonate_titration: {
    title: 'HCl vs sodium carbonate',
    category: 'titration',
    categoryLabel: 'Acid–base titration',
    tags: ['Titration', 'Methyl orange'],
    palette: { liquid: '#FDBA74', liquidTop: '#FED7AA', accent: '#FB923C' },
  },
  oxygen_preparation: {
    title: 'Preparing oxygen from H₂O₂',
    category: 'preparation',
    categoryLabel: 'Gas preparation',
    tags: ['Catalysis', 'Gas test'],
    palette: { liquid: '#E8EEF5', liquidTop: '#F5F8FB', accent: '#22D3EE', bubbles: true },
  },
};

const selectedReactions = Object.keys(reactionMeta);
const selectedGuides = Object.keys(guideMeta);

const labs = [];

for (const id of selectedReactions) {
  const item = reactions.find((entry) => entry.id === id);
  if (!item) continue;
  const meta = reactionMeta[id];
  labs.push({
    slug: id,
    sourceId: id,
    title: en(item.title),
    category: meta.category,
    categoryLabel: meta.categoryLabel,
    kind: en(item.kind),
    aim: en(item.aim),
    equation: item.equation,
    tags: meta.tags,
    palette: meta.palette,
    requirementsTitle: 'Reactants',
    requirements: (item.reactants ?? []).map(en),
    products: (item.products ?? []).map(en),
    steps: (item.steps ?? []).slice(0, 6).map((step) => ({
      instruction: en(step.instruction),
      observation: en(step.observation),
    })),
    result: en(item.what),
    explanation: en(item.why),
    examPoint: en(item.examPoint),
    realLife: en(item.realLife),
    safety: [],
    limits: [],
    viva: [],
    source: sourceLabel(item),
    review: item.review?.status ?? 'sourceChecked',
  });
}

for (const id of selectedGuides) {
  const item = guides.find((entry) => entry.id === id);
  if (!item) continue;
  const meta = guideMeta[id];
  labs.push({
    slug: id,
    sourceId: id,
    title: meta.title,
    category: meta.category,
    categoryLabel: meta.categoryLabel,
    kind: meta.categoryLabel,
    aim: en(item.aim),
    equation: item.equation,
    tags: meta.tags,
    palette: meta.palette,
    requirementsTitle: 'Chemicals',
    requirements: (item.chemicals ?? []).map((chemical) => {
      const name = en(chemical.name);
      const formula = chemical.formula ? ` (${chemical.formula})` : '';
      const quantity = en(chemical.quantity);
      return quantity ? `${name}${formula} — ${quantity}` : `${name}${formula}`;
    }),
    products: [],
    steps: (item.steps ?? []).slice(0, 6).map((step) => ({
      instruction: en(step.instruction),
      observation: en(step.observation),
    })),
    result: en(item.result),
    explanation: '',
    examPoint: '',
    realLife: '',
    safety: (item.safety ?? []).slice(0, 3).map(en),
    limits: (item.simulationLimits ?? []).slice(0, 2).map(en),
    viva: (item.viva ?? []).slice(0, 2).map((entry) => ({
      question: en(entry.question),
      answer: en(entry.answer),
    })),
    source: sourceLabel(item),
    review: item.review?.status ?? 'sourceChecked',
  });
}

const order = [
  'rx-lead-iodide',
  'acid_base_titration',
  'rx-zinc-sulphuric-acid',
  'kmno4_oxalic_titration',
  'rx-quicklime-water',
  'rx-ferrous-sulphate-heat',
  'rx-iron-copper-sulphate',
  'rx-silver-chloride-sunlight',
  'rx-tollens-test',
  'rx-fehling-test',
  'rx-phenol-bromine-water',
  'rx-ferric-thiocyanate',
  'hcl_sodium_carbonate_titration',
  'oxygen_preparation',
];

labs.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

mkdirSync(resolve(here, '..', 'src', 'data'), { recursive: true });
writeFileSync(resolve(here, '..', 'src', 'data', 'labs.json'), JSON.stringify(labs, null, 2));
console.log(`Wrote src/data/labs.json with ${labs.length} experiments.`);
