/**
 * Virtual Chemistry Lab - Simulation Engine
 * Fully interactive chemistry practical simulation system
 */

import { LAB_REACTIONS, CHEMICAL_PROPERTIES, getReactionById, getChemicalProperties } from './data/lab-reactions.js';

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const LabState = {
    // App state
    currentScreen: 'selection', // 'selection' | 'simulation'
    currentLanguage: 'en',
    darkMode: false,

    // Current experiment
    currentReaction: null,
    currentStepIndex: 0,
    stepCompleted: [],
    mistakes: 0,
    startTime: null,
    elapsedTime: 0,
    timerInterval: null,
    timerPaused: false,
    totalDuration: 300, // 5 minutes default

    // Beaker state
    beakerContents: [], // Array of added chemicals with amounts
    beakerColor: '#FFFFFF',
    beakerLiquidLevel: 0, // 0-100%
    beakerTemperature: 25,
    beakerPrecipitate: null,
    beakerBubbles: false,
    beakerFumes: false,
    beakerStirring: false,
    beakerHeating: false,

    // UI state
    instructionPanelCollapsed: false,
    shelfCollapsed: false,
    observationPanelCollapsed: false,
    isDragging: false,
    draggedChemical: null,
    dropZoneActive: false,

    // Observation log
    observations: []
};

// ============================================================================
// I18N SYSTEM
// ============================================================================

const LabI18n = {
    en: {
        // Header
        'lab.back': 'Back',
        'lab.selectPractical': 'Select a Practical',
        'lab.step': 'Step',
        'lab.timer': 'Timer',
        'lab.mistakes': 'Mistakes',

        // Selection
        'lab.selectTitle': 'Choose a Practical',
        'lab.selectDesc': 'Select an experiment to start the interactive simulation',
        'lab.search': 'Search practicals',
        'lab.allClasses': 'All Classes',
        'lab.allTypes': 'All Types',
        'lab.class9': 'Class 9',
        'lab.class10': 'Class 10',
        'lab.class11': 'Class 11',
        'lab.class12': 'Class 12',
        'lab.noResults': 'No practicals found',
        'lab.noResultsDesc': 'Try adjusting your filters or search term',
        'lab.start': 'Start',

        // Simulation
        'lab.instruction': 'Instruction',
        'lab.startExperiment': 'Start an experiment to see instructions',
        'lab.prevStep': 'Previous',
        'lab.nextStep': 'Next',
        'lab.chemicals': 'Chemicals',
        'lab.observation': 'Observation',
        'lab.noObservation': 'Perform an action to see observations',
        'lab.dropHere': 'Drop chemical here',
        'lab.volume': 'Volume',
        'lab.temperature': 'Temp',
        'lab.color': 'Color',
        'lab.clear': 'Clear',

        // Completion
        'lab.completed': 'Experiment Completed!',
        'lab.restart': 'Restart Experiment',
        'lab.backToSelection': 'Back to Practicals',

        // Help
        'lab.help': 'How to Use',
        'lab.howToStart': 'Getting Started',
        'lab.helpStep1': 'Select a practical from the list',
        'lab.helpStep2': 'Read the current step instruction',
        'lab.helpStep3': 'Drag a chemical bottle from the shelf to the beaker',
        'lab.helpStep4': 'Follow all steps to complete the experiment',
        'lab.controls': 'Controls',
        'lab.helpTimer': 'Countdown timer - pause/resume with the timer buttons',
        'lab.helpMistakes': 'Counts incorrect chemical selections',
        'lab.helpProgress': 'Shows experiment completion percentage',
        'lab.helpReset': 'Restarts the current experiment from the beginning',
        'lab.tips': 'Tips',
        'lab.tip1': 'Read instructions carefully before adding chemicals',
        'lab.tip2': 'Wrong chemicals increase mistake count but you can retry',
        'lab.tip3': 'Use the info button for experiment details',
        'lab.tip4': 'Switch language anytime with the EN/हि button',

        // Chemical types
        'lab.type.acid-metal': 'Acid + Metal',
        'lab.type.base-metal': 'Base + Metal',
        'lab.type.carbonate-acid': 'Carbonate + Acid',
        'lab.type.combination': 'Combination',
        'lab.type.decomposition': 'Decomposition',
        'lab.type.displacement': 'Displacement',
        'lab.type.double-displacement': 'Double Displacement',
        'lab.type.equilibrium': 'Equilibrium',
        'lab.type.organic-test': 'Organic Tests',
        'lab.type.acid-base-titration': 'Acid-Base Titration',
        'lab.type.acid-base': 'Acid-Base',
        'lab.type.organic-synthesis': 'Organic Synthesis',

        // Stats
        'lab.timeElapsed': 'Time Elapsed',
        'lab.timeRemaining': 'Time Remaining',
        'lab.stepsCompleted': 'Steps Completed',
        'lab.totalMistakes': 'Total Mistakes',
        'lab.timeUp': 'Time limit reached!',
        'lab.experimentReset': 'Experiment reset',
        'lab.finish': 'Finish',

        // Info modal
        'lab.objective': 'Objective',
        'lab.materials': 'Materials Required',
        'lab.procedure': 'Procedure',
        'lab.observations': 'Expected Observations',
        'lab.conclusion': 'Conclusion',
        'lab.equation': 'Chemical Equation'
    },
    hi: {
        'lab.back': 'वापस',
        'lab.selectPractical': 'प्रयोग चुनें',
        'lab.step': 'चरण',
        'lab.timer': 'टाइमर',
        'lab.mistakes': 'गलतियाँ',

        'lab.selectTitle': 'एक प्रयोग चुनें',
        'lab.selectDesc': 'इंटरैक्टिव सिमुलेशन शुरू करने के लिए एक प्रयोग चुनें',
        'lab.search': 'प्रयोग खोजें',
        'lab.allClasses': 'सभी कक्षाएं',
        'lab.allTypes': 'सभी प्रकार',
        'lab.class9': 'कक्षा 9',
        'lab.class10': 'कक्षा 10',
        'lab.class11': 'कक्षा 11',
        'lab.class12': 'कक्षा 12',
        'lab.noResults': 'कोई प्रयोग नहीं मिला',
        'lab.noResultsDesc': 'फिल्टर या खोज शब्द बदलने का प्रयास करें',
        'lab.start': 'शुरू करें',

        'lab.instruction': 'निर्देश',
        'lab.startExperiment': 'निर्देश देखने के लिए एक प्रयोग शुरू करें',
        'lab.prevStep': 'पिछला',
        'lab.nextStep': 'अगला',
        'lab.chemicals': 'रसायन',
        'lab.observation': 'अवलोकन',
        'lab.noObservation': 'अवलोकन देखने के लिए कोई क्रिया करें',
        'lab.dropHere': 'यहाँ रसायन डालें',
        'lab.volume': 'आयतन',
        'lab.temperature': 'ताप',
        'lab.color': 'रंग',
        'lab.clear': 'पारदर्शी',

        'lab.completed': 'प्रयोग पूर्ण!',
        'lab.restart': 'प्रयोग दोहराएं',
        'lab.backToSelection': 'प्रयोगों पर वापस',

        'lab.help': 'उपयोग कैसे करें',
        'lab.howToStart': 'शुरू करना',
        'lab.helpStep1': 'सूची से एक प्रयोग चुनें',
        'lab.helpStep2': 'वर्तमान चरण का निर्देश पढ़ें',
        'lab.helpStep3': 'शेल्फ से रसायन की बोतल को बीकर में खींचें',
        'lab.helpStep4': 'प्रयोग पूरा करने के लिए सभी चरणों का पालन करें',
        'lab.controls': 'नियंत्रण',
        'lab.helpTimer': 'काउंटडाउन टाइमर - टाइमर बटनों से रोकें/चालू करें',
        'lab.helpMistakes': 'गलत रसायन चयन की गिनती',
        'lab.helpProgress': 'प्रयोग पूर्णता प्रतिशत दिखाता है',
        'lab.helpReset': 'वर्तमान प्रयोग को शुरुआत से पुनः आरंभ करता है',
        'lab.tips': 'सुझाव',
        'lab.tip1': 'रसायन डालने से पहले निर्देश ध्यान से पढ़ें',
        'lab.tip2': 'गलत रसायन गलती की गिनती बढ़ाते हैं लेकिन आप पुनः प्रयास कर सकते हैं',
        'lab.tip3': 'प्रयोग विवरण के लिए जानकारी बटन का उपयोग करें',
        'lab.tip4': 'कभी भी EN/हि बटन से भाषा बदलें',

        'lab.type.acid-metal': 'अम्ल + धातु',
        'lab.type.base-metal': 'क्षार + धातु',
        'lab.type.carbonate-acid': 'कार्बोनेट + अम्ल',
        'lab.type.combination': 'संयोग',
        'lab.type.decomposition': 'अपघटन',
        'lab.type.displacement': 'विस्थापन',
        'lab.type.double-displacement': 'द्विविस्थापन',
        'lab.type.equilibrium': 'संतुलन',
        'lab.type.organic-test': 'जैविक परीक्षण',
        'lab.type.acid-base-titration': 'अम्ल-क्षार टाइट्रेशन',
        'lab.type.acid-base': 'अम्ल-क्षार',
        'lab.type.organic-synthesis': 'जैविक संश्लेषण',

        'lab.timeElapsed': 'बीता समय',
        'lab.timeRemaining': 'शेष समय',
        'lab.stepsCompleted': 'पूर्ण चरण',
        'lab.totalMistakes': 'कुल गलतियाँ',
        'lab.timeUp': 'समय सीमा समाप्त!',
        'lab.experimentReset': 'प्रयोग रीसेट',
        'lab.finish': 'समाप्त',

        'lab.objective': 'उद्देश्य',
        'lab.materials': 'आवश्यक सामग्री',
        'lab.procedure': 'प्रक्रिया',
        'lab.observations': 'अपेक्षित अवलोकन',
        'lab.conclusion': 'निष्कर्ष',
        'lab.equation': 'रासायनिक समीकरण'
    }
};

