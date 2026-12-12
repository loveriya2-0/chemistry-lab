/**
 * Virtual Chemistry Lab - WhatIf Sandbox
 * Free-form chemical experimentation playground
 * Uses window globals set by inline init script
 */

// SYNCHRONOUS: Update marker immediately when module loads
console.log('whatif-sandbox.js module START');
const syncMarker = document.getElementById('load-test-marker');
if (syncMarker) {
    syncMarker.textContent = '✓ Sandbox module loaded!';
    syncMarker.style.background = '#117A72';
}

// Get modules from window globals (set by inline init script)
const LAB_REACTIONS = window.LAB_REACTIONS;
const CHEMICAL_PROPERTIES = window.CHEMICAL_PROPERTIES;
const getChemicalProperties = window.getChemicalProperties;
const getAllChemicals = window.getAllChemicals;
const getReactionBetween = window.getReactionBetween;
const CHEMICAL_REACTION_PROPS = window.CHEMICAL_REACTION_PROPS;
const REACTION_RULES = window.REACTION_RULES;

console.log('Module globals loaded:', { 
    LAB_REACTIONS: !!LAB_REACTIONS, 
    getChemicalProperties: !!getChemicalProperties,
    getAllChemicals: !!getAllChemicals,
    getReactionBetween: !!getReactionBetween,
    CHEMICAL_REACTION_PROPS: !!CHEMICAL_REACTION_PROPS,
    REACTION_RULES: !!REACTION_RULES
});

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const WhatIfState = {
    // App state
    currentLanguage: 'en',
    darkMode: false,

    // Chemical shelf
    allChemicals: [],
    filteredChemicals: [],
    currentFilter: 'all',
    searchTerm: '',

    // Beaker state
    beakerContents: [], // Array of {id, name, formula, amount, color, type, properties}
    beakerColor: '#FFFFFF',
    beakerLiquidLevel: 0, // 0-100%
    beakerTemperature: 25,
    beakerPH: 7.0,
    beakerPrecipitate: null,
    beakerBubbles: false,
    beakerFumes: false,
    beakerStirring: false,
    beakerHeating: false,
    beakerGlowing: false,
    beakerBrightLight: false,

    // Reaction tracking
    detectedReactions: [],
    lastReactionId: null,

    // UI state
    isDragging: false,
    draggedChemical: null,
    dropZoneActive: false,

    // Observation log
    observations: [],

    // Constants
    MAX_VOLUME_ML: 250,
    BASE_TEMP: 25
};

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const WhatIfState = {
    // App state
    currentLanguage: 'en',
    darkMode: false,

    // Chemical shelf
    allChemicals: [],
    filteredChemicals: [],
    currentFilter: 'all',
    searchTerm: '',

    // Beaker state
    beakerContents: [], // Array of {id, name, formula, amount, color, type, properties}
    beakerColor: '#FFFFFF',
    beakerLiquidLevel: 0, // 0-100%
    beakerTemperature: 25,
    beakerPH: 7.0,
    beakerPrecipitate: null,
    beakerBubbles: false,
    beakerFumes: false,
    beakerStirring: false,
    beakerHeating: false,
    beakerGlowing: false,
    beakerBrightLight: false,

    // Reaction tracking
    detectedReactions: [],
    lastReactionId: null,

    // UI state
    isDragging: false,
    draggedChemical: null,
    dropZoneActive: false,

    // Observation log
    observations: [],

    // Constants
    MAX_VOLUME_ML: 250,
    BASE_TEMP: 25
};

// ============================================================================
// I18N SYSTEM
// ============================================================================

