export const site = {
  name: 'Virtual Chemistry Lab',
  shortName: 'Chemistry Lab',
  kicker: 'VIRTUAL · CBSE 2026–27',
  description:
    'An interactive virtual chemistry lab for CBSE Classes 9–12: run practicals step by step, revise with syllabus-mapped notes and PYQs, focus with a timer and ask an AI tutor for help.',
  email: 'anshulsain881@gmail.com',
  playUrl:
    'https://play.google.com/store/apps/details?id=com.vlab.virtual_chemistry_lab',
  version: '1.0.1',
  year: 2026,
};

export const navLinks = [
  { label: 'Labs', href: '/labs' },
  { label: 'Learn', href: '/#learn' },
  { label: 'AI Tutor', href: '/#ai-tutor' },
  { label: 'Boards', href: '/#boards' },
  { label: 'About', href: '/about' },
];

export const mobileLinks = [
  ...navLinks,
  { label: 'Focus & progress', href: '/#focus' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
];

export const stats = [
  { value: '18', label: 'Reaction labs' },
  { value: '24', label: 'Practical guides' },
  { value: '34', label: 'Lab reagents' },
  { value: '7', label: 'Boards' },
  { value: '2', label: 'Languages' },
];

export const tools = [
  {
    icon: 'book-open',
    tile: 'tile--blue',
    title: 'Chapter notes',
    text: 'Bilingual notes mapped to your board, class, chapter and topic.',
  },
  {
    icon: 'file-text',
    tile: 'tile--indigo',
    title: 'Previous year questions',
    text: 'PYQs by chapter, year and marks, tagged with the paper they came from.',
  },
  {
    icon: 'clipboard-list',
    tile: 'tile--purple',
    title: 'Practice questions',
    text: 'Textbook-derived questions with difficulty and marks for self-checking.',
  },
  {
    icon: 'flask',
    tile: 'tile--green',
    title: 'Practical guides',
    text: 'Aim, apparatus, chemicals, safety, expected result and viva questions.',
  },
  {
    icon: 'atom',
    tile: 'tile--orange',
    title: 'Concept & reaction cards',
    text: 'Verified formulas, colours, hazards and balanced equations in one place.',
  },
  {
    icon: 'target',
    tile: 'tile--cyan',
    title: 'Exam patterns',
    text: 'Theory and practical marks, question types and chapter weightage.',
  },
];

export const boards = [
  { name: 'CBSE', detail: '2026–27 · Classes 9–12', state: 'Loaded', loaded: true },
  { name: 'UP Board', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
  { name: 'Rajasthan', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
  { name: 'Haryana', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
  { name: 'Uttarakhand', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
  { name: 'CISCE', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
  { name: 'Punjab', detail: '2026–27 · Classes 9–12', state: 'Ready', loaded: false },
];

export const syllabusChips = [
  'Chemical reactions',
  'Acids, bases & salts',
  'Metals & non-metals',
  'Carbon compounds',
  'Mole concept',
  'Atomic structure',
  'Thermodynamics',
  'Equilibrium',
  'Electrochemistry',
  'Coordination compounds',
  'Organic tests',
  'Biomolecules',
];

export const faqs = [
  {
    q: 'Is Virtual Chemistry Lab really free?',
    a: 'Yes. The app is free to download and use. Every virtual lab, practical guide, notes and concept page, practice question, focus session and progress view is open without a subscription, paywall or login. There is no card required to start.',
  },
  {
    q: 'Which boards and classes are covered?',
    a: 'CBSE 2026–27 is loaded for Classes 9, 10, 11 and 12. Syllabi for UP Board, Rajasthan, Haryana, Uttarakhand, Punjab and CISCE are in the content pipeline with per-board academic-year versioning, so new board content arrives as data, not a new app.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. The core study experience — notes, practical guides, virtual labs, bookmarks, focus sessions and progress — is stored on your device and works without a connection. The AI tutor and background content sync need internet because the model runs on a server.',
  },
  {
    q: 'Are the notes and questions mapped to my syllabus?',
    a: 'Everything follows the same structure: board → academic year → class → unit → chapter → topic. Practicals are linked to chapters, and each PYQ carries its year, attempt, paper code, marks and topic. Content also carries a source reference and a review status; only published content reaches the student view.',
  },
  {
    q: 'Can a simulation replace a real lab?',
    a: 'No, and we do not pretend it can. A simulation is for preparation and practice: you add reagents, make mistakes safely, see observations and learn the reasoning before you enter a real laboratory. Every practical guide includes a “virtual vs real” section that says what the simulation simplifies or omits.',
  },
  {
    q: 'Is the AI tutor giving verified answers?',
    a: 'No. Every AI response is labelled “AI Explanation” and is kept separate from reviewed notes, reactions and PYQs. The tutor receives your current board, class, chapter and topic as context, so it can explain in the right place — but you should always cross-check it with the verified content.',
  },
  {
    q: 'Do you collect my data?',
    a: 'There is no account, no ads and no PII. Personal notes, bookmarks, focus sessions and progress stay on your device. If cloud content sync is enabled, the app sends an anonymous install ID with board and class so it can serve the right syllabus. Text reaches the AI server only when you explicitly ask a question.',
  },
  {
    q: 'Which platforms and Android versions are supported?',
    a: 'The app runs on Android 5.0 (Lollipop) and above, and Android is the platform we support today. There is no account wall: your study data is local by default.',
  },
  {
    q: 'How do I get help or report a content issue?',
    a: 'Use the contact page or email us with the board, class, chapter and, if possible, a screenshot. Content corrections are checked against the official syllabus or textbook source before they are published.',
  },
];

export const installSteps = [
  {
    title: 'Install the app',
    text: 'Open the Google Play listing and tap <strong>Install</strong>. The app works on Android 5.0 and above.',
    href: site.playUrl,
    linkLabel: 'Open Google Play',
  },
  {
    title: 'Pick your board and class',
    text: 'Choose <strong>CBSE 2026–27</strong> and your class. The syllabus, chapters and practical list load from your selection.',
  },
  {
    title: 'Start a practical',
    text: 'Open a guide, read the aim and safety, then tap <strong>Start Virtual Lab</strong>. Add reagents yourself and watch the observation update.',
  },
];