function t(key) {
    return LabI18n[LabState.currentLanguage][key] || key;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('toast--show');
    });

    setTimeout(() => {
        toast.classList.remove('toast--show');
        setTimeout(() => toast.remove(), 300);
    }, duration);

    return toast;
}

// ============================================================================
// SCREEN MANAGEMENT
// ============================================================================

function showScreen(screen) {
    const selectionScreen = document.getElementById('labSelection');
    const simulationScreen = document.getElementById('labSimulation');

    if (screen === 'selection') {
        selectionScreen.hidden = false;
        simulationScreen.hidden = true;
        LabState.currentScreen = 'selection';
        document.getElementById('practicalTitle').textContent = t('lab.selectPractical');
        document.getElementById('labStats').hidden = true;
        document.getElementById('stepIndicator').hidden = true;
        document.getElementById('progressBar').hidden = true;
        document.getElementById('infoBtn').hidden = true;
        document.getElementById('helpBtn').hidden = true;
        document.getElementById('pauseBtn').hidden = true;
        document.getElementById('resumeBtn').hidden = true;
        document.getElementById('resetBtn').hidden = true;
    } else {
        selectionScreen.hidden = true;
        simulationScreen.hidden = false;
        LabState.currentScreen = 'simulation';
    }
}

// ============================================================================
// PRACTICAL SELECTION RENDERING
// ============================================================================

function renderPracticalGrid() {
    const grid = document.getElementById('practicalGrid');
    const searchTerm = document.getElementById('practicalSearch').value.toLowerCase();
    const classFilter = document.getElementById('classFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;

    let filtered = LAB_REACTIONS.filter(reaction => {
        const title = reaction.title[LabState.currentLanguage].toLowerCase();
        const desc = reaction.description[LabState.currentLanguage].toLowerCase();
        const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm);
        const matchesClass = classFilter === 'all' || reaction.class === parseInt(classFilter);
        const matchesType = typeFilter === 'all' || reaction.type === typeFilter;
        return matchesSearch && matchesClass && matchesType;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="lab-empty-state" style="grid-column: 1 / -1;">
                <div class="lab-empty-state__icon">🔍</div>
                <h3 class="lab-empty-state__title" data-i18n="lab.noResults">No practicals found</h3>
                <p class="lab-empty-state__desc" data-i18n="lab.noResultsDesc">Try adjusting your filters or search term</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(reaction => {
        const chemProps = reaction.chemicals.map(id => getChemicalProperties(id));
        const typeLabel = t(`lab.type.${reaction.type}`) || reaction.type;

        return `
            <article class="lab-practical-card" data-reaction-id="${reaction.id}" role="listitem">
                <div class="lab-practical-card__header">
                    <div class="lab-practical-card__icon" style="background: ${getTypeColor(reaction.type)};">
                        ${getTypeIcon(reaction.type)}
                    </div>
                    <div class="lab-practical-card__meta">
                        <span class="lab-practical-card__class lab-practical-card__class--${reaction.class}" data-i18n="lab.class${reaction.class}">Class ${reaction.class}</span>
                        <h3 class="lab-practical-card__title">${reaction.title[LabState.currentLanguage]}</h3>
                        <span class="lab-practical-card__type">${typeLabel}</span>
                    </div>
                </div>
                <p class="lab-practical-card__desc">${reaction.description[LabState.currentLanguage]}</p>
                <div class="lab-practical-card__footer">
                    <div class="lab-practical-card__stats">
                        <span class="lab-practical-card__stat">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 6v6l4 2"/>
                            </svg>
                            ${reaction.duration / 60} min
                        </span>
                        <span class="lab-practical-card__stat">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M9 11l3 3L22 4"/>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                            </svg>
                            ${reaction.steps.length} steps
                        </span>
                    </div>
                    <button class="btn btn--primary lab-practical-card__btn" data-action="start" data-i18n="lab.start">Start</button>
                </div>
            </article>
        `;
    }).join('');

    // Add click handlers
    grid.querySelectorAll('[data-action="start"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.lab-practical-card');
            const reactionId = card.dataset.reactionId;
            startExperiment(reactionId);
        });
    });

    // Make whole card clickable
    grid.querySelectorAll('.lab-practical-card').forEach(card => {
        card.addEventListener('click', () => {
            const reactionId = card.dataset.reactionId;
            startExperiment(reactionId);
        });
        card.style.cursor = 'pointer';
    });
}