const WhatIfI18n = {
    en: {
        // Header
        'whatif.badge': 'WhatIf Sandbox',
        'whatif.title': 'What happens if you mix any chemicals?',
        'whatif.description': 'Free-form experimentation playground. Drag chemicals from the shelf into the beaker and discover reactions in real-time — no guided steps, just pure chemistry curiosity.',
        'whatif.tagline': 'Mix. Observe. Discover.',
        'whatif.viewDemo': 'View Demo',

        // Sandbox
        'whatif.tag': 'Free Experimentation',
        'whatif.sandboxTitle': 'Chemistry Sandbox',
        'whatif.sandboxDesc': 'All chemicals available. Drag any combination into the beaker. Reactions happen automatically. Reset and try again.',
        'whatif.chemicals': 'All Chemicals',
        'whatif.searchChemicals': 'Search chemicals',
        'whatif.allTypes': 'All',
        'whatif.filterAcid': 'Acids',
        'whatif.filterBase': 'Bases',
        'whatif.filterSalt': 'Salts',
        'whatif.filterMetal': 'Metals',
        'whatif.filterIndicator': 'Indicators',
        'whatif.filterOrganic': 'Organic',
        'whatif.filterGas': 'Gases',
        'whatif.filterOther': 'Other',
        'whatif.dropHere': 'Drop chemical here',
        'whatif.volume': 'Volume',
        'whatif.temperature': 'Temp',
        'whatif.color': 'Color',
        'whatif.ph': 'pH',
        'whatif.clear': 'Clear',
        'whatif.stir': 'Stir',
        'whatif.heat': 'Heat',
        'whatif.cool': 'Cool',
        'whatif.reset': 'Clear Beaker',
        'whatif.observations': 'Observations',
        'whatif.noObservations': 'Add chemicals to the beaker to see observations',
        'whatif.hint': 'Try: Acid + Metal, Acid + Carbonate, Acid + Base, Metal + Salt solution...',
        'whatif.inBeaker': 'In the Beaker',
        'whatif.empty': 'Beaker is empty',
        'whatif.reactionDetected': 'Reaction Detected!',
        'whatif.guideTag': 'Quick Reference',
        'whatif.guideTitle': 'Common Reactions to Try',
        'whatif.guideDesc': 'Explore these classic chemistry reactions in the sandbox',
        'whatif.featuresTag': 'Why WhatIf?',
        'whatif.featuresTitle': 'Designed for Discovery',
        'whatif.featFree.title': 'Free Exploration',
        'whatif.featFree.desc': 'No guided steps, no wrong answers. Mix any chemicals and see what happens — just like a real lab bench.',
        'whatif.featReal.title': 'Real Chemistry',
        'whatif.featReal.desc': 'Reactions based on actual chemical principles — precipitates, gas evolution, color changes, pH shifts, temperature effects.',
        'whatif.featInstant.title': 'Instant Feedback',
        'whatif.featInstant.desc': 'See observations in real-time with visual effects: bubbles, precipitates, color changes, fumes, and more.',
        'whatif.featLearn.title': 'Learn by Doing',
        'whatif.featLearn.desc': 'Reaction summaries show balanced equations, observations, and explanations. Perfect for CBSE practical prep.',

        // Reaction types
        'whatif.reaction.acid-metal': 'Acid + Metal',
        'whatif.reaction.acid-carbonate': 'Acid + Carbonate',
        'whatif.reaction.acid-base': 'Acid + Base',
        'whatif.reaction.displacement': 'Displacement',
        'whatif.reaction.double-displacement': 'Double Displacement',
        'whatif.reaction.combination': 'Combination',
        'whatif.reaction.decomposition': 'Decomposition',
        'whatif.reaction.organic-test': 'Organic Test',
        'whatif.reaction.redox': 'Redox',
        'whatif.reaction.precipitation': 'Precipitation',
        'whatif.reaction.gas-evolution': 'Gas Evolution',
        'whatif.reaction.color-change': 'Color Change',

        // Summary labels
        'whatif.summary.reactants': 'Reactants',
        'whatif.summary.products': 'Products',
        'whatif.summary.type': 'Type',
        'whatif.summary.equation': 'Equation',
        'whatif.summary.observations': 'Observations',

        // Toasts
        'whatif.toast.added': 'Added to beaker',
        'whatif.toast.removed': 'Removed from beaker',
        'whatif.toast.cleared': 'Beaker cleared',
        'whatif.toast.reaction': 'Reaction occurred!',
        'whatif.toast.stirred': 'Mixture stirred',
        'whatif.toast.heating': 'Heating started',
        'whatif.toast.cooling': 'Cooling started',
        'whatif.toast.maxVolume': 'Beaker is full!',
        'whatif.toast.alreadyAdded': 'Already in beaker'
    },
    hi: {
        'whatif.badge': 'व्हाटइफ सैंडबॉक्स',
        'whatif.title': 'अगर आप कोई भी रसायन मिलाएं तो क्या होगा?',
        'whatif.description': 'मुक्त प्रयोग खेल का मैदान। शेल्फ से रसायनों को बीकर में खींचें और वास्तविक समय में प्रतिक्रियाएं खोजें — कोई निर्देशित चरण नहीं, बस शुद्ध रसायन विज्ञान की जिज्ञासा।',
        'whatif.tagline': 'मिलाएं। देखें। खोजें।',
        'whatif.viewDemo': 'डेमो देखें',

        'whatif.tag': 'मुक्त प्रयोग',
        'whatif.sandboxTitle': 'रसायन विज्ञान सैंडबॉक्स',
        'whatif.sandboxDesc': 'सभी रसायन उपलब्ध। किसी भी संयोजन को बीकर में खींचें। प्रतिक्रियाएं स्वचालित रूप से होती हैं। रीसेट करें और फिर से कोशिश करें।',
        'whatif.chemicals': 'सभी रसायन',
        'whatif.searchChemicals': 'रसायन खोजें',
        'whatif.allTypes': 'सभी',
        'whatif.filterAcid': 'अम्ल',
        'whatif.filterBase': 'क्षार',
        'whatif.filterSalt': 'लवण',
        'whatif.filterMetal': 'धातुएं',
        'whatif.filterIndicator': 'सूचक',
        'whatif.filterOrganic': 'जैविक',
        'whatif.filterGas': 'गैसें',
        'whatif.filterOther': 'अन्य',
        'whatif.dropHere': 'यहाँ रसायन डालें',
        'whatif.volume': 'आयतन',
        'whatif.temperature': 'ताप',
        'whatif.color': 'रंग',
        'whatif.ph': 'pH',
        'whatif.clear': 'पारदर्शी',
        'whatif.stir': 'हिलाएं',
        'whatif.heat': 'गर्म करें',
        'whatif.cool': 'ठंडा करें',
        'whatif.reset': 'बीकर साफ़ करें',
        'whatif.observations': 'अवलोकन',
        'whatif.noObservations': 'अवलोकन देखने के लिए बीकर में रसायन डालें',
        'whatif.hint': 'आज़माएं: अम्ल + धातु, अम्ल + कार्बोनेट, अम्ल + क्षार, धातु + लवण विलयन...',
        'whatif.inBeaker': 'बीकर में',
        'whatif.empty': 'बीकर खाली है',
        'whatif.reactionDetected': 'प्रतिक्रिया का पता चला!',
        'whatif.guideTag': 'त्वरित संदर्भ',
        'whatif.guideTitle': 'आज़माने योग्य सामान्य प्रतिक्रियाएं',
        'whatif.guideDesc': 'सैंडबॉक्स में इन क्लासिक रसायन विज्ञान प्रतिक्रियाओं का अन्वेषण करें',
        'whatif.featuresTag': 'क्यों WhatIf?',
        'whatif.featuresTitle': 'खोज के लिए डिज़ाइन किया गया',
        'whatif.featFree.title': 'मुक्त अन्वेषण',
        'whatif.featFree.desc': 'कोई निर्देशित चरण नहीं, कोई गलत उत्तर नहीं। कोई भी रसायन मिलाएं और देखें क्या होता है — बिल्कुल असली लैब बेंच की तरह।',
        'whatif.featReal.title': 'असली रसायन विज्ञान',
        'whatif.featReal.desc': 'वास्तविक रासायनिक सिद्धांतों पर आधारित प्रतिक्रियाएं — अवक्षेप, गैस उत्सर्जन, रंग परिवर्तन, pH परिवर्तन, ताप प्रभाव।',
        'whatif.featInstant.title': 'तात्कालिक प्रतिक्रिया',
        'whatif.featInstant.desc': 'दृश्य प्रभावों के साथ वास्तविक समय में अवलोकन देखें: बुलबुले, अवक्षेप, रंग परिवर्तन, धुएं, और बहुत कुछ।',
        'whatif.featLearn.title': 'करके सीखें',
        'whatif.featLearn.desc': 'प्रतिक्रिया सारांश संतुलित समीकरण, अवलोकन और स्पष्टीकरण दिखाते हैं। CBSE प्रैक्टिकल तैयारी के लिए उत्तम।',

        'whatif.reaction.acid-metal': 'अम्ल + धातु',
        'whatif.reaction.acid-carbonate': 'अम्ल + कार्बोनेट',
        'whatif.reaction.acid-base': 'अम्ल + क्षार',
        'whatif.reaction.displacement': 'विस्थापन',
        'whatif.reaction.double-displacement': 'द्विविस्थापन',
        'whatif.reaction.combination': 'संयोग',
        'whatif.reaction.decomposition': 'अपघटन',
        'whatif.reaction.organic-test': 'जैविक परीक्षण',
        'whatif.reaction.redox': 'रेडॉक्स',
        'whatif.reaction.precipitation': 'अवक्षेपण',
        'whatif.reaction.gas-evolution': 'गैस उत्सर्जन',
        'whatif.reaction.color-change': 'रंग परिवर्तन',

        'whatif.summary.reactants': 'अभिकारक',
        'whatif.summary.products': 'उत्पाद',
        'whatif.summary.type': 'प्रकार',
        'whatif.summary.equation': 'समीकरण',
        'whatif.summary.observations': 'अवलोकन',

        'whatif.toast.added': 'बीकर में डाला गया',
        'whatif.toast.removed': 'बीकर से हटाया गया',
        'whatif.toast.cleared': 'बीकर साफ़ किया गया',
        'whatif.toast.reaction': 'प्रतिक्रिया हुई!',
        'whatif.toast.stirred': 'मिश्रण हिलाया गया',
        'whatif.toast.heating': 'गर्म करना शुरू',
        'whatif.toast.cooling': 'ठंडा करना शुरू',
        'whatif.toast.maxVolume': 'बीकर भर गया!',
        'whatif.toast.alreadyAdded': 'पहले से बीकर में है'
    }
};

function t(key) {
    return WhatIfI18n[WhatIfState.currentLanguage][key] || key;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function formatVolume(ml) {
    return `${Math.round(ml)} mL`;
}

function formatTemp(c) {
    return `${Math.round(c)}°C`;
}

function formatPH(ph) {
    return ph.toFixed(1);
}

function createToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
        <span class="toast__message">${message}</span>
        <button class="toast__close" aria-label="Close">&times;</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () => {
        toast.remove();
    });

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('toast--show');
    });

    setTimeout(() => {
        toast.classList.remove('toast--show');
        setTimeout(() => toast.remove(), 300);
    }, duration);

    return toast;
}

function getColorName(hex) {
    const colorNames = {
        '#FFFFFF': t('whatif.clear'),
        '#1E40AF': 'Blue',
        '#166534': 'Green',
        '#FFF3CD': 'Pale Yellow',
        '#B42338': 'Blood Red',
        '#F59E0B': 'Amber',
        '#7F1D1D': 'Dark Red',
        '#FCE7F3': 'Pink',
        '#FEF08A': 'Yellow',
        '#FED7AA': 'Orange',
        '#1E1B4B': 'Blue-Black',
        '#B45309': 'Brick Red',
        '#F5F5F4': 'White',
        '#FACC15': 'Yellow',
        '#8B5CF6': 'Purple',
        '#1E3A8A': 'Deep Blue',
        '#9CA3AF': 'Silver/Grey',
        '#E0F2FE': 'Clear',
        '#FFFFFF': 'Colorless',
        '#FEF3C7': 'Pale Yellow',
        '#FCE7F3': 'Light Pink',
        '#D1FAE5': 'Light Green',
        '#E0E7FF': 'Light Blue',
        '#FEE2E2': 'Light Red',
        '#FAF5FF': 'Light Purple'
    };
    return colorNames[hex] || 'Colored';
}

function getChemicalTypeCategory(props) {
    // Use explicit category if set
    if (props.category) return props.category;
    
    const type = props.type;
    // Check type field first (from reaction-rules.js)
    if (type === 'acid') return 'acid';
    if (type === 'base') return 'base';
    if (type === 'metal') return 'metal';
    if (type === 'carbonate') return 'salt';
    if (type === 'indicator') return 'indicator';
    if (type === 'organic') return 'organic';
    if (type === 'gas') return 'gas';
    if (type === 'salt') return 'salt';
    
    // Fallback to property flags
    if (props.acidic === true) return 'acid';
    if (props.basic === true) return 'base';
    if (props.reactivity) return 'metal';
    if (props.carbonate === true) return 'salt';
    if (props.starchTest || props.reducingSugarTest || props.aldehydeTest || props.iodineTest || props.pinkInBase || props.yellowInBase || props.redInAcid) return 'indicator';
    if (props.alcohol || props.carboxylicAcid || props.ester || props.reducingSugar || props.aldehyde) return 'organic';
    if (props.flammable || props.supportsCombustion || props.pungent) return 'gas';
    if (props.cation || props.anion) return 'salt';
    if (type === 'liquid' && (props.acidic || props.basic)) return props.acidic ? 'acid' : 'base';
    return 'other';
}

