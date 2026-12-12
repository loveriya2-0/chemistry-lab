/**
 * Virtual Chemistry Lab - Configuration & Constants
 * Design tokens and app configuration matching Flutter app
 */

export const CONFIG = {
  // App metadata
  app: {
    name: 'Virtual Chemistry Lab',
    shortName: 'VCL',
    version: '1.0.1',
    description: 'Interactive chemistry learning platform with virtual experiments, NCERT-aligned notes, PYQs, and AI tutor for CBSE Classes 9-12'
  },

  // Design tokens matching Flutter LabColors
  colors: {
    primary: '#117A72',
    primarySoft: '#E3F3F0',
    primaryHover: '#0E6B64',
    secondary: '#2872A6',
    teal: '#168C80',
    success: '#17835D',
    danger: '#B42338',
    warning: '#CA7A1B',
    amber: '#9B5A18',
    background: '#F3F7F6',
    surface: '#FFFFFF',
    night: '#102B35',
    bench: '#876044',
    benchDark: '#563B2A',
    ink: '#142D34',
    muted: '#63777B',
    line: 'rgba(20, 45, 52, 0.08)',
    glass: '#B8D8E6',
    // Class accents
    class9: '#168C80',
    class10: '#2872A6',
    class11: '#9B5A18',
    class12: '#B42338',
  },

  // Boards supported
  boards: [
    { id: 'cbse', name: 'CBSE', available: true },
    { id: 'up', name: 'UP Board', available: false, comingSoon: true },
    { id: 'rajasthan', name: 'Rajasthan', available: false, comingSoon: true },
    { id: 'haryana', name: 'Haryana', available: false, comingSoon: true },
    { id: 'cisce', name: 'CISCE', available: false, comingSoon: true },
    { id: 'punjab', name: 'Punjab', available: false, comingSoon: true },
    { id: 'uttarakhand', name: 'Uttarakhand', available: false, comingSoon: true },
  ],

  // Classes available
  classes: [9, 10, 11, 12],

  // Module definitions matching the 15 modules in the app
  modules: [
    {
      id: 'notes',
      icon: '📖',
      title: { en: 'Chemistry Notes', hi: 'रसायन नोट्स' },
      description: { en: 'Chapter-wise NCERT-aligned notes with diagrams and key concepts', hi: 'आरेख और प्रमुख अवधारणाओं के साथ अध्यायवार NCERT-संरेखित नोट्स' },
      tags: { en: ['NCERT', 'Diagrams', 'Concepts'], hi: ['NCERT', 'आरेख', 'अवधारणाएं'] }
    },
    {
      id: 'topics',
      icon: '📚',
      title: { en: 'Chapter-wise Topics', hi: 'अध्यायवार विषय' },
      description: { en: 'Structured topic breakdown for every chapter with learning objectives', hi: 'सीखने के उद्देश्यों के साथ प्रत्येक अध्याय के लिए संरचित विषय विवरण' },
      tags: { en: ['Structured', 'Objectives', 'Syllabus'], hi: ['संरचित', 'उद्देश्य', 'पाठ्यक्रम'] }
    },
    {
      id: 'reactions',
      icon: '⚗️',
      title: { en: 'Chemical Reactions', hi: 'रासायनिक अभिक्रियाएं' },
      description: { en: 'Balanced equations, reaction types, and mechanisms with visual animations', hi: 'दृश्य एनिमेशन के साथ संतुलित समीकरण, अभिक्रिया प्रकार, और तंत्र' },
      tags: { en: ['Equations', 'Mechanisms', 'Animations'], hi: ['समीकरण', 'तंत्र', 'एनिमेशन'] }
    },
    {
      id: 'formulas',
      icon: '📐',
      title: { en: 'Important Formulas', hi: 'महत्वपूर्ण सूत्र' },
      description: { en: 'Quick-reference formula sheets organized by chapter and topic', hi: 'अध्याय और विषय के अनुसार व्यवस्थित त्वरित-संदर्भ सूत्र शीट्स' },
      tags: { en: ['Quick Ref', 'By Chapter', 'Exam Ready'], hi: ['त्वरित संदर्भ', 'अध्यायवार', 'परीक्षा के लिए तैयार'] }
    },
    {
      id: 'revision',
      icon: '📝',
      title: { en: 'Revision Notes', hi: 'पुनरीक्षण नोट्स' },
      description: { en: 'Condensed high-yield notes for last-minute revision before exams', hi: 'परीक्षा से पहले अंतिम क्षण के पुनरीक्षण के लिए संक्षिप्त उच्च-उपज नोट्स' },
      tags: { en: ['Condensed', 'High Yield', 'Exam Prep'], hi: ['संक्षिप्त', 'उच्च उपज', 'परीक्षा तैयारी'] }
    },
    {
      id: 'questions',
      icon: '❓',
      title: { en: 'Question Bank / MCQs', hi: 'प्रश्न बैंक / बहुविकल्पीय' },
      description: { en: 'Thousands of practice MCQs with instant feedback and explanations', hi: 'त्वरित प्रतिक्रिया और व्याख्या के साथ हजारों अभ्यास बहुविकल्पीय प्रश्न' },
      tags: { en: ['MCQs', 'Instant Feedback', 'Explanations'], hi: ['बहुविकल्पीय', 'त्वरित प्रतिक्रिया', 'व्याख्याएं'] }
    },
    {
      id: 'pyqs',
      icon: '📋',
      title: { en: 'Previous Year Questions', hi: 'पिछले वर्षों के प्रश्न' },
      description: { en: 'Official board papers (2019-2024) with importance ratings and model answers', hi: 'आधिकारिक बोर्ड पेपर (2019-2024) महत्व रेटिंग और मॉडल उत्तर के साथ' },
      tags: { en: ['Official Papers', '2019-2024', 'Model Answers'], hi: ['आधिकारिक पेपर', '2019-2024', 'मॉडल उत्तर'] }
    },
    {
      id: 'virtual-lab',
      icon: '🧪',
      title: { en: 'Virtual Lab', hi: 'आभासी प्रयोगशाला' },
      description: { en: 'Interactive simulations with drag-drop chemicals, real-time observations, safety warnings', hi: 'ड्रैग-ड्रॉप रसायन, रीयल-टाइम अवलोकन, सुरक्षा चेतावनियों के साथ इंटरैक्टिव सिमुलेशन' },
      tags: { en: ['Drag & Drop', 'Real-time', 'Safety'], hi: ['ड्रैग-ड्रॉप', 'रीयल-टाइम', 'सुरक्षा'] }
    },
    {
      id: 'viva',
      icon: '🎤',
      title: { en: 'Viva Questions', hi: 'मौखिक प्रश्न' },
      description: { en: 'Common practical viva questions with model answers and marking hints', hi: 'मॉडल उत्तर और अंकन संकेतों के साथ सामान्य प्रायोगिक मौखिक प्रश्न' },
      tags: { en: ['Practical Viva', 'Model Answers', 'Marking'], hi: ['प्रायोगिक मौखिक', 'मॉडल उत्तर', 'अंकन'] }
    },
    {
      id: 'ai-tutor',
      icon: '🤖',
      title: { en: 'AI Tutor', hi: 'AI ट्यूटर' },
      description: { en: 'Claude-powered explanations, step-by-step solutions, and practice quizzes', hi: 'क्लॉड-संचालित व्याख्याएं, चरण-दर-चरण समाधान, और अभ्यास क्विज़' },
      tags: { en: ['Claude AI', 'Explanations', 'Quizzes'], hi: ['क्लॉड AI', 'व्याख्याएं', 'क्विज़'] }
    },
    {
      id: 'focus',
      icon: '⏱️',
      title: { en: 'Focus Mode / Timer', hi: 'फोकस मोड / टाइमर' },
      description: { en: 'Pomodoro timer with session tracking, accuracy recording, and streak counter', hi: 'सत्र ट्रैकिंग, सटीकता रिकॉर्डिंग, और स्ट्रीक काउंटर के साथ पोमोडोरो टाइमर' },
      tags: { en: ['Pomodoro', 'Tracking', 'Streaks'], hi: ['पोमोडोरो', 'ट्रैकिंग', 'स्ट्रीक्स'] }
    },
    {
      id: 'dashboard',
      icon: '📊',
      title: { en: 'Progress Dashboard', hi: 'प्रगति डैशबोर्ड' },
      description: { en: 'Visual progress tracking with chapter completion, weak areas, and study path', hi: 'अध्याय पूर्णता, कमजोर क्षेत्रों, और अध्ययन पथ के साथ दृश्य प्रगति ट्रैकिंग' },
      tags: { en: ['Visual', 'Weak Areas', 'Study Path'], hi: ['दृश्य', 'कमजोर क्षेत्र', 'अध्ययन पथ'] }
    },
    {
      id: 'bookmarks',
      icon: '🔖',
      title: { en: 'Personal Notes / Bookmarks', hi: 'व्यक्तिगत नोट्स / बुकमार्क' },
      description: { en: 'Save custom notes, bookmark topics, and create personalized study collections', hi: 'कस्टम नोट्स सहेजें, विषय बुकमार्क करें, और व्यक्तिगत अध्ययन संग्रह बनाएं' },
      tags: { en: ['Custom Notes', 'Bookmarks', 'Collections'], hi: ['कस्टम नोट्स', 'बुकमार्क', 'संग्रह'] }
    },
    {
      id: 'revision-queue',
      icon: '🔄',
      title: { en: 'Revision Queue', hi: 'पुनरीक्षण कतार' },
      description: { en: 'Spaced repetition queue based on your performance and exam dates', hi: 'आपके प्रदर्शन और परीक्षा तिथियों पर आधारित स्पेस्ड रिपीटिशन कतार' },
      tags: { en: ['Spaced Repetition', 'Smart Queue', 'Exam Dates'], hi: ['स्पेस्ड रिपीटिशन', 'स्मार्ट कतार', 'परीक्षा तिथियां'] }
    },
    {
      id: 'mock-tests',
      icon: '📝',
      title: { en: 'Mock Tests', hi: 'मॉक टेस्ट' },
      description: { en: 'Full-length timed mock tests with detailed analysis and rank prediction', hi: 'विस्तृत विश्लेषण और रैंक भविष्यवाणी के साथ पूर्ण-लंबाई समयबद्ध मॉक टेस्ट' },
      tags: { en: ['Timed', 'Analysis', 'Rank Prediction'], hi: ['समयबद्ध', 'विश्लेषण', 'रैंक भविष्यवाणी'] }
    }
  ],

  // Practical data for demo (subset of actual app data)
  practicals: [
    {
      id: 'ph-determination',
      title: { en: 'pH Determination', hi: 'pH निर्धारण' },
      description: { en: 'Determine pH of various solutions using pH paper and universal indicator', hi: 'pH पेपर और यूनिवर्सल इंडिकेटर का उपयोग करके विभिन्न घोलों का pH निर्धारित करें' },
      class: 10,
      chapter: 'Acids, Bases and Salts',
      chapterId: 'ch2',
      topic: 'pH Scale',
      topicId: 'ph-scale',
      icon: '🧪',
      color: '#117A72',
      duration: 15,
      difficulty: 'easy',
      chemicals: ['HCl', 'NaOH', 'CH3COOH', 'Water', 'Universal Indicator'],
      steps: 8,
      tags: ['pH', 'Indicator', 'Acid-Base']
    },
    {
      id: 'acid-base-titration',
      title: { en: 'Acid-Base Titration', hi: 'अम्ल-क्षार टाइट्रेशन' },
      description: { en: 'Standardize NaOH solution and determine concentration of unknown acid', hi: 'NaOH घोल को मानकीकृत करें और अज्ञात अम्ल की सांद्रता निर्धारित करें' },
      class: 11,
      chapter: 'Equilibrium',
      chapterId: 'ch7',
      topic: 'Titration',
      topicId: 'titration',
      icon: '⚗️',
      color: '#2872A6',
      duration: 25,
      difficulty: 'medium',
      chemicals: ['NaOH', 'Oxalic Acid', 'Phenolphthalein', 'Unknown Acid'],
      steps: 12,
      tags: ['Titration', 'Standardization', 'Equivalence Point']
    },
    {
      id: 'salt-analysis',
      title: { en: 'Salt Analysis (Cation)', hi: 'लवण विश्लेषण (केशन)' },
      description: { en: 'Identify cations in unknown salt through systematic qualitative analysis', hi: 'व्यवस्थित गुणात्मक विश्लेषण के माध्यम से अज्ञात लवण में कैटायन की पहचान करें' },
      class: 12,
      chapter: 'd and f Block Elements',
      chapterId: 'ch8',
      topic: 'Qualitative Analysis',
      topicId: 'qualitative-analysis',
      icon: '🔬',
      color: '#9B5A18',
      duration: 30,
      difficulty: 'hard',
      chemicals: ['Unknown Salt', 'HCl', 'H2S', 'NH4OH', '(NH4)2S', 'HNO3'],
      steps: 15,
      tags: ['Qualitative', 'Cations', 'Group Separation']
    },
    {
      id: 'preparation-aso2',
      title: { en: 'Preparation of SO₂ Gas', hi: 'SO₂ गैस की तैयारी' },
      description: { en: 'Prepare sulfur dioxide gas and study its properties', hi: 'सल्फर डाइऑक्साइड गैस तैयार करें और इसके गुणों का अध्ययन करें' },
      class: 10,
      chapter: 'Acids, Bases and Salts',
      chapterId: 'ch2',
      topic: 'Gas Preparation',
      topicId: 'gas-preparation',
      icon: '💨',
      color: '#117A72',
      duration: 20,
      difficulty: 'medium',
      chemicals: ['Cu', 'Conc. H2SO4', 'Water', 'KMnO4', 'K2Cr2O7'],
      steps: 10,
      tags: ['Gas', 'Redox', 'Properties']
    },
    {
      id: 'electrolysis-water',
      title: { en: 'Electrolysis of Water', hi: 'जल का विद्युत-अपघटन' },
      description: { en: 'Decompose water into hydrogen and oxygen using electric current', hi: 'विद्युत धारा का उपयोग करके जल को हाइड्रोजन और ऑक्सीजन में विघटित करें' },
      class: 9,
      chapter: 'Matter in Our Surroundings',
      chapterId: 'ch1',
      topic: 'Electrolysis',
      topicId: 'electrolysis',
      icon: '⚡',
      color: '#168C80',
      duration: 15,
      difficulty: 'easy',
      chemicals: ['Water', 'H2SO4 (dilute)', 'Graphite Electrodes'],
      steps: 7,
      tags: ['Electrolysis', 'Decomposition', 'Gases']
    },
    {
      id: 'displacement-reaction',
      title: { en: 'Displacement Reaction', hi: 'विस्थापन अभिक्रिया' },
      description: { en: 'Observe displacement reactions of metals with salt solutions', hi: 'धातुओं की लवण घोलों के साथ विस्थापन अभिक्रियाओं का अवलोकन करें' },
      class: 10,
      chapter: 'Chemical Reactions and Equations',
      chapterId: 'ch1',
      topic: 'Displacement Reactions',
      topicId: 'displacement-reactions',
      icon: '🔄',
      color: '#117A72',
      duration: 15,
      difficulty: 'easy',
      chemicals: ['Zn', 'CuSO4', 'Fe', 'CuSO4', 'Cu', 'AgNO3'],
      steps: 8,
      tags: ['Displacement', 'Reactivity Series', 'Redox']
    },
    {
      id: 'preparation-nh3',
      title: { en: 'Preparation of NH₃ Gas', hi: 'NH₃ गैस की तैयारी' },
      description: { en: 'Prepare ammonia gas and test its properties', hi: 'अमोनिया गैस तैयार करें और इसके गुणों का परीक्षण करें' },
      class: 11,
      chapter: 'The p-Block Elements',
      chapterId: 'ch7',
      topic: 'Ammonia',
      topicId: 'ammonia',
      icon: '💨',
      color: '#2872A6',
      duration: 20,
      difficulty: 'medium',
      chemicals: ['NH4Cl', 'Ca(OH)2', 'HCl', 'CuSO4', 'Nessler\'s Reagent'],
      steps: 10,
      tags: ['Gas', 'p-Block', 'Properties']
    },
    {
      id: 'esterification',
      title: { en: 'Esterification Reaction', hi: 'एस्टरीकरण अभिक्रिया' },
      description: { en: 'Prepare ethyl ethanoate from ethanol and ethanoic acid', hi: 'इथेनॉल और एथेनोइक अम्ल से एथिल एथेनोएट तैयार करें' },
      class: 12,
      chapter: 'Alcohols, Phenols and Ethers',
      chapterId: 'ch11',
      topic: 'Esters',
      topicId: 'esters',
      icon: '🍎',
      color: '#B42338',
      duration: 25,
      difficulty: 'medium',
      chemicals: ['Ethanol', 'Ethanoic Acid', 'Conc. H2SO4', 'NaHCO3'],
      steps: 9,
      tags: ['Esterification', 'Organic', 'Condensation']
    },
    {
      id: 'iodine-clock',
      title: { en: 'Iodine Clock Reaction', hi: 'आयोडीन घड़ी अभिक्रिया' },
      description: { en: 'Study reaction kinetics using the iodine clock reaction', hi: 'आयोडीन घड़ी अभिक्रिया का उपयोग करके अभिक्रिया कैनेटिक्स का अध्ययन करें' },
      class: 12,
      chapter: 'Chemical Kinetics',
      chapterId: 'ch4',
      topic: 'Rate of Reaction',
      topicId: 'rate-of-reaction',
      icon: '⏱️',
      color: '#B42338',
      duration: 20,
      difficulty: 'hard',
      chemicals: ['KIO3', 'Na2S2O3', 'Starch', 'H2SO4', 'KI'],
      steps: 10,
      tags: ['Kinetics', 'Rate Law', 'Clock Reaction']
    },
    {
      id: 'chromatography',
      title: { en: 'Paper Chromatography', hi: 'पेपर क्रोमैटोग्राफी' },
      description: { en: 'Separate colored components of ink using paper chromatography', hi: 'पेपर क्रोमैटोग्राफी का उपयोग करके स्याही के रंगीन घटकों को अलग करें' },
      class: 11,
      chapter: 'Some Basic Concepts of Chemistry',
      chapterId: 'ch1',
      topic: 'Separation Techniques',
      topicId: 'separation-techniques',
      icon: '🎨',
      color: '#2872A6',
      duration: 20,
      difficulty: 'easy',
      chemicals: ['Ink', 'Water', 'Ethanol', 'Chromatography Paper'],
      steps: 8,
      tags: ['Chromatography', 'Separation', 'Rf Value']
    }
  ],

  // Chapter mapping for filter
  chapters: {
    9: [
      { id: 'ch1', name: { en: 'Matter in Our Surroundings', hi: 'हमारे आस-पास पदार्थ' } },
      { id: 'ch2', name: { en: 'Is Matter Around Us Pure?', hi: 'क्या हमारे आस-पास का पदार्थ शुद्ध है?' } },
      { id: 'ch3', name: { en: 'Atoms and Molecules', hi: 'परमाणु और अणु' } },
      { id: 'ch4', name: { en: 'Structure of the Atom', hi: 'परमाणु की संरचना' } }
    ],
    10: [
      { id: 'ch1', name: { en: 'Chemical Reactions and Equations', hi: 'रासायनिक अभिक्रियाएं और समीकरण' } },
      { id: 'ch2', name: { en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षार और लवण' } },
      { id: 'ch3', name: { en: 'Metals and Non-metals', hi: 'धातु और अधातु' } },
      { id: 'ch4', name: { en: 'Carbon and its Compounds', hi: 'कार्बन और उसके यौगिक' } },
      { id: 'ch5', name: { en: 'Periodic Classification of Elements', hi: 'तत्वों का आवर्त वर्गीकरण' } }
    ],
    11: [
      { id: 'ch1', name: { en: 'Some Basic Concepts of Chemistry', hi: 'रसायन विज्ञान की कुछ मूल अवधारणाएं' } },
      { id: 'ch2', name: { en: 'Structure of Atom', hi: 'परमाणु की संरचना' } },
      { id: 'ch3', name: { en: 'Classification of Elements', hi: 'तत्वों का वर्गीकरण' } },
      { id: 'ch4', name: { en: 'Chemical Bonding', hi: 'रासायनिक बंधन' } },
      { id: 'ch5', name: { en: 'States of Matter', hi: 'पदार्थ की अवस्थाएं' } },
      { id: 'ch6', name: { en: 'Thermodynamics', hi: 'ऊष्मागतिकी' } },
      { id: 'ch7', name: { en: 'Equilibrium', hi: 'साम्यावस्था' } },
      { id: 'ch8', name: { en: 'Redox Reactions', hi: 'रेडॉक्स अभिक्रियाएं' } },
      { id: 'ch9', name: { en: 'Hydrogen', hi: 'हाइड्रोजन' } },
      { id: 'ch10', name: { en: 's-Block Elements', hi: 's-ब्लॉक तत्व' } },
      { id: 'ch11', name: { en: 'p-Block Elements', hi: 'p-ब्लॉक तत्व' } },
      { id: 'ch12', name: { en: 'Organic Chemistry - Basic Principles', hi: 'कार्बनिक रसायन - मूल सिद्धांत' } },
      { id: 'ch13', name: { en: 'Hydrocarbons', hi: 'हाइड्रोकार्बन' } },
      { id: 'ch14', name: { en: 'Environmental Chemistry', hi: 'पर्यावरण रसायन' } }
    ],
    12: [
      { id: 'ch1', name: { en: 'Solid State', hi: 'ठोस अवस्था' } },
      { id: 'ch2', name: { en: 'Solutions', hi: 'विलयन' } },
      { id: 'ch3', name: { en: 'Electrochemistry', hi: 'विद्युत रसायन' } },
      { id: 'ch4', name: { en: 'Chemical Kinetics', hi: 'रासायनिक कैनेटिक्स' } },
      { id: 'ch5', name: { en: 'Surface Chemistry', hi: 'पृष्ठ रसायन' } },
      { id: 'ch6', name: { en: 'General Principles of Isolation', hi: 'निष्कर्षण के सामान्य सिद्धांत' } },
      { id: 'ch7', name: { en: 'p-Block Elements', hi: 'p-ब्लॉक तत्व' } },
      { id: 'ch8', name: { en: 'd and f Block Elements', hi: 'd और f-ब्लॉक तत्व' } },
      { id: 'ch9', name: { en: 'Coordination Compounds', hi: 'उपसहसंयोजी यौगिक' } },
      { id: 'ch10', name: { en: 'Haloalkanes and Haloarenes', hi: 'हेलोएल्केन और हेलोएरीन' } },
      { id: 'ch11', name: { en: 'Alcohols, Phenols and Ethers', hi: 'अल्कोहल, फिनोल और ईथर' } },
      { id: 'ch12', name: { en: 'Aldehydes, Ketones and Carboxylic Acids', hi: 'ऐल्डिहाइड, कीटोन और कार्बोक्सिलिक अम्ल' } },
      { id: 'ch13', name: { en: 'Amines', hi: 'ऐमीन' } },
      { id: 'ch14', name: { en: 'Biomolecules', hi: 'जैव अणु' } },
      { id: 'ch15', name: { en: 'Polymers', hi: 'पॉलिमर' } },
      { id: 'ch16', name: { en: 'Chemistry in Everyday Life', hi: 'दैनिक जीवन में रसायन' } }
    ]
  },

  // Quiz questions for demo
  quizQuestions: [
    {
      id: 'q1',
      question: { en: 'What is the pH of a neutral solution at 25°C?', hi: '25°C पर एक उदासीन घोल का pH क्या होता है?' },
      options: {
        en: ['6', '7', '8', 'Depends on the solution'],
        hi: ['6', '7', '8', 'घोल पर निर्भर करता है']
      },
      correct: 1,
      explanation: { en: 'At 25°C, a neutral solution has [H⁺] = [OH⁻] = 10⁻⁷ M, so pH = 7.', hi: '25°C पर, एक उदासीन घोल में [H⁺] = [OH⁻] = 10⁻⁷ M होता है, इसलिए pH = 7।' },
      topic: 'pH Scale',
      difficulty: 'easy'
    },
    {
      id: 'q2',
      question: { en: 'Which indicator is commonly used in strong acid-strong base titration?', hi: 'प्रबल अम्ल-प्रबल क्षार टाइट्रेशन में कौन सा इंडिकेटर आमतौर पर उपयोग किया जाता है?' },
      options: {
        en: ['Methyl orange', 'Phenolphthalein', 'Bromothymol blue', 'Litmus'],
        hi: ['मिथाइल ऑरेंज', 'फिनोल्फथेलिन', 'ब्रोमोथाइमोल ब्लू', 'लिटमस']
      },
      correct: 1,
      explanation: { en: 'Phenolphthalein changes color at pH 8.2-10, ideal for strong acid-strong base equivalence point (~pH 7).', hi: 'फिनोल्फथेलिन pH 8.2-10 पर रंग बदलता है, जो प्रबल अम्ल-प्रबल क्षार तुल्यता बिंदु (~pH 7) के लिए आदर्श है।' },
      topic: 'Titration',
      difficulty: 'medium'
    },
    {
      id: 'q3',
      question: { en: 'What gas is produced when zinc reacts with dilute HCl?', hi: 'जब जिंक तनु HCl से अभिक्रिया करता है तो कौन सी गैस उत्पन्न होती है?' },
      options: {
        en: ['Oxygen', 'Hydrogen', 'Chlorine', 'Zinc chloride'],
        hi: ['ऑक्सीजन', 'हाइड्रोजन', 'क्लोरीन', 'जिंक क्लोराइड']
      },
      correct: 1,
      explanation: { en: 'Zn + 2HCl → ZnCl₂ + H₂↑. Hydrogen gas is evolved.', hi: 'Zn + 2HCl → ZnCl₂ + H₂↑। हाइड्रोजन गैस मुक्त होती है।' },
      topic: 'Displacement Reactions',
      difficulty: 'easy'
    },
    {
      id: 'q4',
      question: { en: 'The Iodine Clock reaction is used to study:', hi: 'आयोडीन घड़ी अभिक्रिया का उपयोग किसका अध्ययन करने के लिए किया जाता है?' },
      options: {
        en: ['Thermodynamics', 'Electrochemistry', 'Chemical Kinetics', 'Organic Synthesis'],
        hi: ['ऊष्मागतिकी', 'विद्युत रसायन', 'रासायनिक कैनेटिक्स', 'कार्बनिक संश्लेषण']
      },
      correct: 2,
      explanation: { en: 'The iodine clock reaction demonstrates reaction kinetics - the time delay before color change depends on reactant concentrations and rate constants.', hi: 'आयोडीन घड़ी अभिक्रिया अभिक्रिया कैनेटिक्स को दर्शाती है - रंग परिवर्तन से पहले का समय विलंब अभिकारक सांद्रता और दर स्थिरांक पर निर्भर करता है।' },
      topic: 'Rate of Reaction',
      difficulty: 'hard'
    },
    {
      id: 'q5',
      question: { en: 'What is the product of esterification of ethanol with ethanoic acid?', hi: 'इथेनॉल के एथेनोइक अम्ल के साथ एस्टरीकरण का उत्पाद क्या है?' },
      options: {
        en: ['Ethyl ethanoate', 'Methyl ethanoate', 'Ethyl methanoate', 'Water'],
        hi: ['एथिल एथेनोएट', 'मिथाइल एथेनोएट', 'एथिल मिथेनोएट', 'जल']
      ],
      correct: 0,
      explanation: { en: 'CH₃CH₂OH + CH₃COOH → CH₃COOCH₂CH₃ + H₂O. Ethyl ethanoate (ester) is formed.', hi: 'CH₃CH₂OH + CH₃COOH → CH₃COOCH₂CH₃ + H₂O। एथिल एथेनोएट (एस्टर) बनता है।' },
      topic: 'Esters',
      difficulty: 'medium'
    }
  ],

  // i18n strings (matching Flutter app_strings.dart)
  i18n: {
    en: {
      // Hero
      'hero.badge': 'Virtual Chemistry Lab',
      'hero.title': 'Do real chemistry practicals safely',
      'hero.description': 'Interactive virtual experiments, NCERT-aligned notes, chapter-wise PYQs, AI tutor, and progress tracking — all matched to your CBSE syllabus for Classes 9–12.',
      'hero.ctaPrimary': 'Explore Lab',
      'hero.ctaSecondary': 'Try Interactive Demo',
      'hero.statClasses': 'Classes (9-12)',
      'hero.statChapters': 'Chapters',
      'hero.statPracticals': 'Virtual Practicals',
      'hero.statQuestions': 'Practice Questions',
      'hero.tagline': 'Do real practicals safely',

      // Features
      'features.tag': 'All Modules',
      'features.title': 'Everything You Need to Master Chemistry',
      'features.description': 'Comprehensive modules covering the complete CBSE curriculum with interactive tools for deep learning',

      // Classes
      'classes.tag': 'Your Syllabus',
      'classes.title': 'Choose Your Class',
      'classes.description': 'Official CBSE 2026-27 syllabus with chapter-wise content, practicals, and exam preparation',
      'classes.allClasses': 'All Classes',
      'classes.allChapters': 'All Chapters',

      // Demo
      'demo.tag': 'Try It Now',
      'demo.title': 'Interactive Demo',
      'demo.description': 'Experience the virtual lab — select a practical and run the simulation',
      'demo.searchLabel': 'Search practicals',
      'demo.filterClass': 'Class',
      'demo.filterChapter': 'Chapter',
      'demo.selectPractical': 'Select a Practical',
      'demo.selectPracticalHint': 'Choose a practical from the list to start the interactive simulation',
      'demo.featureDragDrop': 'Drag & Drop Chemicals',
      'demo.featureRealTime': 'Real-time Observations',
      'demo.featureSmartWarning': 'Smart Warnings',
      'demo.featureFocusMode': 'Focus Mode Timer',

      // Dashboard
      'dashboard.tag': 'Student Dashboard',
      'dashboard.title': 'Track Your Progress',
      'dashboard.description': 'Personalized study path with progress tracking, revision queue, and focus sessions',
      'dashboard.studyPath': 'Study Path',
      'dashboard.guided': 'Guided',
      'dashboard.learn': 'Learn',
      'dashboard.learnDesc': 'Chapter notes & concepts',
      'dashboard.notes': 'My Notes',
      'dashboard.notesDesc': 'Personal notes & bookmarks',
      'dashboard.practice': 'Practice',
      'dashboard.practiceDesc': 'MCQs & question bank',
      'dashboard.lab': 'Lab',
      'dashboard.labDesc': 'Virtual practicals',
      'dashboard.revise': 'Revise',
      'dashboard.reviseDesc': 'Revision queue & PYQs',
      'dashboard.progress': 'Progress Overview',
      'dashboard.class10': 'Class 10',
      'dashboard.chaptersDone': 'Chapters Done',
      'dashboard.topicsDone': 'Topics Done',
      'dashboard.practicalsDone': 'Practicals Done',
      'dashboard.recent': 'Recently Studied',
      'dashboard.focus': 'Focus Mode',
      'dashboard.focusSession': 'Focus Session',
      'dashboard.minToday': 'min today',
      'dashboard.dayStreak': 'day streak',
      'dashboard.sessionsDone': 'sessions',

      // Recent items
      'recent.ch1': 'Ch 1: Chemical Reactions',
      'recent.t1': 'Types of Chemical Reactions',
      'recent.ch2': 'Ch 2: Acids, Bases & Salts',
      'recent.t2': 'pH Scale & Indicators',
      'recent.t3': 'Balancing Equations',
      'recent.today': 'Today',
      'recent.yesterday': 'Yesterday',
      'recent.2days': '2 days ago',

      // About
      'about.tag': 'About',
      'about.title': 'Built for Real Learning',
      'about.description': 'Every piece of content is verified against NCERT textbooks and official CBSE curriculum',
      'about.verified.title': 'Source-Verified Content',
      'about.verified.desc': 'All notes, questions, and practical procedures are written from NCERT textbooks and checked against official CBSE 2026-27 curriculum documents.',
      'about.offline.title': 'Works Offline',
      'about.offline.desc': 'All content is stored locally on your device. No account needed, no personal data collected. Your progress stays private.',
      'about.bilingual.title': 'Bilingual (English & Hindi)',
      'about.bilingual.desc': 'Complete UI and content in both languages. Switch instantly — search works in both languages too.',
      'about.ai.title': 'AI Tutor Integration',
      'about.ai.desc': 'Optional AI tutor for explanations, step-by-step solutions, and practice quizzes. Clearly labeled as AI-generated — verified content shown separately.',
      'about.practical.title': 'Real Lab Preparation',
      'about.practical.desc': 'Virtual simulations match actual school lab procedures — chemicals, apparatus, observations, and safety notes. Prepares you for real practical exams.',
      'about.exam.title': 'Exam-Focused',
      'about.exam.desc': 'Chapter weightage, PYQs from official papers (2019-2024), importance ratings, and model answers with marking scheme references.',

      // CTA
      'cta.title': 'Ready to Start Learning?',
      'cta.description': 'Download the Virtual Chemistry Lab app and access all features offline. Available for Android.',
      'cta.download': 'Download for Android',
      'cta.github': 'View on GitHub',

      // Footer
      'footer.tagline': 'Interactive chemistry learning for CBSE Classes 9–12. Virtual experiments, verified notes, and exam preparation.',
      'footer.navApp': 'App',
      'footer.features': 'Features',
      'footer.classes': 'Classes',
      'footer.whatif': 'WhatIf Sandbox',
      'footer.dashboard': 'Dashboard',
      'footer.demo': 'Interactive Demo',
      'footer.navContent': 'Content',
      'footer.notes': 'Chemistry Notes',
      'footer.reactions': 'Chemical Reactions',
      'footer.formulas': 'Important Formulas',
      'footer.pyqs': 'Previous Year Questions',
      'footer.practicals': 'Virtual Practicals',
      'footer.navSupport': 'Support',
      'footer.faq': 'FAQ',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.contact': 'Contact Us',
      'footer.navLegal': 'Legal',
      'footer.disclaimer': 'Disclaimer',
      'footer.sources': 'Content Sources',
      'footer.license': 'License',
      'footer.copyright': '© 2025 Virtual Chemistry Lab. All content verified from NCERT & official CBSE curriculum.',
      'footer.disclaimerText': 'This is a demo website. The actual app is available for Android download. Virtual simulations supplement but do not replace real laboratory work under teacher supervision.'
    },
    hi: {
      // Hero
      'hero.badge': 'वर्चुअल केमिस्ट्री लैब',
      'hero.title': 'वास्तविक रसायन प्रैक्टिकल सुरक्षित रूप से करें',
      'hero.description': 'इंटरैक्टिव आभासी प्रयोग, NCERT-संरेखित नोट्स, अध्यायवार PYQs, AI ट्यूटर, और प्रगति ट्रैकिंग — सभी CBSE कक्षाओं 9-12 के पाठ्यक्रम से मेल खाते हैं।',
      'hero.ctaPrimary': 'लैब एक्सप्लोर करें',
      'hero.ctaSecondary': 'इंटरैक्टिव डेमो आज़माएं',
      'hero.statClasses': 'कक्षाएं (9-12)',
      'hero.statChapters': 'अध्याय',
      'hero.statPracticals': 'आभासी प्रैक्टिकल',
      'hero.statQuestions': 'अभ्यास प्रश्न',
      'hero.tagline': 'वास्तविक प्रैक्टिकल सुरक्षित रूप से करें',

      // Features
      'features.tag': 'सभी मॉड्यूल',
      'features.title': 'रसायन विज्ञान में महारत हासिल करने के लिए सब कुछ',
      'features.description': 'इंटरैक्टिव टूल्स के साथ पूर्ण CBSE पाठ्यक्रम को कवर करने वाले व्यापक मॉड्यूल',

      // Classes
      'classes.tag': 'आपका पाठ्यक्रम',
      'classes.title': 'अपनी कक्षा चुनें',
      'classes.description': 'अध्यायवार सामग्री, प्रैक्टिकल, और परीक्षा तैयारी के साथ आधिकारिक CBSE 2026-27 पाठ्यक्रम',
      'classes.allClasses': 'सभी कक्षाएं',
      'classes.allChapters': 'सभी अध्याय',

      // Demo
      'demo.tag': 'अभी आज़माएं',
      'demo.title': 'इंटरैक्टिव डेमो',
      'demo.description': 'आभासी लैब का अनुभव करें — एक प्रैक्टिकल चुनें और सिमुलेशन चलाएं',
      'demo.searchLabel': 'प्रैक्टिकल खोजें',
      'demo.filterClass': 'कक्षा',
      'demo.filterChapter': 'अध्याय',
      'demo.selectPractical': 'एक प्रैक्टिकल चुनें',
      'demo.selectPracticalHint': 'इंटरैक्टिव सिमुलेशन शुरू करने के लिए सूची से एक प्रैक्टिकल चुनें',
      'demo.featureDragDrop': 'ड्रैग और ड्रॉप रसायन',
      'demo.featureRealTime': 'रीयल-टाइम अवलोकन',
      'demo.featureSmartWarning': 'स्मार्ट चेतावनियां',
      'demo.featureFocusMode': 'फोकस मोड टाइमर',

      // Dashboard
      'dashboard.tag': 'छात्र डैशबोर्ड',
      'dashboard.title': 'अपनी प्रगति ट्रैक करें',
      'dashboard.description': 'प्रगति ट्रैकिंग, पुनरीक्षण कतार, और फोकस सत्र के साथ व्यक्तिगत अध्ययन पथ',
      'dashboard.studyPath': 'अध्ययन पथ',
      'dashboard.guided': 'निर्देशित',
      'dashboard.learn': 'सीखें',
      'dashboard.learnDesc': 'अध्याय नोट्स और अवधारणाएं',
      'dashboard.notes': 'मेरे नोट्स',
      'dashboard.notesDesc': 'व्यक्तिगत नोट्स और बुकमार्क',
      'dashboard.practice': 'अभ्यास',
      'dashboard.practiceDesc': 'बहुविकल्पीय और प्रश्न बैंक',
      'dashboard.lab': 'लैब',
      'dashboard.labDesc': 'आभासी प्रैक्टिकल',
      'dashboard.revise': 'पुनरीक्षण',
      'dashboard.reviseDesc': 'पुनरीक्षण कतार और PYQs',
      'dashboard.progress': 'प्रगति अवलोकन',
      'dashboard.class10': 'कक्षा 10',
      'dashboard.chaptersDone': 'पूर्ण अध्याय',
      'dashboard.topicsDone': 'पूर्ण विषय',
      'dashboard.practicalsDone': 'पूर्ण प्रैक्टिकल',
      'dashboard.recent': 'हाल ही में अध्ययन किया',
      'dashboard.focus': 'फोकस मोड',
      'dashboard.focusSession': 'फोकस सत्र',
      'dashboard.minToday': 'मिनट आज',
      'dashboard.dayStreak': 'दिन स्ट्रीक',
      'dashboard.sessionsDone': 'सत्र',

      // Recent items
      'recent.ch1': 'अध्याय 1: रासायनिक अभिक्रियाएं',
      'recent.t1': 'रासायनिक अभिक्रियाओं के प्रकार',
      'recent.ch2': 'अध्याय 2: अम्ल, क्षार और लवण',
      'recent.t2': 'pH स्केल और इंडिकेटर',
      'recent.t3': 'समीकरण संतुलन',
      'recent.today': 'आज',
      'recent.yesterday': 'कल',
      'recent.2days': '2 दिन पहले',

      // About
      'about.tag': 'हमारे बारे में',
      'about.title': 'वास्तविक सीखने के लिए बनाया गया',
      'about.description': 'हर सामग्री NCERT पाठ्यपुस्तकों और आधिकारिक CBSE पाठ्यक्रम के अनुसार सत्यापित है',
      'about.verified.title': 'स्रोत-सत्यापित सामग्री',
      'about.verified.desc': 'सभी नोट्स, प्रश्न, और प्रैक्टिकल प्रक्रियाएं NCERT पाठ्यपुस्तकों से लिखी गई हैं और आधिकारिक CBSE 2026-27 पाठ्यक्रम दस्तावेजों के अनुसार जांची गई हैं।',
      'about.offline.title': 'ऑफ़लाइन काम करता है',
      'about.offline.desc': 'सभी सामग्री आपके डिवाइस पर स्थानीय रूप से संग्रहीत है। खाते की आवश्यकता नहीं, कोई व्यक्तिगत डेटा एकत्र नहीं। आपकी प्रगति निजी रहती है।',
      'about.bilingual.title': 'द्विभाषी (अंग्रेजी और हिंदी)',
      'about.bilingual.desc': 'दोनों भाषाओं में पूर्ण UI और सामग्री। तुरंत स्विच करें — खोज दोनों भाषाओं में भी काम करती है।',
      'about.ai.title': 'AI ट्यूटर एकीकरण',
      'about.ai.desc': 'व्याख्याओं, चरण-दर-चरण समाधानों, और अभ्यास क्विज़ के लिए वैकल्पिक AI ट्यूटर। स्पष्ट रूप से AI-जनित के रूप में लेबल किया गया — सत्यापित सामग्री अलग से दिखाई गई।',
      'about.practical.title': 'वास्तविक लैब तैयारी',
      'about.practical.desc': 'आभासी सिमुलेशन वास्तविक स्कूल लैब प्रक्रियाओं से मेल खाते हैं — रसायन, उपकरण, अवलोकन, और सुरक्षा नोट्स। वास्तविक प्रैक्टिकल परीक्षा के लिए तैयार करता है।',
      'about.exam.title': 'परीक्षा-केंद्रित',
      'about.exam.desc': 'अध्याय वेटेज, आधिकारिक पेपर्स से PYQs (2019-2024), महत्व रेटिंग, और अंकन योजना संदर्भों के साथ मॉडल उत्तर।',

      // CTA
      'cta.title': 'सीखना शुरू करने के लिए तैयार?',
      'cta.description': 'वर्चुअल केमिस्ट्री लैब ऐप डाउनलोड करें और सभी सुविधाएं ऑफ़लाइन एक्सेस करें। Android के लिए उपलब्ध।',
      'cta.download': 'Android के लिए डाउनलोड करें',
      'cta.github': 'GitHub पर देखें',

      // Footer
      'footer.tagline': 'CBSE कक्षाओं 9-12 के लिए इंटरैक्टिव रसायन विज्ञान सीखना। आभासी प्रयोग, सत्यापित नोट्स, और परीक्षा तैयारी।',
      'footer.navApp': 'ऐप',
      'footer.features': 'सुविधाएं',
      'footer.classes': 'कक्षाएं',
      'footer.lab': 'निर्देशित लैब',
      'footer.whatif': 'व्हाटइफ सैंडबॉक्स',
      'footer.dashboard': 'डैशबोर्ड',
      'footer.demo': 'इंटरैक्टिव डेमो',
      'footer.navContent': 'सामग्री',
      'footer.notes': 'रसायन नोट्स',
      'footer.reactions': 'रासायनिक अभिक्रियाएं',
      'footer.formulas': 'महत्वपूर्ण सूत्र',
      'footer.pyqs': 'पिछले वर्षों के प्रश्न',
      'footer.practicals': 'आभासी प्रैक्टिकल',
      'footer.navSupport': 'सहायता',
      'footer.faq': 'FAQ',
      'footer.privacy': 'गोपनीयता नीति',
      'footer.terms': 'सेवा की शर्तें',
      'footer.contact': 'संपर्क करें',
      'footer.navLegal': 'कानूनी',
      'footer.disclaimer': 'अस्वीकरण',
      'footer.sources': 'सामग्री स्रोत',
      'footer.license': 'लाइसेंस',
      'footer.copyright': '© 2025 वर्चुअल केमिस्ट्री लैब। सभी सामग्री NCERT और आधिकारिक CBSE पाठ्यक्रम से सत्यापित।',
      'footer.disclaimerText': 'यह एक डेमो वेबसाइट है। वास्तविक ऐप Android डाउनलोड के लिए उपलब्ध है। आभासी सिमुलेशन शिक्षक पर्यवेक्षण में वास्तविक प्रयोगशाला कार्य का पूरक हैं, प्रतिस्थापन नहीं।'
    }
  }
};

export default CONFIG;