function getTypeColor(type) {
    const colors = {
        'acid-metal': '#FEF3C7',
        'base-metal': '#FCE7F3',
        'carbonate-acid': '#FEF3C7',
        'combination': '#D1FAE5',
        'decomposition': '#FEE2E2',
        'displacement': '#E0E7FF',
        'double-displacement': '#EDE9FE',
        'equilibrium': '#FCE7F3',
        'organic-test': '#FFEDD5',
        'acid-base-titration': '#F0FDF4',
        'acid-base': '#F0FDF4',
        'organic-synthesis': '#FAF5FF'
    };
    return colors[type] || '#F3F4F6';
}

function getTypeIcon(type) {
    const icons = {
        'acid-metal': '⚗️',
        'base-metal': '🧪',
        'carbonate-acid': '🫧',
        'combination': '➕',
        'decomposition': '🔥',
        'displacement': '↔️',
        'double-displacement': '⇄',
        'equilibrium': '⚖️',
        'organic-test': '🌿',
        'acid-base-titration': '📊',
        'acid-base': '🧪',
        'organic-synthesis': '🧬'
    };
    return icons[type] || '🔬';
}

// ============================================================================
// EXPERIMENT ENGINE
// ============================================================================

function startExperiment(reactionId) {
    const reaction = getReactionById(reactionId);
    if (!reaction) return;

    // Reset state
    LabState.currentReaction = reaction;
    LabState.currentStepIndex = 0;
    LabState.stepCompleted = new Array(reaction.steps.length).fill(false);
    LabState.mistakes = 0;
    LabState.startTime = Date.now();
    LabState.elapsedTime = 0;
    LabState.timerPaused = false;
    LabState.totalDuration = reaction.duration;
    LabState.beakerContents = [];
    LabState.beakerColor = '#FFFFFF';
    LabState.beakerLiquidLevel = 0;
    LabState.beakerTemperature = 25;
    LabState.beakerPrecipitate = null;
    LabState.beakerBubbles = false;
    LabState.beakerFumes = false;
    LabState.beakerStirring = false;
    LabState.beakerHeating = false;
    LabState.observations = [];

    // Show simulation screen
    showScreen('simulation');

    // Update header
    document.getElementById('practicalTitle').textContent = reaction.title[LabState.currentLanguage];
    document.getElementById('labStats').hidden = false;
    document.getElementById('stepIndicator').hidden = false;
    document.getElementById('progressBar').hidden = false;
    document.getElementById('infoBtn').hidden = false;
    document.getElementById('helpBtn').hidden = false;
    document.getElementById('pauseBtn').hidden = false;
    document.getElementById('resumeBtn').hidden = true;
    document.getElementById('resetBtn').hidden = false;

    // Update step indicator
    updateStepIndicator();

    // Start timer
    startTimer();

    // Render shelf chemicals
    renderChemicalShelf();

    // Render first instruction
    renderInstruction();

    // Reset beaker
    resetBeakerVisuals();

    // Scroll to top
    document.getElementById('instructionContent').scrollTop = 0;
}

function updateStepIndicator() {
    const reaction = LabState.currentReaction;
    if (!reaction) return;

    const current = LabState.currentStepIndex + 1;
    const total = reaction.steps.length;

    document.getElementById('currentStep').textContent = current;
    document.getElementById('totalSteps').textContent = total;

    // Update progress bar
    const progress = (current / total) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressBar').setAttribute('aria-valuenow', Math.round(progress));

    // Update mistakes
    document.getElementById('mistakesDisplay').textContent = LabState.mistakes;
}

function startTimer() {
    if (LabState.timerInterval) {
        clearInterval(LabState.timerInterval);
    }

    LabState.timerInterval = setInterval(() => {
        if (!LabState.timerPaused && LabState.currentScreen === 'simulation') {
            LabState.elapsedTime = Math.floor((Date.now() - LabState.startTime) / 1000);
            const remaining = Math.max(0, LabState.totalDuration - LabState.elapsedTime);
            document.getElementById('timerDisplay').textContent = formatTime(remaining);

            if (remaining <= 0) {
                // Time's up - but don't auto-fail, just show warning
                if (remaining === 0) {
                    createToast(t('lab.timeUp') || 'Time limit reached! You can continue.', 'warning', 5000);
                }
            }
        }
    }, 1000);
}

function pauseTimer() {
    LabState.timerPaused = true;
    document.getElementById('pauseBtn').hidden = true;
    document.getElementById('resumeBtn').hidden = false;
}

function resumeTimer() {
    LabState.timerPaused = false;
    // Adjust start time to account for pause duration
    LabState.startTime = Date.now() - (LabState.elapsedTime * 1000);
    document.getElementById('pauseBtn').hidden = false;
    document.getElementById('resumeBtn').hidden = true;
}

function resetExperiment() {
    if (!LabState.currentReaction) return;

    // Reset all state
    LabState.currentStepIndex = 0;
    LabState.stepCompleted = new Array(LabState.currentReaction.steps.length).fill(false);
    LabState.mistakes = 0;
    LabState.startTime = Date.now();
    LabState.elapsedTime = 0;
    LabState.timerPaused = false;
    LabState.beakerContents = [];
    LabState.beakerColor = '#FFFFFF';
    LabState.beakerLiquidLevel = 0;
    LabState.beakerTemperature = 25;
    LabState.beakerPrecipitate = null;
    LabState.beakerBubbles = false;
    LabState.beakerFumes = false;
    LabState.beakerStirring = false;
    LabState.beakerHeating = false;
    LabState.observations = [];

    // Update UI
    updateStepIndicator();
    document.getElementById('mistakesDisplay').textContent = '0';
    document.getElementById('timerDisplay').textContent = formatTime(LabState.totalDuration);

    // Re-render
    renderChemicalShelf();
    renderInstruction();
    resetBeakerVisuals();
    clearObservations();

    // Restart timer
    startTimer();

    createToast(t('lab.experimentReset') || 'Experiment reset', 'success');
}

function goBackToSelection() {
    // Stop timer
    if (LabState.timerInterval) {
        clearInterval(LabState.timerInterval);
        LabState.timerInterval = null;
    }

    // Close any modals
    closeAllModals();

    // Show selection screen
    showScreen('selection');

    // Reset state
    LabState.currentReaction = null;
    LabState.currentStepIndex = 0;
}

function nextStep() {
    const reaction = LabState.currentReaction;
    if (!reaction) return;

    if (LabState.currentStepIndex < reaction.steps.length - 1) {
        LabState.stepCompleted[LabState.currentStepIndex] = true;
        LabState.currentStepIndex++;
        updateStepIndicator();
        renderInstruction();
        renderChemicalShelf(); // Update available chemicals
    } else {
        // Experiment completed!
        completeExperiment();
    }
}

function prevStep() {
    if (LabState.currentStepIndex > 0) {
        LabState.stepCompleted[LabState.currentStepIndex] = false;
        LabState.currentStepIndex--;
        updateStepIndicator();
        renderInstruction();
        renderChemicalShelf();
    }
}