function getDefaultAmount(props) {
    if (props.type === 'solid') return '2g';
    if (props.type === 'gas') return 'excess';
    return '10mL';
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
    console.log('init() called');
    
    // Load all chemicals from reaction data
    let allChemIds = [];
    try {
        allChemIds = getAllChemicals();
        console.log('getAllChemicals() returned:', allChemIds.length, 'chemicals');
    } catch (e) {
        console.error('getAllChemicals() failed:', e);
        showErrorInList('getAllChemicals() failed: ' + e.message);
        return;
    }
    
    WhatIfState.allChemicals = allChemIds.map(id => {
        const displayProps = getChemicalProperties(id);
        const reactionProps = CHEMICAL_REACTION_PROPS[id] || {};
        const merged = { ...displayProps, ...reactionProps };
        const category = getChemicalTypeCategory(merged);
        console.log(`Chemical ${id}: category=${category}, type=${merged.type}, acidic=${merged.acidic}`);
        return { 
            id, 
            ...merged,
            category
        };
    });

    console.log('Mapped chemicals:', WhatIfState.allChemicals.length);

    // Remove duplicates by ID
    const uniqueMap = new Map();
    WhatIfState.allChemicals.forEach(chem => {
        if (!uniqueMap.has(chem.id)) {
            uniqueMap.set(chem.id, chem);
        }
    });
    WhatIfState.allChemicals = Array.from(uniqueMap.values());

    WhatIfState.filteredChemicals = [...WhatIfState.allChemicals];

    console.log('Filtered chemicals:', WhatIfState.filteredChemicals.length);

    // Initialize UI
    renderChemicalList();
    generateMarkings();
    initEventListeners();
    translatePage();
    initThemeToggle();
    initLanguageToggle();
    initMobileMenu();
    initHeroParticles();
}

function showErrorInList(message) {
    const list = document.getElementById('chemicalList');
    if (list) {
        list.innerHTML = `
            <div class="whatif__empty-state" style="padding: var(--space-8); text-align: center; color: var(--color-error);">
                <div style="font-size: 48px; margin-bottom: var(--space-3);">⚠️</div>
                <p>Initialization Error</p>
                <p style="font-size: var(--text-sm); margin-top: var(--space-1); font-family: monospace; color: var(--color-error);">${message}</p>
            </div>
        `;
    }
}

function initEventListeners() {
    // Search
    document.getElementById('chemicalSearch').addEventListener('input', handleSearch);

    // Filters
    document.querySelectorAll('.whatif__filter-btn').forEach(btn => {
        btn.addEventListener('click', () => handleFilter(btn.dataset.filter));
    });

    // Drag and drop
    initDragAndDrop();

    // Action buttons
    document.getElementById('stirBtn').addEventListener('click', handleStir);
    document.getElementById('heatBtn').addEventListener('click', handleHeat);
    document.getElementById('coolBtn').addEventListener('click', handleCool);
    document.getElementById('resetBtn').addEventListener('click', handleReset);
    document.getElementById('clearObservationsBtn').addEventListener('click', clearObservations);

    // Keyboard support for chemicals
    document.addEventListener('keydown', handleGlobalKeydown);
}

function handleSearch(e) {
    WhatIfState.searchTerm = e.target.value.toLowerCase();
    applyFilters();
}

function handleFilter(filter) {
    WhatIfState.currentFilter = filter;

    // Update active button
    document.querySelectorAll('.whatif__filter-btn').forEach(btn => {
        btn.classList.toggle('whatif__filter-btn--active', btn.dataset.filter === filter);
    });

    applyFilters();
}

function applyFilters() {
    WhatIfState.filteredChemicals = WhatIfState.allChemicals.filter(chem => {
        const matchesSearch = chem.name[WhatIfState.currentLanguage].toLowerCase().includes(WhatIfState.searchTerm) ||
                             chem.formula.toLowerCase().includes(WhatIfState.searchTerm) ||
                             chem.id.toLowerCase().includes(WhatIfState.searchTerm);

        const matchesFilter = WhatIfState.currentFilter === 'all' ||
                             chem.category === WhatIfState.currentFilter;

        return matchesSearch && matchesFilter;
    });

    renderChemicalList();
}

function renderChemicalList() {
    const list = document.getElementById('chemicalList');
    
    // Debug: show status
    console.log('renderChemicalList called, filteredChemicals:', WhatIfState.filteredChemicals.length);
    
    // Add debug info to page
    if (list) {
        list.setAttribute('data-debug-count', WhatIfState.filteredChemicals.length);
        list.setAttribute('data-debug-all', WhatIfState.allChemicals.length);
    }

    if (WhatIfState.filteredChemicals.length === 0) {
        list.innerHTML = `
            <div class="whatif__empty-state" style="padding: var(--space-8); text-align: center; color: var(--color-text-tertiary);">
                <div style="font-size: 48px; margin-bottom: var(--space-3);">🔍</div>
                <p data-i18n="whatif.noResults">No chemicals found</p>
                <p style="font-size: var(--text-sm); margin-top: var(--space-1);" data-i18n="whatif.noResultsDesc">Try adjusting your filters or search term</p>
                <p style="font-size: var(--text-xs); margin-top: var(--space-2); color: var(--color-error); font-family: monospace;">
                    Debug: allChemicals=${WhatIfState.allChemicals.length}, filtered=${WhatIfState.filteredChemicals.length}
                </p>
            </div>
        `;
        translatePage();
        return;
    }

    // Group by category
    const groups = {};
    WhatIfState.filteredChemicals.forEach(chem => {
        const cat = chem.category || 'other';
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(chem);
    });

    const categoryOrder = ['acid', 'base', 'salt', 'metal', 'indicator', 'organic', 'gas', 'other'];
    const categoryLabels = {
        'acid': t('whatif.filterAcid'),
        'base': t('whatif.filterBase'),
        'salt': t('whatif.filterSalt'),
        'metal': t('whatif.filterMetal'),
        'indicator': t('whatif.filterIndicator'),
        'organic': t('whatif.filterOrganic'),
        'gas': t('whatif.filterGas'),
        'other': t('whatif.filterOther')
    };

    let html = '';
    categoryOrder.forEach(cat => {
        if (groups[cat] && groups[cat].length > 0) {
            html += `
                <div class="whatif__chemical-group">
                    <div class="whatif__chemical-group-label">${categoryLabels[cat]}</div>
                    ${groups[cat].map(chem => renderChemicalItem(chem)).join('')}
                </div>
            `;
        }
    });

    list.innerHTML = html;

    // Re-init drag handlers for new elements
    initDragAndDrop();
    translatePage();
}

