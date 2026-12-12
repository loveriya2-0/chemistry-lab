/**
 * WhatIf Sandbox - Initialization Script
 * Regular script (not module) using dynamic imports
 * Loads modules and starts the sandbox
 */

console.log('whatif-init.js running');

const marker = document.getElementById('load-test-marker');
if (marker) {
    marker.textContent = '✓ Init script running';
    marker.style.background = '#F59E0B';
}

async function initApp() {
    try {
        if (marker) { marker.textContent = '⏳ Loading modules...'; marker.style.background = '#F59E0B'; }
        
        const reactionsModule = await import('./data/lab-reactions.js');
        const { LAB_REACTIONS, CHEMICAL_PROPERTIES, getChemicalProperties, getAllChemicals } = reactionsModule;
        
        if (marker) { marker.textContent = '⏳ Loading reaction rules...'; }
        
        const rulesModule = await import('./data/reaction-rules.js');
        const { getReactionBetween, CHEMICAL_REACTION_PROPS, REACTION_RULES } = rulesModule;
        
        if (marker) { marker.textContent = '✓ Modules loaded, initializing...'; marker.style.background = '#117A72'; }
        
        // Make modules globally available for whatif-sandbox.js
        window.LAB_REACTIONS = LAB_REACTIONS;
        window.CHEMICAL_PROPERTIES = CHEMICAL_PROPERTIES;
        window.getChemicalProperties = getChemicalProperties;
        window.getAllChemicals = getAllChemicals;
        window.getReactionBetween = getReactionBetween;
        window.CHEMICAL_REACTION_PROPS = CHEMICAL_REACTION_PROPS;
        window.REACTION_RULES = REACTION_RULES;
        
        // Load the main sandbox module
        await import('./whatif-sandbox.js');
        
        if (marker) { marker.textContent = '✓ App initialized!'; marker.style.background = '#17835D'; }
    } catch (e) {
        console.error('Init failed:', e);
        if (marker) {
            marker.textContent = '✗ Error: ' + e.message;
            marker.style.background = '#B42338';
        }
        const list = document.getElementById('chemicalList');
        if (list) {
            list.innerHTML = `
                <div class="whatif__empty-state" style="padding: var(--space-8); text-align: center; color: var(--color-error);">
                    <div style="font-size: 48px; margin-bottom: var(--space-3);">⚠️</div>
                    <p>Failed to load</p>
                    <p style="font-size: var(--text-sm); margin-top: var(--space-1); font-family: monospace;">${e.message}</p>
                </div>
            `;
        }
    }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}