function completeExperiment() {
    // Stop timer
    if (LabState.timerInterval) {
        clearInterval(LabState.timerInterval);
        LabState.timerInterval = null;
    }

    // Show completion modal
    showCompletionModal();
}

function showCompletionModal() {
    const reaction = LabState.currentReaction;
    const modal = document.getElementById('completionModal');
    const messageEl = document.getElementById('completionMessage');
    const statsEl = document.getElementById('completionStats');

    messageEl.textContent = `${reaction.title[LabState.currentLanguage]} has been completed successfully!`;

    statsEl.innerHTML = `
        <div class="modal__completion-stat">
            <span class="modal__completion-stat__value">${formatTime(LabState.elapsedTime)}</span>
            <span class="modal__completion-stat__label" data-i18n="lab.timeElapsed">${t('lab.timeElapsed')}</span>
        </div>
        <div class="modal__completion-stat">
            <span class="modal__completion-stat__value">${LabState.currentStepIndex + 1}/${reaction.steps.length}</span>
            <span class="modal__completion-stat__label" data-i18n="lab.stepsCompleted">${t('lab.stepsCompleted')}</span>
        </div>
        <div class="modal__completion-stat">
            <span class="modal__completion-stat__value">${LabState.mistakes}</span>
            <span class="modal__completion-stat__label" data-i18n="lab.totalMistakes">${t('lab.totalMistakes')}</span>
        </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Focus first button
    setTimeout(() => {
        document.getElementById('restartBtn').focus();
    }, 100);
}

function closeCompletionModal() {
    document.getElementById('completionModal').hidden = true;
    document.body.style.overflow = '';
}

// ============================================================================
// INSTRUCTION RENDERING
// ============================================================================

function renderInstruction() {
    const reaction = LabState.currentReaction;
    if (!reaction) return;

    const step = reaction.steps[LabState.currentStepIndex];
    const content = document.getElementById('instructionContent');
    const nav = document.getElementById('instructionNav');
    const prevBtn = document.getElementById('prevStepBtn');
    const nextBtn = document.getElementById('nextStepBtn');

    // Build instruction HTML
    let html = `
        <div class="lab-instruction-step">
            <div class="lab-instruction-step__header">
                <span class="lab-instruction-step__number lab-instruction-step__number--current">${LabState.currentStepIndex + 1}</span>
                <span class="lab-instruction-step__title">${step.instruction[LabState.currentLanguage]}</span>
            </div>
    `;

    // Add chemical requirement if applicable
    if (step.chemical && step.chemical !== 'heat') {
        const chemProps = getChemicalProperties(step.chemical);
        html += `
            <div class="lab-instruction-step__chemical">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    <path d="M12 22V12M8 16l4-4 4 4"/>
                </svg>
                <span>Required: ${chemProps.name[LabState.currentLanguage]} (${chemProps.formula}) - ${step.amount}</span>
            </div>
        `;
    }

    // Add observation hint if this step has been attempted
    if (LabState.stepCompleted[LabState.currentStepIndex]) {
        html += `
            <div class="lab-instruction-step__observation">
                ✓ ${step.observation[LabState.currentLanguage]}
            </div>
        `;
    }

    html += '</div>';

    // Add previous steps (completed)
    for (let i = 0; i < LabState.currentStepIndex; i++) {
        const prevStep = reaction.steps[i];
        html = `
            <div class="lab-instruction-step" style="opacity: 0.6;">
                <div class="lab-instruction-step__header">
                    <span class="lab-instruction-step__number lab-instruction-step__number--completed">${i + 1}</span>
                    <span class="lab-instruction-step__title">${prevStep.instruction[LabState.currentLanguage]}</span>
                </div>
                <div class="lab-instruction-step__observation">
                    ✓ ${prevStep.observation[LabState.currentLanguage]}
                </div>
            </div>
        ` + html;
    }

    content.innerHTML = html;

    // Update navigation
    prevBtn.disabled = LabState.currentStepIndex === 0;
    nextBtn.disabled = false;

    if (LabState.currentStepIndex === reaction.steps.length - 1) {
        nextBtn.innerHTML = `<span data-i18n="lab.finish">Finish</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    } else {
        nextBtn.innerHTML = `<span data-i18n="lab.nextStep">${t('lab.nextStep')}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`;
    }

    nav.hidden = false;
    translatePage(); // Re-translate new elements
}

function clearObservations() {
    const content = document.getElementById('observationContent');
    content.innerHTML = `<div class="lab-observation-panel__placeholder" data-i18n="lab.noObservation">${t('lab.noObservation')}</div>`;
}

function addObservation(stepIndex, text) {
    const content = document.getElementById('observationContent');

    // Remove placeholder if present
    const placeholder = content.querySelector('.lab-observation-panel__placeholder');
    if (placeholder) placeholder.remove();

    const obs = document.createElement('div');
    obs.className = 'lab-observation';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    obs.innerHTML = `
        <div class="lab-observation__header">
            <span class="lab-observation__step">Step ${stepIndex + 1}</span>
            <span class="lab-observation__time">${time}</span>
        </div>
        <div class="lab-observation__text">${text}</div>
    `;

    content.insertBefore(obs, content.firstChild);

    // Auto-scroll to top
    content.scrollTop = 0;
}

// ============================================================================
// CHEMICAL SHELF RENDERING
// ============================================================================

function renderChemicalShelf() {
    const reaction = LabState.currentReaction;
    if (!reaction) {
        document.getElementById('shelfContent').innerHTML = '';
        return;
    }

    const currentStep = reaction.steps[LabState.currentStepIndex];
    const requiredChemical = currentStep.chemical;

    // Group chemicals by type
    const chemicals = reaction.chemicals.map(id => {
        const props = getChemicalProperties(id);
        const isRequired = id === requiredChemical;
        const isHeat = id === 'heat';
        const isCompleted = LabState.beakerContents.some(c => c.id === id);
        const isWrongStep = !isRequired && !isHeat && id !== 'water' && id !== 'phenolphthalein' && id !== 'methyl-orange';

        return { ...props, id, isRequired, isHeat, isCompleted, isWrongStep };
    });

    // Group by type
    const groups = {
        liquids: chemicals.filter(c => c.type === 'liquid' && !c.isHeat),
        solids: chemicals.filter(c => c.type === 'solid'),
        gases: chemicals.filter(c => c.type === 'gas'),
        indicators: chemicals.filter(c => c.id === 'phenolphthalein' || c.id === 'methyl-orange'),
        special: chemicals.filter(c => c.isHeat)
    };

    let html = '';

    if (groups.liquids.length > 0) {
        html += renderChemicalGroup('Solutions', groups.liquids);
    }
    if (groups.solids.length > 0) {
        html += renderChemicalGroup('Solids', groups.solids);
    }
    if (groups.indicators.length > 0) {
        html += renderChemicalGroup('Indicators', groups.indicators);
    }
    if (groups.gases.length > 0) {
        html += renderChemicalGroup('Gases', groups.groups.gases);
    }
    if (groups.special.length > 0) {
        html += renderChemicalGroup('Equipment', groups.special);
    }

    document.getElementById('shelfContent').innerHTML = html;

    // Add drag handlers
    initDragAndDrop();
}