function renderChemicalItem(chem) {
    const isInBeaker = WhatIfState.beakerContents.some(c => c.id === chem.id);
    const liquidHeight = chem.type === 'liquid' ? '65%' : '0%';
    const liquidColor = chem.color || '#E3F3F0';

    // Get additional reaction properties
    const reactionProps = CHEMICAL_REACTION_PROPS[chem.id] || {};
    const cation = reactionProps.cation || '';
    const anion = reactionProps.anion || '';
    const reactivity = reactionProps.reactivity || '';
    const carbonate = reactionProps.carbonate || false;
    const hydrated = reactionProps.hydrated || false;
    const decomposes = reactionProps.decomposes || false;
    const reducingSugar = reactionProps.reducingSugar || false;
    const aldehyde = reactionProps.aldehyde || false;
    const alcohol = reactionProps.alcohol || false;
    const carboxylicAcid = reactionProps.carboxylicAcid || false;
    const dehydrating = reactionProps.dehydrating || false;
    const flammable = reactionProps.flammable || false;
    const supportsCombustion = reactionProps.supportsCombustion || false;
    const limeWaterTest = reactionProps.limeWaterTest || '';
    const pungent = reactionProps.pungent || false;
    const basic = reactionProps.basic || false;
    const acidic = reactionProps.acidic || false;
    const colorless = reactionProps.colorless || false;
    const pinkInBase = reactionProps.pinkInBase || false;
    const yellowInBase = reactionProps.yellowInBase || false;
    const redInAcid = reactionProps.redInAcid || false;
    const starchTest = reactionProps.starchTest || false;
    const reducingSugarTest = reactionProps.reducingSugarTest || false;
    const aldehydeTest = reactionProps.aldehydeTest || false;
    const iodineTest = reactionProps.iodineTest || false;

    return `
        <div class="whatif__chemical-item ${isInBeaker ? 'whatif__chemical-item--in-beaker' : ''}"
             draggable="true"
             data-chemical-id="${chem.id}"
             data-chemical-name="${chem.name[WhatIfState.currentLanguage]}"
             data-chemical-formula="${chem.formula}"
             data-chemical-color="${liquidColor}"
             data-chemical-type="${chem.type}"
             data-chemical-category="${chem.category}"
             data-chemical-cation="${cation}"
             data-chemical-anion="${anion}"
             data-chemical-reactivity="${reactivity}"
             data-chemical-carbonate="${carbonate}"
             data-chemical-hydrated="${hydrated}"
             data-chemical-decomposes="${decomposes}"
             data-chemical-reducing-sugar="${reducingSugar}"
             data-chemical-aldehyde="${aldehyde}"
             data-chemical-alcohol="${alcohol}"
             data-chemical-carboxylic-acid="${carboxylicAcid}"
             data-chemical-dehydrating="${dehydrating}"
             data-chemical-flammable="${flammable}"
             data-chemical-supports-combustion="${supportsCombustion}"
             data-chemical-lime-water-test="${limeWaterTest}"
             data-chemical-pungent="${pungent}"
             data-chemical-basic="${basic}"
             data-chemical-acidic="${acidic}"
             data-chemical-colorless="${colorless}"
             data-chemical-pink-in-base="${pinkInBase}"
             data-chemical-yellow-in-base="${yellowInBase}"
             data-chemical-red-in-acid="${redInAcid}"
             data-chemical-starch-test="${starchTest}"
             data-chemical-reducing-sugar-test="${reducingSugarTest}"
             data-chemical-aldehyde-test="${aldehydeTest}"
             data-chemical-iodine-test="${iodineTest}"
             data-chemical-acidic="${chem.acidic || false}"
             data-chemical-basic="${chem.basic || false}"
             data-chemical-metal="${chem.metal || false}"
             data-chemical-oxidizing="${chem.oxidizing || false}"
             data-chemical-reducing="${chem.reducing || false}"
             data-chemical-precipitate="${chem.precipitateWith || ''}"
             data-chemical-gas="${chem.gasEvolution || ''}"
             ${isInBeaker ? 'aria-disabled="true" style="opacity: 0.5;"' : ''}
             aria-label="${chem.name[WhatIfState.currentLanguage]} (${chem.formula})"
             role="button"
             tabindex="${isInBeaker ? '-1' : '0'}">
            <div class="whatif__chemical-visual">
                <div class="whatif__chemical-bottle">
                    <div class="whatif__chemical-glass">
                        ${chem.type === 'liquid' ? `
                            <div class="whatif__chemical-liquid" style="height: ${liquidHeight}; background: ${liquidColor};"></div>
                        ` : ''}
                        <div class="whatif__chemical-label-area">
                            <div class="whatif__chemical-formula">${chem.formula}</div>
                        </div>
                    </div>
                    <div class="whatif__chemical-cap"></div>
                </div>
            </div>
            <div class="whatif__chemical-info">
                <div class="whatif__chemical-name">${chem.name[WhatIfState.currentLanguage]}</div>
                <div class="whatif__chemical-formula-text">${chem.formula}</div>
            </div>
            <span class="whatif__chemical-type-badge">${chem.category || 'other'}</span>
        </div>
    `;
}

// ============================================================================
// DRAG AND DROP
// ============================================================================

function initDragAndDrop() {
    const items = document.querySelectorAll('.whatif__chemical-item:not([aria-disabled="true"])');
    const dropZone = document.getElementById('dropZone');
    const beakerArea = document.getElementById('beakerArea');

    items.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);

        // Touch support
        item.addEventListener('touchstart', handleTouchStart, { passive: false });
        item.addEventListener('touchmove', handleTouchMove, { passive: false });
        item.addEventListener('touchend', handleTouchEnd);

        // Click fallback
        item.addEventListener('click', handleItemClick);
        item.addEventListener('keydown', handleItemKeydown);
    });

    beakerArea.addEventListener('dragover', handleDragOver);
    beakerArea.addEventListener('dragleave', handleDragLeave);
    beakerArea.addEventListener('drop', handleDrop);
}

function handleDragStart(e) {
    const item = e.target.closest('.whatif__chemical-item');
    if (!item || item.hasAttribute('aria-disabled')) {
        e.preventDefault();
        return;
    }

    WhatIfState.isDragging = true;
    WhatIfState.draggedChemical = {
        id: item.dataset.chemicalId,
        name: item.dataset.chemicalName,
        formula: item.dataset.chemicalFormula,
        color: item.dataset.chemicalColor,
        type: item.dataset.chemicalType,
        category: item.dataset.chemicalCategory,
        acidic: item.dataset.chemicalAcidic === 'true',
        basic: item.dataset.chemicalBasic === 'true',
        metal: item.dataset.chemicalMetal === 'true',
        oxidizing: item.dataset.chemicalOxidizing === 'true',
        reducing: item.dataset.chemicalReducing === 'true',
        precipitateWith: item.dataset.chemicalPrecipitate,
        gasEvolution: item.dataset.chemicalGas
    };

    item.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', item.dataset.chemicalId);

    document.getElementById('dropZone').classList.add('whatif__drop-zone--active');
}

function handleDragEnd(e) {
    const item = e.target.closest('.whatif__chemical-item');
    if (item) {
        item.classList.remove('dragging');
    }
    WhatIfState.isDragging = false;
    WhatIfState.draggedChemical = null;
    document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    document.getElementById('dropZone').classList.add('whatif__drop-zone--active');
}

function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
        document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');
    }
}

function handleDrop(e) {
    e.preventDefault();
    document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');

    const chemicalId = e.dataTransfer.getData('text/plain');
    if (chemicalId) {
        addChemicalToBeaker(chemicalId);
    }
}

// Touch support
let touchItem = null;
let touchStartPos = null;

function handleTouchStart(e) {
    const item = e.target.closest('.whatif__chemical-item');
    if (!item || item.hasAttribute('aria-disabled')) return;

    touchItem = item;
    touchStartPos = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
    };

    item.style.transform = 'scale(1.05)';
    item.style.zIndex = '100';
    item.style.transition = 'transform 0.1s';

    e.preventDefault();
}

function handleTouchMove(e) {
    if (!touchItem || !touchStartPos) return;

    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartPos.x;
    const deltaY = touch.clientY - touchStartPos.y;

    touchItem.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;

    const beakerArea = document.getElementById('beakerArea');
    const rect = beakerArea.getBoundingClientRect();
    const isOverBeaker = touch.clientX >= rect.left && touch.clientX <= rect.right &&
                         touch.clientY >= rect.top && touch.clientY <= rect.bottom;

    if (isOverBeaker) {
        document.getElementById('dropZone').classList.add('whatif__drop-zone--active');
    } else {
        document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');
    }

    e.preventDefault();
}

function handleTouchEnd(e) {
    if (!touchItem || !touchStartPos) return;

    const touch = e.changedTouches[0];
    const beakerArea = document.getElementById('beakerArea');
    const rect = beakerArea.getBoundingClientRect();
    const isOverBeaker = touch.clientX >= rect.left && touch.clientX <= rect.right &&
                         touch.clientY >= rect.top && touch.clientY <= rect.bottom;

    touchItem.style.transform = '';
    touchItem.style.zIndex = '';
    touchItem.style.transition = '';

    document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');

    if (isOverBeaker) {
        const chemicalId = touchItem.dataset.chemicalId;
        addChemicalToBeaker(chemicalId);
    }

    touchItem = null;
    touchStartPos = null;
}

function handleItemClick(e) {
    const item = e.target.closest('.whatif__chemical-item');
    if (!item || item.hasAttribute('aria-disabled')) return;

    const chemicalId = item.dataset.chemicalId;
    addChemicalToBeaker(chemicalId);
}

function handleItemKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleItemClick(e);
    }
}

function handleGlobalKeydown(e) {
    if (e.key === 'Escape') {
        document.getElementById('dropZone').classList.remove('whatif__drop-zone--active');
        if (touchItem) {
            touchItem.style.transform = '';
            touchItem.style.zIndex = '';
            touchItem.style.transition = '';
            touchItem = null;
        }
    }
}

// ============================================================================
// BEAKER CHEMICAL MANAGEMENT
// ============================================================================

function addChemicalToBeaker(chemicalId) {
    // Check if already in beaker
    if (WhatIfState.beakerContents.some(c => c.id === chemicalId)) {
        createToast(t('whatif.toast.alreadyAdded'), 'warning');
        return;
    }

    // Check volume limit
    if (WhatIfState.beakerLiquidLevel >= 95) {
        createToast(t('whatif.toast.maxVolume'), 'error');
        return;
    }

    const displayProps = getChemicalProperties(chemicalId);
    const reactionProps = CHEMICAL_REACTION_PROPS[chemicalId] || {};
    const props = { ...displayProps, ...reactionProps };
    const amount = getDefaultAmount(props);

    const chemData = {
        id: chemicalId,
        name: props.name[WhatIfState.currentLanguage],
        formula: props.formula,
        amount: amount,
        color: props.color || '#FFFFFF',
        type: props.type,
        category: props.category,
        acidic: props.acidic || false,
        basic: props.basic || false,
        metal: props.metal || false,
        oxidizing: props.oxidizing || false,
        reducing: props.reducing || false,
        precipitateWith: props.precipitateWith || '',
        gasEvolution: props.gasEvolution || '',
        properties: props,
        timestamp: Date.now()
    };

    WhatIfState.beakerContents.push(chemData);

    // Update beaker state
    updateBeakerState(chemData);

    // Check for reactions
    checkReactions(chemData);

    // Update UI
    updateBeakerVisuals();
    renderContentsList();
    renderChemicalList(); // Re-render to show disabled state

    createToast(`✓ ${t('whatif.toast.added')}: ${chemData.name}`, 'success');
}

function removeChemicalFromBeaker(chemicalId) {
    const index = WhatIfState.beakerContents.findIndex(c => c.id === chemicalId);
    if (index === -1) return;

    const chem = WhatIfState.beakerContents[index];
    WhatIfState.beakerContents.splice(index, 1);

    // Recalculate beaker state from remaining chemicals
    recalculateBeakerState();

    updateBeakerVisuals();
    renderContentsList();
    renderChemicalList();

    createToast(`${chem.name} ${t('whatif.toast.removed')}`, 'info');
}

function handleReset() {
    WhatIfState.beakerContents = [];
    WhatIfState.beakerColor = '#FFFFFF';
    WhatIfState.beakerLiquidLevel = 0;
    WhatIfState.beakerTemperature = WhatIfState.BASE_TEMP;
    WhatIfState.beakerPH = 7.0;
    WhatIfState.beakerPrecipitate = null;
    WhatIfState.beakerBubbles = false;
    WhatIfState.beakerFumes = false;
    WhatIfState.beakerStirring = false;
    WhatIfState.beakerHeating = false;
    WhatIfState.beakerGlowing = false;
    WhatIfState.beakerBrightLight = false;
    WhatIfState.detectedReactions = [];
    WhatIfState.lastReactionId = null;

    // Clear visual effects
    document.getElementById('beakerPrecipitate').innerHTML = '';
    document.getElementById('beakerBubbles').innerHTML = '';
    document.getElementById('beakerFumes').innerHTML = '';
    document.getElementById('beakerStirrer').style.display = 'none';
    document.getElementById('heatingIndicator').style.display = 'none';
    document.getElementById('gasEffect').innerHTML = '';

    updateBeakerVisuals();
    renderContentsList();
    renderChemicalList();
    clearObservations();
    hideReactionSummary();

    createToast(t('whatif.toast.cleared'), 'success');
}

function updateBeakerState(chem) {
    // Volume
    const volumeMatch = chem.amount.match(/(\d+(?:\.\d+)?)\s*(mL|g|drops?)/i);
    if (volumeMatch) {
        const value = parseFloat(volumeMatch[1]);
        const unit = volumeMatch[2].toLowerCase();
        let ml = value;
        if (unit === 'g') ml = value;
        if (unit.includes('drop')) ml = value * 0.05;
        WhatIfState.beakerLiquidLevel = Math.min(95, WhatIfState.beakerLiquidLevel + ml * 1.2);
    }

    // Color blending (simplified)
    if (chem.type === 'liquid' && chem.color !== '#FFFFFF') {
        WhatIfState.beakerColor = chem.color;
    }

    // pH
    if (chem.acidic) {
        WhatIfState.beakerPH = Math.max(1, WhatIfState.beakerPH - 1.5);
    } else if (chem.basic) {
        WhatIfState.beakerPH = Math.min(14, WhatIfState.beakerPH + 1.5);
    }
}

function recalculateBeakerState() {
    WhatIfState.beakerLiquidLevel = 0;
    WhatIfState.beakerColor = '#FFFFFF';
    WhatIfState.beakerPH = 7.0;
    WhatIfState.beakerTemperature = WhatIfState.BASE_TEMP;
    WhatIfState.beakerPrecipitate = null;
    WhatIfState.beakerBubbles = false;
    WhatIfState.beakerFumes = false;

    WhatIfState.beakerContents.forEach(chem => {
        const volumeMatch = chem.amount.match(/(\d+(?:\.\d+)?)\s*(mL|g|drops?)/i);
        if (volumeMatch) {
            const value = parseFloat(volumeMatch[1]);
            const unit = volumeMatch[2].toLowerCase();
            let ml = value;
            if (unit === 'g') ml = value;
            if (unit.includes('drop')) ml = value * 0.05;
            WhatIfState.beakerLiquidLevel += ml * 1.2;
        }

        if (chem.type === 'liquid' && chem.color !== '#FFFFFF') {
            WhatIfState.beakerColor = chem.color;
        }

        if (chem.acidic) WhatIfState.beakerPH = Math.max(1, WhatIfState.beakerPH - 1.5);
        if (chem.basic) WhatIfState.beakerPH = Math.min(14, WhatIfState.beakerPH + 1.5);
    });

    WhatIfState.beakerLiquidLevel = Math.min(95, WhatIfState.beakerLiquidLevel);
}

// ============================================================================
// REACTION DETECTION
// ============================================================================

function checkReactions(newChem) {
    // Check new chemical against all existing chemicals in beaker
    WhatIfState.beakerContents.forEach(existingChem => {
        if (existingChem.id === newChem.id) return;

        const reaction = getReactionBetween(existingChem.id, newChem.id);
        if (reaction) {
            // Check if all specific reactants are present
            if (reaction.specificPairs) {
                for (const pair of reaction.specificPairs) {
                    const hasFirst = existingChem.id === pair.chemical1 && newChem.id === pair.chemical2 ||
                                   existingChem.id === pair.chemical2 && newChem.id === pair.chemical1 ||
                                   existingChem.id === pair.metal && newChem.id === pair.salt ||
                                   existingChem.id === pair.salt && newChem.id === pair.metal ||
                                   existingChem.id === pair.salt1 && newChem.id === pair.salt2 ||
                                   existingChem.id === pair.salt2 && newChem.id === pair.salt1;

                    if (hasFirst) {
                        triggerReaction(reaction, existingChem, newChem);
                        break;
                    }
                }
            } else {
                triggerReaction(reaction, existingChem, newChem);
            }
        }
    });

    // Also check for multi-component reactions (3+ chemicals)
    if (WhatIfState.beakerContents.length >= 3) {
        checkMultiComponentReactions();
    }
}

function checkMultiComponentReactions() {
    // Check for reactions that need 3+ components
    const ids = WhatIfState.beakerContents.map(c => c.id);

    // Fehling's test needs Fehling's A + B + reducing sugar
    if (ids.includes('fehlings-a') && ids.includes('fehlings-b') && ids.includes('glucose')) {
        const reaction = REACTION_RULES.find(r => r.id === 'fehlings-test');
        if (reaction) triggerReaction(reaction, {id: 'fehlings-a'}, {id: 'glucose'});
    }

    // Esterification needs acid + alcohol + conc H2SO4 + heat
    if (ids.includes('ethanol') && ids.includes('acetic-acid-glacial') && ids.includes('sulfuric-acid-conc') && WhatIfState.beakerHeating) {
        const reaction = REACTION_RULES.find(r => r.id === 'esterification');
        if (reaction) triggerReaction(reaction, {id: 'ethanol'}, {id: 'acetic-acid-glacial'});
    }

    // Saponification needs oil + NaOH + heat
    if (ids.includes('vegetable-oil') && ids.includes('sodium-hydroxide') && WhatIfState.beakerHeating) {
        const reaction = REACTION_RULES.find(r => r.id === 'saponification');
        if (reaction) triggerReaction(reaction, {id: 'vegetable-oil'}, {id: 'sodium-hydroxide'});
    }
}

function triggerReaction(reaction, chem1, chem2) {
    // Avoid duplicate reaction detection
    const reactionKey = `${reaction.id}-${chem1.id}-${chem2.id}`;
    if (WhatIfState.detectedReactions.includes(reactionKey)) return;
    WhatIfState.detectedReactions.push(reactionKey);
    WhatIfState.lastReactionId = reaction.id;

    // Apply visual effects
    applyReactionEffects(reaction);

    // Add observation
    addObservation({
        type: 'reaction',
        time: new Date(),
        reactants: [chem1.name, chem2.name],
        reaction: reaction,
        text: reaction.observation[WhatIfState.currentLanguage]
    });

    // Show reaction summary
    showReactionSummary(reaction, chem1, chem2);

    createToast(`🧪 ${t('whatif.toast.reaction')}: ${reaction.name[WhatIfState.currentLanguage]}`, 'success', 4000);
}