function renderChemicalGroup(label, chemicals) {
    return `
        <div class="lab-chemical-group">
            <div class="lab-chemical-group__label">${label}</div>
            <div class="lab-chemical-list">
                ${chemicals.map(chem => renderChemicalBottle(chem)).join('')}
            </div>
        </div>
    `;
}

function renderChemicalBottle(chem) {
    const isDisabled = chem.isCompleted && !['water', 'phenolphthalein', 'methyl-orange'].includes(chem.id);
    const isHint = chem.isRequired && !chem.isCompleted;
    const liquidHeight = chem.type === 'liquid' ? '70%' : '0%';

    return `
        <div class="lab-chemical-bottle ${isDisabled ? 'lab-chemical-bottle--disabled' : ''} ${isHint ? 'lab-chemical-bottle--hint' : ''}"
             draggable="true"
             data-chemical-id="${chem.id}"
             data-chemical-name="${chem.name[LabState.currentLanguage]}"
             data-chemical-formula="${chem.formula}"
             data-chemical-color="${chem.color}"
             data-chemical-type="${chem.type}"
             ${isDisabled ? 'aria-disabled="true"' : ''}
             aria-label="${chem.name[LabState.currentLanguage]} (${chem.formula})"
             role="button"
             tabindex="${isDisabled ? '-1' : '0'}">
            <div class="lab-chemical-bottle__visual">
                <div class="lab-chemical-bottle__bottle">
                    <div class="lab-chemical-bottle__glass">
                        ${chem.type === 'liquid' ? `
                            <div class="lab-chemical-bottle__liquid" style="height: ${liquidHeight}; background: ${chem.color};"></div>
                        ` : ''}
                        <div class="lab-chemical-bottle__label-area">
                            <div class="lab-chemical-bottle__formula">${chem.formula}</div>
                        </div>
                    </div>
                    <div class="lab-chemical-bottle__cap"></div>
                </div>
            </div>
            <div class="lab-chemical-bottle__info">
                <div class="lab-chemical-bottle__name">${chem.name[LabState.currentLanguage]}</div>
                <div class="lab-chemical-bottle__formula-text">${chem.formula}</div>
            </div>
            <div class="lab-chemical-bottle__volume">${isHint ? '✓ Required' : 'Available'}</div>
        </div>
    `;
}

// ============================================================================
// DRAG AND DROP
// ============================================================================

function initDragAndDrop() {
    const bottles = document.querySelectorAll('.lab-chemical-bottle:not(.lab-chemical-bottle--disabled)');
    const dropZone = document.getElementById('dropZone');
    const beakerArea = document.getElementById('beakerArea');

    // Drag start
    bottles.forEach(bottle => {
        bottle.addEventListener('dragstart', handleDragStart);
        bottle.addEventListener('dragend', handleDragEnd);

        // Touch support
        bottle.addEventListener('touchstart', handleTouchStart, { passive: false });
        bottle.addEventListener('touchmove', handleTouchMove, { passive: false });
        bottle.addEventListener('touchend', handleTouchEnd);

        // Click fallback for accessibility
        bottle.addEventListener('click', handleBottleClick);
        bottle.addEventListener('keydown', handleBottleKeydown);
    });

    // Drop zone events
    beakerArea.addEventListener('dragover', handleDragOver);
    beakerArea.addEventListener('dragleave', handleDragLeave);
    beakerArea.addEventListener('drop', handleDrop);
}

function handleDragStart(e) {
    const bottle = e.target.closest('.lab-chemical-bottle');
    if (!bottle || bottle.classList.contains('lab-chemical-bottle--disabled')) {
        e.preventDefault();
        return;
    }

    LabState.isDragging = true;
    LabState.draggedChemical = {
        id: bottle.dataset.chemicalId,
        name: bottle.dataset.chemicalName,
        formula: bottle.dataset.chemicalFormula,
        color: bottle.dataset.chemicalColor,
        type: bottle.dataset.chemicalType
    };

    bottle.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', bottle.dataset.chemicalId);

    // Show drop zone
    document.getElementById('dropZone').classList.add('lab-drop-zone--active');
}

function handleDragEnd(e) {
    const bottle = e.target.closest('.lab-chemical-bottle');
    if (bottle) {
        bottle.classList.remove('dragging');
    }
    LabState.isDragging = false;
    LabState.draggedChemical = null;
    document.getElementById('dropZone').classList.remove('lab-drop-zone--active');
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    document.getElementById('dropZone').classList.add('lab-drop-zone--active');
}

function handleDragLeave(e) {
    // Only hide if leaving the beaker area entirely
    if (!e.currentTarget.contains(e.relatedTarget)) {
        document.getElementById('dropZone').classList.remove('lab-drop-zone--active');
    }
}

function handleDrop(e) {
    e.preventDefault();
    document.getElementById('dropZone').classList.remove('lab-drop-zone--active');

    const chemicalId = e.dataTransfer.getData('text/plain');
    if (chemicalId) {
        processChemicalDrop(chemicalId);
    }
}

// Touch support
let touchStartPos = null;
let touchBottle = null;

function handleTouchStart(e) {
    const bottle = e.target.closest('.lab-chemical-bottle');
    if (!bottle || bottle.classList.contains('lab-chemical-bottle--disabled')) return;

    touchBottle = bottle;
    touchStartPos = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
    };

    // Visual feedback
    bottle.style.transform = 'scale(1.05)';
    bottle.style.zIndex = '100';
    bottle.style.transition = 'transform 0.1s';

    // Prevent scroll
    e.preventDefault();
}

function handleTouchMove(e) {
    if (!touchBottle || !touchStartPos) return;

    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartPos.x;
    const deltaY = touch.clientY - touchStartPos.y;

    touchBottle.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;

    // Check if over beaker area
    const beakerArea = document.getElementById('beakerArea');
    const rect = beakerArea.getBoundingClientRect();
    const isOverBeaker = touch.clientX >= rect.left && touch.clientX <= rect.right &&
                         touch.clientY >= rect.top && touch.clientY <= rect.bottom;

    if (isOverBeaker) {
        document.getElementById('dropZone').classList.add('lab-drop-zone--active');
    } else {
        document.getElementById('dropZone').classList.remove('lab-drop-zone--active');
    }

    e.preventDefault();
}

function handleTouchEnd(e) {
    if (!touchBottle || !touchStartPos) return;

    const touch = e.changedTouches[0];
    const beakerArea = document.getElementById('beakerArea');
    const rect = beakerArea.getBoundingClientRect();
    const isOverBeaker = touch.clientX >= rect.left && touch.clientX <= rect.right &&
                         touch.clientY >= rect.top && touch.clientY <= rect.bottom;

    // Reset bottle position
    touchBottle.style.transform = '';
    touchBottle.style.zIndex = '';
    touchBottle.style.transition = '';

    document.getElementById('dropZone').classList.remove('lab-drop-zone--active');

    if (isOverBeaker) {
        const chemicalId = touchBottle.dataset.chemicalId;
        processChemicalDrop(chemicalId);
    }

    touchBottle = null;
    touchStartPos = null;
}