function applyReactionEffects(reaction) {
    const effects = reaction.effects || {};

    // Color change
    if (effects.color) {
        WhatIfState.beakerColor = effects.color;
    }

    // Liquid level
    if (effects.liquidLevel) {
        WhatIfState.beakerLiquidLevel = effects.liquidLevel;
    }

    // Precipitate
    if (effects.precipitate) {
        WhatIfState.beakerPrecipitate = effects.precipitate;
        createPrecipitateParticles(effects.precipitate.color || '#FFFFFF');
    }

    // Bubbles
    if (effects.bubbles) {
        WhatIfState.beakerBubbles = true;
        createBubbles();
    }

    // Fumes
    if (effects.fumes) {
        WhatIfState.beakerFumes = true;
        createFumes(effects.fumes.color || '#CCCCCC');
    }

    // Heating
    if (effects.heating) {
        WhatIfState.beakerHeating = true;
        WhatIfState.beakerTemperature += effects.tempIncrease || 50;
        showHeatingIndicator();
    }

    // Stirring
    if (effects.stirring) {
        WhatIfState.beakerStirring = true;
        showStirrer();
    }

    // Gas evolution
    if (effects.gas) {
        showGasEffect(effects.gas);
    }

    // Bright light (magnesium)
    if (effects.brightLight) {
        WhatIfState.beakerBrightLight = true;
        createBrightLight();
    }

    // Glow (iron sulfide)
    if (effects.glow) {
        WhatIfState.beakerGlowing = true;
        createGlowEffect();
    }

    // Silver mirror
    if (effects.silverMirror) {
        createSilverMirror();
    }

    // Layers
    if (effects.layers) {
        showLayers();
    }

    // Smell
    if (effects.smell) {
        createToast(`👃 ${effects.smell === 'fruity' ? 'Fruity ester smell detected!' : 'Characteristic smell detected'}`, 'info', 4000);
    }

    // Viscosity
    if (effects.viscosity === 'high') {
        createToast('Mixture becomes thick and pasty', 'info');
    }

    updateBeakerVisuals();
}

// ============================================================================
// VISUAL EFFECTS
// ============================================================================

function updateBeakerVisuals() {
    const liquid = document.getElementById('beakerLiquid');
    const solid = document.getElementById('beakerSolid');
    const markings = document.getElementById('beakerMarkings');
    const volumeDisplay = document.getElementById('volumeDisplay');
    const tempDisplay = document.getElementById('tempDisplay');
    const colorDisplay = document.getElementById('colorDisplay');
    const phDisplay = document.getElementById('phDisplay');
    const dropZone = document.getElementById('dropZone');

    // Liquid level
    const scaleY = WhatIfState.beakerLiquidLevel / 100;
    liquid.style.transform = `scaleY(${scaleY})`;
    liquid.style.fill = WhatIfState.beakerColor;

    // Solid/precipitate layer
    if (WhatIfState.beakerPrecipitate) {
        solid.style.display = 'block';
        solid.style.transform = `scaleY(${scaleY})`;
        solid.style.fill = WhatIfState.beakerPrecipitate.color || '#F1F1EC';
    } else {
        solid.style.display = 'none';
    }

    // Volume display
    volumeDisplay.textContent = formatVolume(WhatIfState.beakerLiquidLevel * 2.5);

    // Temperature
    tempDisplay.textContent = formatTemp(WhatIfState.beakerTemperature);

    // Color
    colorDisplay.textContent = getColorName(WhatIfState.beakerColor);

    // pH
    phDisplay.textContent = formatPH(WhatIfState.beakerPH);
    phDisplay.style.color = getPHColor(WhatIfState.beakerPH);

    // Drop zone
    if (WhatIfState.beakerLiquidLevel > 10) {
        dropZone.classList.add('whatif__drop-zone--hidden');
    } else {
        dropZone.classList.remove('whatif__drop-zone--hidden');
    }

    // Generate markings if needed
    if (markings.children.length === 0) {
        generateMarkings();
    }
}

function getPHColor(ph) {
    if (ph < 3) return '#B42338';
    if (ph < 5) return '#F59E0B';
    if (ph < 7) return '#FACC15';
    if (ph === 7) return '#166534';
    if (ph < 9) return '#1E40AF';
    if (ph < 11) return '#7F1D1D';
    return '#1E1B4B';
}

function generateMarkings() {
    const markings = document.getElementById('beakerMarkings');
    const heights = [230, 210, 190, 170, 150, 130, 110, 90, 70, 50];
    const volumes = [250, 220, 190, 160, 130, 100, 70, 40, 10, 0];

    heights.forEach((y, i) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '48');
        line.setAttribute('y1', y);
        line.setAttribute('x2', '62');
        line.setAttribute('y2', y);
        line.setAttribute('class', 'whatif__beaker-marking');
        markings.appendChild(line);

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', '46');
        text.setAttribute('y', y);
        text.setAttribute('class', 'whatif__beaker-marking-text');
        text.textContent = `${volumes[i]}`;
        markings.appendChild(text);
    });
}

function createBubbles() {
    const container = document.getElementById('beakerBubbles');
    container.style.display = 'block';
    container.innerHTML = '';

    for (let i = 0; i < 12; i++) {
        const bubble = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const x = 60 + Math.random() * 80;
        const y = 230 - Math.random() * 100;
        const r = 3 + Math.random() * 5;

        bubble.setAttribute('cx', x);
        bubble.setAttribute('cy', y);
        bubble.setAttribute('r', r);
        bubble.setAttribute('class', 'whatif__beaker-bubble');
        bubble.setAttribute('fill', 'rgba(255,255,255,0.6)');
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        bubble.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;

        container.appendChild(bubble);
    }
}

function createPrecipitateParticles(color) {
    const container = document.getElementById('beakerPrecipitate');
    container.style.display = 'block';

    for (let i = 0; i < 30; i++) {
        const particle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const x = 58 + Math.random() * 84;
        const y = 230 - Math.random() * 30;

        particle.setAttribute('cx', x);
        particle.setAttribute('cy', y);
        particle.setAttribute('r', 1.5 + Math.random() * 2);
        particle.setAttribute('class', 'whatif__beaker-precipitate-particle');
        particle.setAttribute('fill', color);
        particle.style.animationDelay = `${Math.random() * 1}s`;

        container.appendChild(particle);
    }
}

function createFumes(color) {
    const container = document.getElementById('beakerFumes');
    container.style.display = 'block';
    container.innerHTML = '';

    for (let i = 0; i < 8; i++) {
        const fume = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        const x = 90 + Math.random() * 20;
        const y = 40 + Math.random() * 20;
        const rx = 8 + Math.random() * 10;
        const ry = 5 + Math.random() * 8;

        fume.setAttribute('cx', x);
        fume.setAttribute('cy', y);
        fume.setAttribute('rx', rx);
        fume.setAttribute('ry', ry);
        fume.setAttribute('class', 'whatif__beaker-fume');
        fume.setAttribute('fill', color);
        fume.setAttribute('opacity', '0.3');
        fume.style.animationDelay = `${Math.random() * 1.5}s`;

        container.appendChild(fume);
    }
}

function showHeatingIndicator() {
    document.getElementById('heatingIndicator').style.display = 'flex';
}

function hideHeatingIndicator() {
    document.getElementById('heatingIndicator').style.display = 'none';
}

function showStirrer() {
    const stirrer = document.getElementById('beakerStirrer');
    stirrer.style.display = 'block';
    stirrer.classList.add('stirring');
}

function hideStirrer() {
    const stirrer = document.getElementById('beakerStirrer');
    stirrer.style.display = 'none';
    stirrer.classList.remove('stirring');
}

function showGasEffect(gas) {
    const container = document.getElementById('gasEffect');
    container.innerHTML = '';

    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'whatif__gas-particle';
        particle.style.left = `${10 + i * 8}%`;
        particle.style.animationDelay = `${i * 0.2}s`;
        container.appendChild(particle);
    }
}

function createBrightLight() {
    const beaker = document.getElementById('beaker');
    beaker.style.filter = 'drop-shadow(0 0 30px #FEF08A) drop-shadow(0 0 60px #F59E0B)';
    setTimeout(() => {
        beaker.style.filter = '';
    }, 1000);
}

function createGlowEffect() {
    const beaker = document.getElementById('beaker');
    beaker.style.filter = 'drop-shadow(0 0 20px #F59E0B)';
    setTimeout(() => {
        beaker.style.filter = '';
    }, 2000);
}

function createSilverMirror() {
    const container = document.getElementById('beakerPrecipitate');
    const mirror = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    mirror.setAttribute('x', '55');
    mirror.setAttribute('y', '100');
    mirror.setAttribute('width', '90');
    mirror.setAttribute('height', '60');
    mirror.setAttribute('fill', 'url(#silverGradient)');
    mirror.setAttribute('rx', '5');

    // Add gradient
    const defs = document.querySelector('#beaker defs') || document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    if (!defs.querySelector('#silverGradient')) {
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.setAttribute('id', 'silverGradient');
        gradient.setAttribute('x1', '0%');
        gradient.setAttribute('y1', '0%');
        gradient.setAttribute('x2', '100%');
        gradient.setAttribute('y2', '100%');
        gradient.innerHTML = `
            <stop offset="0%" stop-color="#E5E7EB"/>
            <stop offset="50%" stop-color="#9CA3AF"/>
            <stop offset="100%" stop-color="#6B7280"/>
        `;
        defs.appendChild(gradient);
        document.getElementById('beaker').insertBefore(defs, document.getElementById('beaker').firstChild);
    }

    container.appendChild(mirror);
}

function showLayers() {
    const container = document.getElementById('beakerPrecipitate');

    // Top layer
    const topLayer = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    topLayer.setAttribute('d', 'M52 180 Q58 185 142 185 Q150 180 148 180 Z');
    topLayer.setAttribute('fill', '#FEF3C7');
    topLayer.setAttribute('opacity', '0.8');
    topLayer.setAttribute('class', 'whatif__layer-top');

    // Bottom layer
    const bottomLayer = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    bottomLayer.setAttribute('d', 'M52 230 Q58 245 142 245 Q150 230 148 230 L148 180 Q142 185 58 185 Q52 180 52 180 Z');
    bottomLayer.setAttribute('fill', '#1E3A8A');
    bottomLayer.setAttribute('opacity', '0.8');
    bottomLayer.setAttribute('class', 'whatif__layer-bottom');

    container.appendChild(topLayer);
    container.appendChild(bottomLayer);
}

// ============================================================================
// ACTIONS
// ============================================================================

function handleStir() {
    if (WhatIfState.beakerContents.length === 0) {
        createToast('Add chemicals first!', 'warning');
        return;
    }

    WhatIfState.beakerStirring = !WhatIfState.beakerStirring;
    const btn = document.getElementById('stirBtn');

    if (WhatIfState.beakerStirring) {
        btn.setAttribute('aria-pressed', 'true');
        showStirrer();
        createToast(t('whatif.toast.stirred'), 'info');
    } else {
        btn.setAttribute('aria-pressed', 'false');
        hideStirrer();
    }
}

function handleHeat() {
    if (WhatIfState.beakerContents.length === 0) {
        createToast('Add chemicals first!', 'warning');
        return;
    }

    WhatIfState.beakerHeating = !WhatIfState.beakerHeating;
    const btn = document.getElementById('heatBtn');

    if (WhatIfState.beakerHeating) {
        btn.setAttribute('aria-pressed', 'true');
        WhatIfState.beakerTemperature += 50;
        showHeatingIndicator();
        createToast(t('whatif.toast.heating'), 'info');

        // Check for heat-triggered reactions
        checkHeatReactions();
    } else {
        btn.setAttribute('aria-pressed', 'false');
        hideHeatingIndicator();
    }

    updateBeakerVisuals();
}

function handleCool() {
    if (WhatIfState.beakerTemperature <= WhatIfState.BASE_TEMP) {
        createToast('Already at room temperature', 'info');
        return;
    }

    WhatIfState.beakerHeating = false;
    WhatIfState.beakerTemperature = WhatIfState.BASE_TEMP;
    hideHeatingIndicator();
    document.getElementById('heatBtn').setAttribute('aria-pressed', 'false');

    createToast(t('whatif.toast.cooling'), 'info');
    updateBeakerVisuals();
}

function checkHeatReactions() {
    const ids = WhatIfState.beakerContents.map(c => c.id);

    // Check all chemicals in beaker for heat-triggered reactions
    for (const chemId of ids) {
        const reaction = getReactionBetween(chemId, 'heat');
        if (reaction && reaction.needsHeat) {
            // Check if all required reactants are present
            if (reaction.specificPairs) {
                for (const pair of reaction.specificPairs) {
                    if (pair.chemical1 && pair.chemical2) {
                        const has1 = ids.includes(pair.chemical1);
                        const has2 = ids.includes(pair.chemical2) || pair.chemical2 === 'heat';
                        if (has1 && has2) {
                            triggerReaction(reaction, {id: pair.chemical1}, {id: pair.chemical2});
                        }
                    } else if (pair.chemical1 && pair.chemical2 === 'heat') {
                        if (ids.includes(pair.chemical1)) {
                            triggerReaction(reaction, {id: pair.chemical1}, {id: 'heat'});
                        }
                    }
                }
            } else if (reaction.reactants) {
                // General reaction type check
                const hasReactants = reaction.reactants.every(r => {
                    if (r === 'heat') return true;
                    // Check if any chemical in beaker matches this category
                    return ids.some(id => getChemicalCategory(id) === r);
                });
                if (hasReactants) {
                    triggerReaction(reaction, {id: chemId}, {id: 'heat'});
                }
            }
        }
    }
}

// Helper to get chemical category from reaction-rules
function getChemicalCategory(chemId) {
    const props = CHEMICAL_REACTION_PROPS[chemId];
    if (!props) return null;

    if (props.type === 'acid') return 'acid';
    if (props.type === 'base') return 'base';
    if (props.type === 'metal') return 'metal';
    if (props.type === 'carbonate') return 'carbonate';
    if (props.type === 'indicator') return 'indicator';
    if (props.type === 'organic') return 'organic';
    if (props.type === 'gas') return 'gas';
    if (props.type === 'salt') {
        if (props.cation === 'Cu^2+') return 'copper-salt';
        if (props.cation === 'Ag+') return 'silver-salt';
        if (props.cation === 'Pb^2+') return 'lead-salt';
        if (props.cation === 'Ba^2+') return 'barium-salt';
        if (props.cation === 'Fe^3+') return 'ferric-salt';
        if (props.anion === 'SO4^2-') return 'sulfate-salt';
        if (props.anion === 'I-') return 'iodide-salt';
        if (props.anion === 'S^2-') return 'sulfide-salt';
        return 'salt';
    }
    return 'other';
}

// ============================================================================
// OBSERVATION LOG
// ============================================================================

function addObservation(obs) {
    WhatIfState.observations.unshift(obs);
    renderObservations();
}

function renderObservations() {
    const content = document.getElementById('observationContent');

    if (WhatIfState.observations.length === 0) {
        content.innerHTML = `
            <div class="whatif__panel-placeholder">
                <svg class="whatif__placeholder-icon" viewBox="0 0 60 60" aria-hidden="true">
                    <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3"/>
                    <path d="M30 15v20l15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                </svg>
                <p class="whatif__placeholder-text" data-i18n="whatif.noObservations">${t('whatif.noObservations')}</p>
                <p class="whatif__placeholder-hint" data-i18n="whatif.hint">${t('whatif.hint')}</p>
            </div>
        `;
        translatePage();
        return;
    }

    content.innerHTML = WhatIfState.observations.map(obs => {
        const timeStr = obs.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const typeClass = `whatif__observation-type--${obs.type}`;

        let html = `
            <div class="whatif__observation">
                <div class="whatif__observation-header">
                    <span class="whatif__observation-time">${timeStr}</span>
                    <span class="whatif__observation-type ${typeClass}">${t(`whatif.reaction.${obs.reaction?.type || obs.type}`) || obs.type}</span>
                </div>
                <div class="whatif__observation-text">${obs.text}</div>
        `;

        if (obs.reaction) {
            html += `
                <div class="whatif__observation-reaction">${obs.reaction.equation[WhatIfState.currentLanguage]}</div>
            `;
        }

        html += '</div>';
        return html;
    }).join('');

    translatePage();
}

function clearObservations() {
    WhatIfState.observations = [];
    renderObservations();
}

// ============================================================================
// CONTENTS LIST
// ============================================================================

function renderContentsList() {
    const list = document.getElementById('contentsList');

    if (WhatIfState.beakerContents.length === 0) {
        list.innerHTML = `<li class="whatif__contents-empty" data-i18n="whatif.empty">${t('whatif.empty')}</li>`;
        translatePage();
        return;
    }

    list.innerHTML = WhatIfState.beakerContents.map(chem => `
        <li class="whatif__contents-item" role="listitem">
            <div class="whatif__contents-item-color" style="background: ${chem.color}"></div>
            <div class="whatif__contents-item-info">
                <div class="whatif__contents-item-name">${chem.name}</div>
                <div class="whatif__contents-item-formula">${chem.formula}</div>
            </div>
            <span class="whatif__contents-item-amount">${chem.amount}</span>
            <button class="whatif__contents-remove" aria-label="Remove ${chem.name}" data-chemical-id="${chem.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
            </button>
        </li>
    `).join('');

    // Add remove handlers
    list.querySelectorAll('.whatif__contents-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeChemicalFromBeaker(btn.dataset.chemicalId);
        });
    });

    translatePage();
}