// Click/keyboard fallback
function handleBottleClick(e) {
    const bottle = e.target.closest('.lab-chemical-bottle');
    if (!bottle || bottle.classList.contains('lab-chemical-bottle--disabled')) return;

    const chemicalId = bottle.dataset.chemicalId;
    processChemicalDrop(chemicalId);
}

function handleBottleKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleBottleClick(e);
    }
}

// ============================================================================
// CHEMICAL PROCESSING
// ============================================================================

function processChemicalDrop(chemicalId) {
    const reaction = LabState.currentReaction;
    if (!reaction) return;

    const currentStep = reaction.steps[LabState.currentStepIndex];
    const requiredChemical = currentStep.chemical;

    // Check if this is the correct chemical for current step
    const isCorrect = chemicalId === requiredChemical;
    const isHeat = chemicalId === 'heat';
    const isIndicator = ['phenolphthalein', 'methyl-orange'].includes(chemicalId);
    const isWater = chemicalId === 'water';

    // Special case: heat is not a draggable chemical, it's an action
    if (isHeat) {
        // Heat is handled separately via UI button (not implemented in this version)
        createToast('Use the heating button (not implemented in demo)', 'info');
        return;
    }

    if (isCorrect || isIndicator || isWater) {
        // Correct chemical!
        addChemicalToBeaker(chemicalId, currentStep.amount);
        applyStepEffects(currentStep);

        // Mark step as completed
        LabState.stepCompleted[LabState.currentStepIndex] = true;

        // Add observation
        addObservation(LabState.currentStepIndex, currentStep.observation[LabState.currentLanguage]);

        // Visual feedback
        createToast(`✓ Added ${currentStep.amount} of ${getChemicalProperties(chemicalId).name[LabState.currentLanguage]}`, 'success');

        // Auto-advance after short delay
        setTimeout(() => {
            nextStep();
        }, 1500);
    } else {
        // Wrong chemical
        LabState.mistakes++;
        document.getElementById('mistakesDisplay').textContent = LabState.mistakes;

        const chemName = getChemicalProperties(chemicalId).name[LabState.currentLanguage];
        createToast(`✗ ${chemName} is not required for this step`, 'error');

        // Shake beaker for feedback
        document.getElementById('beaker').style.animation = 'shake 0.5s';
        setTimeout(() => {
            document.getElementById('beaker').style.animation = '';
        }, 500);
    }

    // Re-render shelf to update availability
    renderChemicalShelf();
}

function addChemicalToBeaker(chemicalId, amount) {
    const props = getChemicalProperties(chemicalId);

    LabState.beakerContents.push({
        id: chemicalId,
        name: props.name[LabState.currentLanguage],
        formula: props.formula,
        amount: amount,
        color: props.color,
        type: props.type,
        timestamp: Date.now()
    });

    // Update liquid level (approximate)
    const volumeMatch = amount.match(/(\d+(?:\.\d+)?)\s*(mL|g|drops?)/i);
    if (volumeMatch) {
        const value = parseFloat(volumeMatch[1]);
        const unit = volumeMatch[2].toLowerCase();
        let ml = value;
        if (unit === 'g') ml = value; // Approximate
        if (unit.includes('drop')) ml = value * 0.05;
        LabState.beakerLiquidLevel = Math.min(100, LabState.beakerLiquidLevel + ml * 1.5);
    }

    // Update color (simple blending for demo)
    if (props.type === 'liquid' && props.color !== '#FFFFFF') {
        LabState.beakerColor = props.color;
    }

    updateBeakerVisuals();
}

function applyStepEffects(step) {
    const effects = step.effects;
    if (!effects) return;

    // Color change
    if (effects.color) {
        LabState.beakerColor = effects.color;
    }

    // Liquid level
    if (effects.liquidLevel) {
        LabState.beakerLiquidLevel = effects.liquidLevel;
    }

    // Precipitate
    if (effects.precipitate) {
        LabState.beakerPrecipitate = effects.precipitate;
        createPrecipitateParticles(effects.precipitate.color);
    }

    // Bubbles
    if (effects.bubbles) {
        LabState.beakerBubbles = true;
        createBubbles();
    }

    // Fumes
    if (effects.fumes) {
        LabState.beakerFumes = true;
        createFumes(effects.fumes.color);
    }

    // Heating
    if (effects.heating) {
        LabState.beakerHeating = true;
        showHeatingIndicator();
    }

    // Stirring
    if (effects.stirring) {
        LabState.beakerStirring = true;
        showStirrer();
    }

    // Gas evolution
    if (effects.gas) {
        showGasEffect(effects.gas);
    }

    // Solids
    if (effects.solids) {
        effects.solids.forEach(solid => {
            if (solid.settles) {
                createSettledSolid(solid.color);
            }
        });
    }

    // Endpoint (for titrations)
    if (effects.endpoint) {
        createEndpointFlash();
    }

    // Condensation
    if (effects.condensation) {
        showCondensation();
    }

    // Bright light (magnesium burning)
    if (effects.brightLight) {
        createBrightLight();
    }

    // Glow (iron sulfide)
    if (effects.glow) {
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
        createToast(`👃 ${effects.smell === 'fruity' ? 'Fruity smell of ester detected!' : 'Characteristic smell detected'}`, 'info', 4000);
    }

    // Viscosity
    if (effects.viscosity === 'high') {
        createToast('Mixture becomes thick and pasty', 'info');
    }

    updateBeakerVisuals();
}

// ============================================================================
// BEAKER VISUAL EFFECTS
// ============================================================================

function updateBeakerVisuals() {
    const liquid = document.getElementById('beakerLiquid');
    const solid = document.getElementById('beakerSolid');
    const markings = document.getElementById('beakerMarkings');
    const volumeDisplay = document.getElementById('volumeDisplay');
    const tempDisplay = document.getElementById('tempDisplay');
    const colorDisplay = document.getElementById('colorDisplay');
    const dropZone = document.getElementById('dropZone');

    // Liquid level
    const scaleY = LabState.beakerLiquidLevel / 100;
    liquid.style.transform = `scaleY(${scaleY})`;
    liquid.style.fill = LabState.beakerColor;

    // Volume display
    volumeDisplay.textContent = `${Math.round(LabState.beakerLiquidLevel * 2.5)} mL`;

    // Temperature
    tempDisplay.textContent = `${LabState.beakerTemperature}°C`;

    // Color name
    const colorNames = {
        '#FFFFFF': t('lab.clear'),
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
        '#E0F2FE': 'Clear'
    };
    colorDisplay.textContent = colorNames[LabState.beakerColor] || 'Colored';

    // Hide drop zone when liquid present
    if (LabState.beakerLiquidLevel > 10) {
        dropZone.style.opacity = '0';
        dropZone.style.pointerEvents = 'none';
    } else {
        dropZone.style.opacity = '';
        dropZone.style.pointerEvents = '';
    }

    // Generate volume markings
    if (markings.children.length === 0) {
        generateMarkings();
    }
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
        line.setAttribute('class', 'lab-beaker__marking');
        markings.appendChild(line);

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', '46');
        text.setAttribute('y', y);
        text.setAttribute('class', 'lab-beaker__marking-text');
        text.textContent = `${volumes[i]}`;
        markings.appendChild(text);
    });
}