// ============================================================================
// REACTION SUMMARY
// ============================================================================

function showReactionSummary(reaction, chem1, chem2) {
    const summary = document.getElementById('reactionSummary');
    const content = document.getElementById('reactionSummaryContent');

    content.innerHTML = `
        <div class="whatif__summary-row">
            <span class="whatif__summary-label" data-i18n="whatif.summary.reactants">${t('whatif.summary.reactants')}</span>
            <span class="whatif__summary-value">${chem1.name} + ${chem2.name}</span>
        </div>
        <div class="whatif__summary-row">
            <span class="whatif__summary-label" data-i18n="whatif.summary.products">${t('whatif.summary.products')}</span>
            <span class="whatif__summary-value">${reaction.products?.[WhatIfState.currentLanguage] || reaction.products || '—'}</span>
        </div>
        <div class="whatif__summary-row">
            <span class="whatif__summary-label" data-i18n="whatif.summary.type">${t('whatif.summary.type')}</span>
            <span class="whatif__summary-value">${t(`whatif.reaction.${reaction.type}`) || reaction.type}</span>
        </div>
        <div class="whatif__summary-row">
            <span class="whatif__summary-label" data-i18n="whatif.summary.equation">${t('whatif.summary.equation')}</span>
            <span class="whatif__summary-value">${reaction.equation[WhatIfState.currentLanguage]}</span>
        </div>
        <div class="whatif__summary-row">
            <span class="whatif__summary-label" data-i18n="whatif.summary.observations">${t('whatif.summary.observations')}</span>
            <span class="whatif__summary-value">${reaction.observation[WhatIfState.currentLanguage]}</span>
        </div>
    `;

    summary.hidden = false;
    translatePage();
}

function hideReactionSummary() {
    document.getElementById('reactionSummary').hidden = true;
}

// ============================================================================
// GUIDE CARDS
// ============================================================================

function renderGuideCards() {
    const grid = document.getElementById('guideGrid');

    // Define interesting reactions to showcase
    const guideReactions = [
        {
            id: 'rx-h2-evolution',
            icon: '🫧',
            type: 'acid-metal',
            color: '#FEF3C7'
        },
        {
            id: 'rx-co2-evolution',
            icon: '💨',
            type: 'acid-carbonate',
            color: '#FEF3C7'
        },
        {
            id: 'rx-cu-displacement',
            icon: '🔄',
            type: 'displacement',
            color: '#E0E7FF'
        },
        {
            id: 'rx-double-displacement',
            icon: '⬇️',
            type: 'double-displacement',
            color: '#EDE9FE'
        },
        {
            id: 'rx-fe-s-synthesis',
            icon: '✨',
            type: 'combination',
            color: '#D1FAE5'
        },
        {
            id: 'rx-iodine-starch',
            icon: '🔬',
            type: 'organic-test',
            color: '#FFEDD5'
        }
    ];

    grid.innerHTML = guideReactions.map(item => {
        const reaction = LAB_REACTIONS.find(r => r.id === item.id);
        if (!reaction) return '';

        return `
            <article class="whatif-guide__card" style="border-left: 4px solid ${item.color};">
                <div class="whatif-guide__card-header">
                    <div class="whatif-guide__card-icon" style="background: ${item.color};">${item.icon}</div>
                    <div>
                        <h3 class="whatif-guide__card-title">${reaction.title[WhatIfState.currentLanguage]}</h3>
                        <span class="whatif-guide__card-type">${t(`whatif.reaction.${item.type}`) || item.type}</span>
                    </div>
                </div>
                <p class="whatif-guide__card-desc">${reaction.description[WhatIfState.currentLanguage]}</p>
                <div class="whatif-guide__card-reaction">${reaction.equation[WhatIfState.currentLanguage]}</div>
            </article>
        `;
    }).join('');

    translatePage();
}

// ============================================================================
// THEME & LANGUAGE
// ============================================================================

function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Check saved preference
    const savedTheme = localStorage.getItem('vcl-theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
        toggle.setAttribute('aria-pressed', 'true');
        WhatIfState.darkMode = true;
    }

    toggle.addEventListener('click', () => {
        WhatIfState.darkMode = !WhatIfState.darkMode;
        html.classList.toggle('dark', WhatIfState.darkMode);
        toggle.setAttribute('aria-pressed', WhatIfState.darkMode);
        localStorage.setItem('vcl-theme', WhatIfState.darkMode ? 'dark' : 'light');
    });
}

function initLanguageToggle() {
    const toggle = document.getElementById('langToggle');
    const langSpan = toggle.querySelector('.lang-current');

    toggle.addEventListener('click', () => {
        WhatIfState.currentLanguage = WhatIfState.currentLanguage === 'en' ? 'hi' : 'en';
        langSpan.textContent = WhatIfState.currentLanguage === 'en' ? 'EN' : 'हि';
        toggle.setAttribute('aria-pressed', WhatIfState.currentLanguage === 'hi');
        translatePage();
        renderChemicalList();
        renderContentsList();
        renderObservations();
        renderGuideCards();
        if (!document.getElementById('reactionSummary').hidden) {
            // Re-render reaction summary if visible
            const lastReaction = WhatIfState.detectedReactions[WhatIfState.detectedReactions.length - 1];
            if (lastReaction) {
                const reactionId = lastReaction.split('-')[0];
                const reaction = LAB_REACTIONS.find(r => r.id === reactionId);
                if (reaction) {
                    const chem1 = WhatIfState.beakerContents.find(c => c.id === lastReaction.split('-')[1]);
                    const chem2 = WhatIfState.beakerContents.find(c => c.id === lastReaction.split('-')[2]);
                    if (chem1 && chem2) showReactionSummary(reaction, chem1, chem2);
                }
            }
        }
    });
}

function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const translation = t(key);
        if (translation && translation !== key) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        }
    });

    // Update filter buttons
    document.querySelectorAll('.whatif__filter-btn').forEach(btn => {
        const key = btn.dataset.i18n;
        if (key) btn.textContent = t(key);
    });
}

function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navLinks');

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !expanded);
        links.classList.toggle('nav__links--open');
    });

    // Close on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('nav__links--open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'hero__particle';
        const dx = Math.random() * 200 - 100;
        particle.style.cssText = `
            position: absolute;
            width: ${2 + Math.random() * 4}px;
            height: ${2 + Math.random() * 4}px;
            background: var(--color-primary);
            border-radius: 50%;
            opacity: ${0.1 + Math.random() * 0.3};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${10 + Math.random() * 20}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
            --particle-dx: ${dx}px;
        `;
        container.appendChild(particle);
    }
}

// ============================================================================
// START - Update load test marker
// ============================================================================

async function startApp() {
    const marker = document.getElementById('load-test-marker');
    try {
        // Dynamic imports with error handling
        if (marker) { marker.textContent = '⏳ Loading modules...'; marker.style.background = '#F59E0B'; }
        
        const reactionsModule = await import('./data/lab-reactions.js');
        LAB_REACTIONS = reactionsModule.LAB_REACTIONS;
        CHEMICAL_PROPERTIES = reactionsModule.CHEMICAL_PROPERTIES;
        getChemicalProperties = reactionsModule.getChemicalProperties;
        getAllChemicals = reactionsModule.getAllChemicals;
        
        if (marker) { marker.textContent = '⏳ Loading reaction rules...'; }
        
        const rulesModule = await import('./data/reaction-rules.js');
        getReactionBetween = rulesModule.getReactionBetween;
        CHEMICAL_REACTION_PROPS = rulesModule.CHEMICAL_REACTION_PROPS;
        REACTION_RULES = rulesModule.REACTION_RULES;
        
        if (marker) { marker.textContent = '✓ Modules loaded, initializing...'; marker.style.background = '#117A72'; }
        
        init();
        renderGuideCards();
        
        if (marker) { marker.textContent = '✓ App initialized!'; marker.style.background = '#17835D'; }
    } catch (e) {
        console.error('WhatIf Sandbox initialization failed:', e);
        if (marker) {
            marker.textContent = '✗ Init failed: ' + e.message;
            marker.style.background = '#B42338';
        }
        // Show error in chemical list
        const list = document.getElementById('chemicalList');
        if (list) {
            list.innerHTML = `
                <div class="whatif__empty-state" style="padding: var(--space-8); text-align: center; color: var(--color-error);">
                    <div style="font-size: 48px; margin-bottom: var(--space-3);">⚠️</div>
                    <p>Failed to load chemicals</p>
                    <p style="font-size: var(--text-sm); margin-top: var(--space-1); font-family: monospace;">${e.message}</p>
                </div>
            `;
        }
    }
}

// ES modules execute after DOM parsing, but DOMContentLoaded may have already fired
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else {
    startApp();
}