function resetBeakerVisuals() {
    LabState.beakerColor = '#FFFFFF';
    LabState.beakerLiquidLevel = 0;
    LabState.beakerTemperature = 25;
    LabState.beakerPrecipitate = null;
    LabState.beakerBubbles = false;
    LabState.beakerFumes = false;
    LabState.beakerStirring = false;
    LabState.beakerHeating = false;

    // Clear all visual effects
    document.getElementById('beakerPrecipitate').innerHTML = '';
    document.getElementById('beakerBubbles').innerHTML = '';
    document.getElementById('beakerFumes').innerHTML = '';
    document.getElementById('beakerStirrer').style.display = 'none';
    document.getElementById('heatingIndicator').style.display = 'none';
    document.getElementById('gasEffect').innerHTML = '';

    updateBeakerVisuals();
}

function createPrecipitateParticles(color) {
    const container = document.getElementById('beakerPrecipitate');
    container.style.display = 'block';
    container.innerHTML = '';

    for (let i = 0; i < 30; i++) {
        const particle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const cx = 55 + Math.random() * 90;
        const cy = 225 - Math.random() * 20;
        const r = 1.5 + Math.random() * 2;

        particle.setAttribute('cx', cx);
        particle.setAttribute('cy', cy);
        particle.setAttribute('r', r);
        particle.setAttribute('fill', color);
        particle.setAttribute('class', 'lab-beaker__precipitate-particle');
        particle.style.animationDelay = `${Math.random() * 1}s`;
        container.appendChild(particle);
    }
}

function createBubbles() {
    const container = document.getElementById('beakerBubbles');
    container.style.display = 'block';
    container.innerHTML = '';

    for (let i = 0; i < 15; i++) {
        const bubble = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const cx = 60 + Math.random() * 80;
        const cy = 200 + Math.random() * 30;
        const r = 2 + Math.random() * 4;

        bubble.setAttribute('cx', cx);
        bubble.setAttribute('cy', cy);
        bubble.setAttribute('r', r);
        bubble.setAttribute('fill', 'rgba(255,255,255,0.6)');
        bubble.setAttribute('stroke', 'rgba(255,255,255,0.3)');
        bubble.setAttribute('stroke-width', '0.5');
        bubble.setAttribute('class', 'lab-beaker__bubble');
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        bubble.style.animationDuration = `${2 + Math.random() * 2}s`;
        container.appendChild(bubble);
    }

    // Also show gas effect above beaker
    showGasEffect({ name: 'gas', colorless: true });
}

function createFumes(color) {
    const container = document.getElementById('beakerFumes');
    container.style.display = 'block';
    container.innerHTML = '';

    for (let i = 0; i < 10; i++) {
        const fume = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        const cx = 95 + (Math.random() - 0.5) * 20;
        const cy = 35 - i * 5;
        const rx = 8 + Math.random() * 6;
        const ry = 4 + Math.random() * 3;

        fume.setAttribute('cx', cx);
        fume.setAttribute('cy', cy);
        fume.setAttribute('rx', rx);
        fume.setAttribute('ry', ry);
        fume.setAttribute('fill', color || 'rgba(200,200,200,0.3)');
        fume.setAttribute('class', 'lab-beaker__fume');
        fume.style.animationDelay = `${i * 0.3}s`;
        fume.style.animationDuration = `${3 + Math.random() * 2}s`;
        container.appendChild(fume);
    }
}

function showHeatingIndicator() {
    document.getElementById('heatingIndicator').style.display = 'flex';
}

function showStirrer() {
    const stirrer = document.getElementById('beakerStirrer');
    stirrer.style.display = 'block';
    stirrer.classList.add('stirring');
}

function showGasEffect(gas) {
    const container = document.getElementById('gasEffect');
    container.innerHTML = '';

    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'lab-gas-effect__particle';
        particle.style.left = `${10 + i * 10}%`;
        particle.style.animationDelay = `${i * 0.25}s`;
        particle.style.background = gas.colorless ? 'rgba(200,200,200,0.6)' : 'rgba(255,200,100,0.6)';
        container.appendChild(particle);
    }
}

function createSettledSolid(color) {
    const container = document.getElementById('beakerSolid');
    container.style.display = 'block';
    container.style.fill = color;
    container.style.transform = 'scaleY(0.3)';
}

function createEndpointFlash() {
    // Flash the beaker liquid
    const liquid = document.getElementById('beakerLiquid');
    liquid.style.transition = 'fill 0.3s';
    liquid.style.fill = '#FCE7F3'; // Pink for phenolphthalein
    setTimeout(() => {
        liquid.style.fill = LabState.beakerColor;
    }, 1000);
}

function showCondensation() {
    createToast('Water droplets forming on tube walls', 'info');
}

function createBrightLight() {
    createToast('⚠️ Intense white light! Do not look directly', 'warning', 5000);
    // Flash screen
    document.body.style.animation = 'flash 0.1s 3';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 600);
}

function createGlowEffect() {
    const beaker = document.getElementById('beaker');
    beaker.style.filter = 'drop-shadow(0 0 20px #FACC15)';
    setTimeout(() => {
        beaker.style.filter = '';
    }, 2000);
}

function createSilverMirror() {
    const beaker = document.getElementById('beaker');
    beaker.style.filter = 'drop-shadow(0 0 15px #E5E7EB)';
    createToast('✨ Silver mirror formed on glass!', 'success', 4000);
    setTimeout(() => {
        beaker.style.filter = '';
    }, 3000);
}

function showLayers() {
    createToast('Two liquid layers visible', 'info');
}

// ============================================================================
// MODALS
// ============================================================================

function showInfoModal() {
    const reaction = LabState.currentReaction;
    if (!reaction) return;

    const modal = document.getElementById('infoModal');
    const titleEl = document.getElementById('infoTitle');
    const bodyEl = document.getElementById('infoBody');

    titleEl.textContent = reaction.title[LabState.currentLanguage];

    bodyEl.innerHTML = `
        <div class="lab-info-section">
            <h3 data-i18n="lab.objective">${t('lab.objective')}</h3>
            <p>${reaction.description[LabState.currentLanguage]}</p>
        </div>
        <div class="lab-info-section">
            <h3 data-i18n="lab.materials">${t('lab.materials')}</h3>
            <ul>
                ${reaction.chemicals.map(id => {
                    const props = getChemicalProperties(id);
                    return `<li>${props.name[LabState.currentLanguage]} (${props.formula})</li>`;
                }).join('')}
            </ul>
        </div>
        <div class="lab-info-section">
            <h3 data-i18n="lab.procedure">${t('lab.procedure')}</h3>
            <ol>
                ${reaction.steps.map((step, i) => `
                    <li><strong>Step ${i + 1}:</strong> ${step.instruction[LabState.currentLanguage]}</li>
                `).join('')}
            </ol>
        </div>
        <div class="lab-info-section">
            <h3 data-i18n="lab.observations">${t('lab.observations')}</h3>
            <ul>
                ${reaction.observations.map(obs => `
                    <li>${obs[LabState.currentLanguage]}</li>
                `).join('')}
            </ul>
        </div>
        <div class="lab-info-section">
            <h3 data-i18n="lab.conclusion">${t('lab.conclusion')}</h3>
            <p>${reaction.conclusion[LabState.currentLanguage]}</p>
        </div>
        <div class="lab-info-section">
            <h3 data-i18n="lab.equation">${t('lab.equation')}</h3>
            <p style="font-family: var(--font-mono, monospace); background: var(--color-surface-hover); padding: var(--space-3); border-radius: var(--radius-lg);">${reaction.equation[LabState.currentLanguage]}</p>
        </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.querySelector('.modal__close').focus(), 100);
    translatePage();
}

function showHelpModal() {
    const modal = document.getElementById('helpModal');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => modal.querySelector('.modal__close').focus(), 100);
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.hidden = true;
    });
    document.body.style.overflow = '';
}

// ============================================================================
// LANGUAGE & THEME
// ============================================================================

function toggleLanguage() {
    LabState.currentLanguage = LabState.currentLanguage === 'en' ? 'hi' : 'en';
    document.documentElement.lang = LabState.currentLanguage;
    document.documentElement.dir = LabState.currentLanguage === 'hi' ? 'rtl' : 'ltr';

    const langToggle = document.getElementById('langToggle');
    const langCurrent = langToggle.querySelector('.lang-current');
    langCurrent.textContent = LabState.currentLanguage === 'en' ? 'EN' : 'हि';
    langToggle.setAttribute('aria-pressed', LabState.currentLanguage === 'hi');

    translatePage();
}

function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = t(key);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = translation;
        } else {
            el.textContent = translation;
        }
    });

    // Re-render dynamic content
    if (LabState.currentScreen === 'selection') {
        renderPracticalGrid();
    } else if (LabState.currentScreen === 'simulation') {
        renderInstruction();
        renderChemicalShelf();
        updateStepIndicator();
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    LabState.darkMode = savedTheme === 'dark' || (!savedTheme && prefersDark);
    applyTheme();
}

function applyTheme() {
    document.documentElement.setAttribute('data-theme', LabState.darkMode ? 'dark' : 'light');
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.setAttribute('aria-pressed', LabState.darkMode);
}

function toggleTheme() {
    LabState.darkMode = !LabState.darkMode;
    localStorage.setItem('theme', LabState.darkMode ? 'dark' : 'light');
    applyTheme();
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

function setupEventListeners() {
    // Header controls
    document.getElementById('backBtn').addEventListener('click', goBackToSelection);
    document.getElementById('langToggle').addEventListener('click', toggleLanguage);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('infoBtn').addEventListener('click', showInfoModal);
    document.getElementById('helpBtn').addEventListener('click', showHelpModal);
    document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
    document.getElementById('resumeBtn').addEventListener('click', resumeTimer);
    document.getElementById('resetBtn').addEventListener('click', resetExperiment);

    // Navigation
    document.getElementById('prevStepBtn').addEventListener('click', prevStep);
    document.getElementById('nextStepBtn').addEventListener('click', nextStep);

    // Completion modal
    document.getElementById('restartBtn').addEventListener('click', () => {
        closeCompletionModal();
        resetExperiment();
    });
    document.getElementById('backToSelectionBtn').addEventListener('click', () => {
        closeCompletionModal();
        goBackToSelection();
    });

    // Modal close buttons
    document.querySelectorAll('[data-close-completion]').forEach(el => {
        el.addEventListener('click', closeCompletionModal);
    });
    document.querySelectorAll('[data-close-info]').forEach(el => {
        el.addEventListener('click', () => {
            document.getElementById('infoModal').hidden = true;
            document.body.style.overflow = '';
        });
    });
    document.querySelectorAll('[data-close-help]').forEach(el => {
        el.addEventListener('click', () => {
            document.getElementById('helpModal').hidden = true;
            document.body.style.overflow = '';
        });
    });

    // Modal overlay clicks
    document.querySelectorAll('.modal__overlay').forEach(overlay => {
        overlay.addEventListener('click', closeAllModals);
    });

    // Search and filters
    document.getElementById('practicalSearch').addEventListener('input', debounce(renderPracticalGrid, 300));
    document.getElementById('classFilter').addEventListener('change', renderPracticalGrid);
    document.getElementById('typeFilter').addEventListener('change', renderPracticalGrid);

    // Instruction panel toggle
    document.getElementById('instructionToggle').addEventListener('click', () => {
        LabState.instructionPanelCollapsed = !LabState.instructionPanelCollapsed;
        document.getElementById('instructionPanel').classList.toggle('collapsed', LabState.instructionPanelCollapsed);
        const icon = document.querySelector('#instructionToggle svg');
        icon.style.transform = LabState.instructionPanelCollapsed ? 'rotate(180deg)' : '';
    });

    // Shelf toggle
    document.getElementById('shelfToggle').addEventListener('click', () => {
        LabState.shelfCollapsed = !LabState.shelfCollapsed;
        document.getElementById('chemicalShelf').classList.toggle('collapsed', LabState.shelfCollapsed);
    });

    // Mobile menu
    document.getElementById('menuToggle').addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        const isOpen = navLinks.classList.toggle('nav__links--open');
        document.getElementById('menuToggle').setAttribute('aria-expanded', isOpen);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu
                document.getElementById('navLinks').classList.remove('nav__links--open');
                document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (LabState.currentScreen !== 'simulation') return;

        // Escape closes modals
        if (e.key === 'Escape') {
            closeAllModals();
        }

        // Space/Enter for next step
        if ((e.key === ' ' || e.key === 'Enter') && !e.target.matches('input, textarea, button, select')) {
            e.preventDefault();
            nextStep();
        }

        // Left/Right arrows for prev/next
        if (e.key === 'ArrowLeft') {
            prevStep();
        }
        if (e.key === 'ArrowRight') {
            nextStep();
        }

        // R for reset
        if (e.key === 'r' || e.key === 'R') {
            if (!e.target.matches('input, textarea')) {
                e.preventDefault();
                resetExperiment();
            }
        }

        // P for pause/resume
        if (e.key === 'p' || e.key === 'P') {
            if (!e.target.matches('input, textarea')) {
                e.preventDefault();
                if (LabState.timerPaused) resumeTimer();
                else pauseTimer();
            }
        }
    });

    // Window resize
    window.addEventListener('resize', debounce(() => {
        // Handle responsive adjustments
    }, 250));
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function init() {
    // Initialize theme
    initTheme();

    // Initialize language from localStorage or default
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
        LabState.currentLanguage = savedLang;
    }
    document.documentElement.lang = LabState.currentLanguage;
    document.documentElement.dir = LabState.currentLanguage === 'hi' ? 'rtl' : 'ltr';

    // Setup event listeners
    setupEventListeners();

    // Render practical grid
    renderPracticalGrid();

    // Initial translation
    translatePage();

    // Update lang toggle button
    const langCurrent = document.querySelector('.lang-current');
    langCurrent.textContent = LabState.currentLanguage === 'en' ? 'EN' : 'हि';

    console.log('Virtual Chemistry Lab initialized');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for debugging
window.LabState = LabState;
window.LabI18n = LabI18n;