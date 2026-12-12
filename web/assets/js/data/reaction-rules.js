/**
 * Virtual Chemistry Lab - Reaction Detection Rules
 * Determines what reaction occurs when chemicals are mixed
 */

import { LAB_REACTIONS } from './lab-reactions.js';

// Chemical property lookup for reaction prediction
export const CHEMICAL_REACTION_PROPS = {
    // Acids
    'hydrochloric-acid': { type: 'acid', strength: 'strong', formula: 'HCl', provides: ['H+', 'Cl-'] },
    'sulfuric-acid': { type: 'acid', strength: 'strong', formula: 'H2SO4', provides: ['H+', 'SO4^2-'] },
    'nitric-acid': { type: 'acid', strength: 'strong', formula: 'HNO3', provides: ['H+', 'NO3-'] },
    'acetic-acid': { type: 'acid', strength: 'weak', formula: 'CH3COOH', provides: ['H+', 'CH3COO-'] },
    'oxalic-acid': { type: 'acid', strength: 'weak', formula: 'H2C2O4', provides: ['H+', 'C2O4^2-'] },
    'carbonic-acid': { type: 'acid', strength: 'weak', formula: 'H2CO3', provides: ['H+', 'CO3^2-'] },

    // Bases
    'sodium-hydroxide': { type: 'base', strength: 'strong', formula: 'NaOH', provides: ['Na+', 'OH-'] },
    'potassium-hydroxide': { type: 'base', strength: 'strong', formula: 'KOH', provides: ['K+', 'OH-'] },
    'calcium-hydroxide': { type: 'base', strength: 'strong', formula: 'Ca(OH)2', provides: ['Ca^2+', 'OH-'] },
    'ammonium-hydroxide': { type: 'base', strength: 'weak', formula: 'NH4OH', provides: ['NH4+', 'OH-'] },
    'sodium-carbonate': { type: 'base', strength: 'weak', formula: 'Na2CO3', provides: ['Na+', 'CO3^2-'] },
    'sodium-bicarbonate': { type: 'base', strength: 'weak', formula: 'NaHCO3', provides: ['Na+', 'HCO3-'] },

    // Metals
    'zinc-granules': { type: 'metal', reactivity: 'high', formula: 'Zn', forms: 'Zn^2+' },
    'iron-filings': { type: 'metal', reactivity: 'medium', formula: 'Fe', forms: 'Fe^2+' },
    'iron-nail': { type: 'metal', reactivity: 'medium', formula: 'Fe', forms: 'Fe^2+' },
    'magnesium-ribbon': { type: 'metal', reactivity: 'high', formula: 'Mg', forms: 'Mg^2+' },
    'copper-turnings': { type: 'metal', reactivity: 'low', formula: 'Cu', forms: 'Cu^2+' },
    'aluminium-foil': { type: 'metal', reactivity: 'high', formula: 'Al', forms: 'Al^3+' },

    // Metal salts
    'copper-sulfate': { type: 'salt', cation: 'Cu^2+', anion: 'SO4^2-', formula: 'CuSO4', color: '#1E40AF' },
    'copper-sulfate-hydrated': { type: 'salt', cation: 'Cu^2+', anion: 'SO4^2-', formula: 'CuSO4·5H2O', color: '#1E40AF', hydrated: true },
    'iron-sulfate': { type: 'salt', cation: 'Fe^2+', anion: 'SO4^2-', formula: 'FeSO4', color: '#166534' },
    'zinc-sulfate': { type: 'salt', cation: 'Zn^2+', anion: 'SO4^2-', formula: 'ZnSO4', color: '#FFFFFF' },
    'lead-nitrate': { type: 'salt', cation: 'Pb^2+', anion: 'NO3-', formula: 'Pb(NO3)2', color: '#FFFFFF' },
    'silver-nitrate': { type: 'salt', cation: 'Ag+', anion: 'NO3-', formula: 'AgNO3', color: '#FFFFFF' },
    'barium-chloride': { type: 'salt', cation: 'Ba^2+', anion: 'Cl-', formula: 'BaCl2', color: '#FFFFFF' },
    'sodium-sulfate': { type: 'salt', cation: 'Na+', anion: 'SO4^2-', formula: 'Na2SO4', color: '#FFFFFF' },
    'potassium-iodide': { type: 'salt', cation: 'K+', anion: 'I-', formula: 'KI', color: '#FFFFFF' },
    'ferric-chloride': { type: 'salt', cation: 'Fe^3+', anion: 'Cl-', formula: 'FeCl3', color: '#FFF3CD' },
    'potassium-thiocyanate': { type: 'salt', cation: 'K+', anion: 'SCN-', formula: 'KSCN', color: '#FFFFFF' },
    'ammonium-chloride': { type: 'salt', cation: 'NH4+', anion: 'Cl-', formula: 'NH4Cl', color: '#FFFFFF', decomposes: true },
    'calcium-carbonate': { type: 'salt', cation: 'Ca^2+', anion: 'CO3^2-', formula: 'CaCO3', color: '#FFFFFF', carbonate: true },
    'sodium-sulfide': { type: 'salt', cation: 'Na+', anion: 'S^2-', formula: 'Na2S', color: '#FFFFFF' },
    'ammonium-sulfide': { type: 'salt', cation: 'NH4+', anion: 'S^2-', formula: '(NH4)2S', color: '#FFFFFF' },

    // Carbonates
    'calcium-carbonate': { type: 'carbonate', cation: 'Ca^2+', formula: 'CaCO3', color: '#FFFFFF' },
    'sodium-carbonate': { type: 'carbonate', cation: 'Na+', formula: 'Na2CO3', color: '#FFFFFF' },
    'zinc-carbonate': { type: 'carbonate', cation: 'Zn^2+', formula: 'ZnCO3', color: '#FFFFFF' },

    // Indicators
    'phenolphthalein': { type: 'indicator', formula: 'C20H14O4', colorless: true, pinkInBase: true },
    'methyl-orange': { type: 'indicator', formula: 'C14H14N3NaO3S', yellowInBase: true, redInAcid: true },
    'iodine': { type: 'indicator', formula: 'I2', color: '#1E3A8A', starchTest: true },
    'benedicts-reagent': { type: 'indicator', formula: 'Cu(C4H4O6)2', color: '#1E3A8A', reducingSugarTest: true },
    'fehlings-a': { type: 'indicator', formula: 'CuSO4', color: '#1E3A8A' },
    'fehlings-b': { type: 'indicator', formula: 'NaOH + Rochelle salt', color: '#FFFFFF' },
    'tollens-reagent': { type: 'indicator', formula: '[Ag(NH3)2]OH', color: '#FFFFFF', aldehydeTest: true },
    'starch': { type: 'indicator', formula: '(C6H10O5)n', color: '#FFFFFF', iodineTest: true },
    'glucose': { type: 'organic', formula: 'C6H12O6', reducingSugar: true, color: '#FFFFFF' },

    // Organic
    'ethanol': { type: 'organic', formula: 'C2H5OH', alcohol: true, color: '#FFFFFF' },
    'vegetable-oil': { type: 'organic', formula: 'Triglycerides', ester: true, color: '#FACC15' },
    'ethanoic-acid': { type: 'organic', formula: 'CH3COOH', carboxylicAcid: true, color: '#FFFFFF' },
    'conc-sulfuric-acid': { type: 'acid', strength: 'concentrated', formula: 'H2SO4', dehydrating: true, color: '#FFFFFF' },

    // Gases
    'hydrogen': { type: 'gas', formula: 'H2', flammable: true, colorless: true },
    'oxygen': { type: 'gas', formula: 'O2', supportsCombustion: true, colorless: true },
    'carbon-dioxide': { type: 'gas', formula: 'CO2', colorless: true, limeWaterTest: 'milky' },
    'ammonia': { type: 'gas', formula: 'NH3', pungent: true, basic: true, colorless: true },
    'hydrogen-chloride': { type: 'gas', formula: 'HCl', acidic: true, colorless: true },
    'sulfur-dioxide': { type: 'gas', formula: 'SO2', pungent: true, acidic: true, colorless: true },
    'ammonia-hydrogen-chloride': { type: 'gas', formula: 'NH3 + HCl', colorless: true },

    // Additional salts
    'potassium-permanganate': { type: 'salt', cation: 'K+', anion: 'MnO4-', formula: 'KMnO4', color: '#8B5CF6', oxidizing: true },
    'hydrogen-peroxide': { type: 'liquid', formula: 'H2O2', oxidizing: true, reducing: true, color: '#FFFFFF' },
    'copper-turnings': { type: 'metal', reactivity: 'low', formula: 'Cu', forms: 'Cu^2+', color: '#B87333' },
    'aluminium-foil': { type: 'metal', reactivity: 'high', formula: 'Al', forms: 'Al^3+', color: '#E5E7EB' },
    'iron-sulfate': { type: 'salt', cation: 'Fe^2+', anion: 'SO4^2-', formula: 'FeSO4', color: '#166534' },
    'zinc-sulfate': { type: 'salt', cation: 'Zn^2+', anion: 'SO4^2-', formula: 'ZnSO4', color: '#FFFFFF' },
    'silver-nitrate': { type: 'salt', cation: 'Ag+', anion: 'NO3-', formula: 'AgNO3', color: '#FFFFFF' },
    'sodium-sulfide': { type: 'salt', cation: 'Na+', anion: 'S^2-', formula: 'Na2S', color: '#FFFFFF' },
    'ammonium-sulfide': { type: 'salt', cation: 'NH4+', anion: 'S^2-', formula: '(NH4)2S', color: '#FFFFFF' },
    'zinc-carbonate': { type: 'carbonate', cation: 'Zn^2+', formula: 'ZnCO3', color: '#FFFFFF' },
    'calcium-hydroxide': { type: 'base', strength: 'strong', formula: 'Ca(OH)2', provides: ['Ca^2+', 'OH-'] },
    'potassium-hydroxide': { type: 'base', strength: 'strong', formula: 'KOH', provides: ['K+', 'OH-'] },
    'ammonium-hydroxide': { type: 'base', strength: 'weak', formula: 'NH4OH', provides: ['NH4+', 'OH-'] },
    'sodium-bicarbonate': { type: 'base', strength: 'weak', formula: 'NaHCO3', provides: ['Na+', 'HCO3-'] },
    'acetic-acid': { type: 'acid', strength: 'weak', formula: 'CH3COOH', provides: ['H+', 'CH3COO-'] },
    'nitric-acid': { type: 'acid', strength: 'strong', formula: 'HNO3', provides: ['H+', 'NO3-'] },
    'sulfuric-acid': { type: 'acid', strength: 'strong', formula: 'H2SO4', provides: ['H+', 'SO4^2-'] },
    'carbonic-acid': { type: 'acid', strength: 'weak', formula: 'H2CO3', provides: ['H+', 'CO3^2-'] },
    'oxalic-acid': { type: 'acid', strength: 'weak', formula: 'H2C2O4', provides: ['H+', 'C2O4^2-'] },
    'formaldehyde': { type: 'organic', formula: 'HCHO', aldehyde: true, color: '#FFFFFF' },
    'tert-butyl-alcohol': { type: 'organic', formula: 'C4H10O', alcohol: true, tertiary: true, color: '#FFFFFF' },
    'lucas-reagent': { type: 'reagent', formula: 'ZnCl2/HCl', color: '#FFFFFF' },
    'tollens-reagent': { type: 'reagent', formula: '[Ag(NH3)2]OH', color: '#FFFFFF', aldehydeTest: true },
    'benedicts-reagent': { type: 'reagent', formula: 'CuSO4/Na2CO3', color: '#1E3A8A', reducingSugarTest: true },
    'fehlings-a': { type: 'reagent', formula: 'CuSO4', color: '#1E3A8A' },
    'fehlings-b': { type: 'reagent', formula: 'NaOH/Rochelle Salt', color: '#FFFFFF' },
    'iodine': { type: 'indicator', formula: 'I2/KI', color: '#8B5CF6', starchTest: true },
    'starch': { type: 'indicator', formula: '(C6H10O5)n', color: '#FFFFFF', iodineTest: true },
    'glucose': { type: 'organic', formula: 'C6H12O6', reducingSugar: true, color: '#FFFFFF' },
    'phenolphthalein': { type: 'indicator', formula: 'C20H14O4', colorless: true, pinkInBase: true },
    'methyl-orange': { type: 'indicator', formula: 'C14H14N3NaO3S', yellowInBase: true, redInAcid: true },
    'conc-sulfuric-acid': { type: 'acid', strength: 'concentrated', formula: 'H2SO4', dehydrating: true, color: '#FFFFFF' },
    'acetic-acid-glacial': { type: 'organic', formula: 'CH3COOH', carboxylicAcid: true, color: '#FFFFFF' },

    // Other
    'water': { type: 'solvent', formula: 'H2O', neutral: true, color: '#FFFFFF' },
    'sodium-chloride': { type: 'salt', cation: 'Na+', anion: 'Cl-', formula: 'NaCl', color: '#FFFFFF' },
    'sulfur': { type: 'solid', formula: 'S', color: '#FACC15', nonmetal: true },
    'heat': { type: 'energy', formula: 'Δ' }
};

// Reaction rules database
export const REACTION_RULES = [
    // Acid + Metal → Salt + H2
    {
        id: 'acid-metal',
        name: { en: 'Acid + Metal Reaction', hi: 'अम्ल + धातु अभिक्रिया' },
        type: 'acid-metal',
        reactants: ['acid', 'metal'],
        products: { en: 'Metal salt + Hydrogen gas', hi: 'धातु लवण + हाइड्रोजन गैस' },
        equation: { en: '2HCl + Zn → ZnCl₂ + H₂↑', hi: '2HCl + Zn → ZnCl₂ + H₂↑' },
        observation: { en: 'Effervescence, colorless gas evolves with pop sound', hi: 'बुलबुले उठते हैं, रंगहीन गैस पॉप ध्वनि के साथ निकलती है' },
        effects: { bubbles: true, gas: { name: 'hydrogen', colorless: true, flammable: true, sound: 'pop' } },
        needsHeat: false
    },

    // Acid + Carbonate → Salt + CO2 + H2O
    {
        id: 'acid-carbonate',
        name: { en: 'Acid + Carbonate Reaction', hi: 'अम्ल + कार्बोनेट अभिक्रिया' },
        type: 'acid-carbonate',
        reactants: ['acid', 'carbonate'],
        products: { en: 'Salt + Carbon dioxide + Water', hi: 'लवण + कार्बन डाइऑक्साइड + पानी' },
        equation: { en: '2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂↑', hi: '2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂↑' },
        observation: { en: 'Brisk effervescence, gas turns lime water milky', hi: 'तेज बुलबुले, गैस चूने के पानी को दूधिया बनाती है' },
        effects: { bubbles: true, gas: { name: 'carbon-dioxide', colorless: true, limeWaterTest: 'milky' } },
        needsHeat: false
    },

    // Acid + Base → Salt + Water
    {
        id: 'acid-base',
        name: { en: 'Neutralization Reaction', hi: 'उदासीनीकरण अभिक्रिया' },
        type: 'acid-base',
        reactants: ['acid', 'base'],
        products: { en: 'Salt + Water', hi: 'लवण + पानी' },
        equation: { en: 'HCl + NaOH → NaCl + H₂O', hi: 'HCl + NaOH → NaCl + H₂O' },
        observation: { en: 'Temperature rises, solution becomes neutral', hi: 'तापमान बढ़ता है, विलयन उदासीन हो जाता है' },
        effects: { heating: true, tempIncrease: 10, color: '#FFFFFF' },
        needsHeat: false
    },

    // Displacement: Metal + Salt solution
    {
        id: 'displacement-cu',
        name: { en: 'Copper Displacement', hi: 'कॉपर विस्थापन' },
        type: 'displacement',
        reactants: ['metal', 'copper-salt'],
        specificPairs: [
            { metal: 'zinc-granules', salt: 'copper-sulfate' },
            { metal: 'zinc-granules', salt: 'copper-sulfate-hydrated' },
            { metal: 'iron-filings', salt: 'copper-sulfate' },
            { metal: 'iron-nail', salt: 'copper-sulfate' },
            { metal: 'magnesium-ribbon', salt: 'copper-sulfate' },
            { metal: 'aluminium-foil', salt: 'copper-sulfate' }
        ],
        products: { en: 'Metal sulfate + Copper metal', hi: 'धातु सल्फेट + कॉपर धातु' },
        equation: { en: 'Zn + CuSO₄ → ZnSO₄ + Cu↓', hi: 'Zn + CuSO₄ → ZnSO₄ + Cu↓' },
        observation: { en: 'Blue color fades, reddish-brown copper deposits', hi: 'नीला रंग फीका पड़ता है, लालिमायुक्त भूरा कॉपर जमा होता है' },
        effects: { color: '#166534', solids: [{ name: 'copper-deposit', color: '#B45309', onObject: 'metal' }] },
        needsHeat: false
    },

    {
        id: 'displacement-ag',
        name: { en: 'Silver Displacement', hi: 'सिल्वर विस्थापन' },
        type: 'displacement',
        reactants: ['metal', 'silver-salt'],
        specificPairs: [
            { metal: 'copper-turnings', salt: 'silver-nitrate' },
            { metal: 'zinc-granules', salt: 'silver-nitrate' }
        ],
        products: { en: 'Metal nitrate + Silver metal', hi: 'धातु नाइट्रेट + चांदी धातु' },
        equation: { en: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓', hi: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓' },
        observation: { en: 'Silver crystals form on metal surface', hi: 'धातु की सतह पर चांदी के क्रिस्टल बनते हैं' },
        effects: { solids: [{ name: 'silver-crystals', color: '#E5E7EB', onObject: 'metal' }] },
        needsHeat: false
    },

    // Double Displacement: Precipitation
    {
        id: 'dd-baso4',
        name: { en: 'Barium Sulfate Precipitation', hi: 'बेरियम सल्फेट अवक्षेपण' },
        type: 'double-displacement',
        reactants: ['barium-salt', 'sulfate-salt'],
        specificPairs: [
            { salt1: 'barium-chloride', salt2: 'sodium-sulfate' },
            { salt1: 'barium-chloride', salt2: 'copper-sulfate' }
        ],
        products: { en: 'Barium sulfate (white precipitate) + Sodium chloride', hi: 'बेरियम सल्फेट (सफेद अवक्षेप) + सोडियम क्लोराइड' },
        equation: { en: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl', hi: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl' },
        observation: { en: 'White precipitate forms instantly', hi: 'सफेद अवक्षेप तुरंत बनता है' },
        effects: { precipitate: { name: 'barium-sulfate', color: '#FFFFFF', amount: 'high' } },
        needsHeat: false
    },

    {
        id: 'dd-pbi2',
        name: { en: 'Lead Iodide Precipitation', hi: 'लेड आयोडाइड अवक्षेपण' },
        type: 'double-displacement',
        reactants: ['lead-salt', 'iodide-salt'],
        specificPairs: [
            { salt1: 'lead-nitrate', salt2: 'potassium-iodide' }
        ],
        products: { en: 'Lead iodide (yellow precipitate) + Potassium nitrate', hi: 'लेड आयोडाइड (पीला अवक्षेप) + पोटेशियम नाइट्रेट' },
        equation: { en: 'Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃', hi: 'Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃' },
        observation: { en: 'Bright yellow precipitate forms', hi: 'चमकीला पीला अवक्षेप बनता है' },
        effects: { precipitate: { name: 'lead-iodide', color: '#FACC15', amount: 'high' } },
        needsHeat: false
    },

    {
        id: 'dd-agns',
        name: { en: 'Silver Nitrate + Sodium Sulfide', hi: 'सिल्वर नाइट्रेट + सोडियम सल्फाइड' },
        type: 'double-displacement',
        reactants: ['silver-salt', 'sulfide-salt'],
        specificPairs: [
            { salt1: 'silver-nitrate', salt2: 'sodium-sulfide' }
        ],
        products: { en: 'Silver sulfide (black precipitate)', hi: 'सिल्वर सल्फाइड (काला अवक्षेप)' },
        equation: { en: '2AgNO₃ + Na₂S → Ag₂S↓ + 2NaNO₃', hi: '2AgNO₃ + Na₂S → Ag₂S↓ + 2NaNO₃' },
        observation: { en: 'Black precipitate forms', hi: 'काला अवक्षेप बनता है' },
        effects: { precipitate: { name: 'silver-sulfide', color: '#1F2937', amount: 'high' } },
        needsHeat: false
    },

    // Combination reactions
    {
        id: 'combination-fes',
        name: { en: 'Iron Sulfide Formation', hi: 'आयरन सल्फाइड निर्माण' },
        type: 'combination',
        reactants: ['iron', 'sulfur'],
        specificPairs: [
            { chemical1: 'iron-filings', chemical2: 'sulfur' }
        ],
        products: { en: 'Iron(II) sulfide', hi: 'आयरन(II) सल्फाइड' },
        equation: { en: 'Fe + S → FeS', hi: 'Fe + S → FeS' },
        observation: { en: 'Mixture glows red hot, black FeS forms', hi: 'मिश्रण लाल गर्म चमकता है, काला FeS बनता है' },
        effects: { heating: true, glow: true, solids: [{ name: 'iron-sulfide', color: '#1F2937' }] },
        needsHeat: true
    },

    {
        id: 'combination-mgo',
        name: { en: 'Magnesium Oxide Formation', hi: 'मैग्नीशियम ऑक्साइड निर्माण' },
        type: 'combination',
        reactants: ['magnesium', 'oxygen'],
        specificPairs: [
            { chemical1: 'magnesium-ribbon', chemical2: 'oxygen' },
            { chemical1: 'magnesium-ribbon', chemical2: 'heat' }
        ],
        products: { en: 'Magnesium oxide', hi: 'मैग्नीशियम ऑक्साइड' },
        equation: { en: '2Mg + O₂ → 2MgO', hi: '2Mg + O₂ → 2MgO' },
        observation: { en: 'Dazzling white flame, white ash forms', hi: 'चकाचौंध सफेद ज्वाला, सफेद राख बनती है' },
        effects: { heating: true, brightLight: true, solids: [{ name: 'magnesium-oxide', color: '#FFFFFF' }] },
        needsHeat: true
    },

    // Decomposition
    {
        id: 'decomp-nh4cl',
        name: { en: 'Ammonium Chloride Sublimation', hi: 'अमोनियम क्लोराइड उर्ध्वपातन' },
        type: 'decomposition',
        reactants: ['ammonium-chloride', 'heat'],
        specificPairs: [
            { chemical1: 'ammonium-chloride', chemical2: 'heat' }
        ],
        products: { en: 'Ammonia + Hydrogen chloride', hi: 'अमोनिया + हाइड्रोजन क्लोराइड' },
        equation: { en: 'NH₄Cl(s) ⇌ NH₃(g) + HCl(g)', hi: 'NH₄Cl(s) ⇌ NH₃(g) + HCl(g)' },
        observation: { en: 'White fumes form, sublimation occurs', hi: 'सफेद धुएं बनते हैं, उर्ध्वपातन होता है' },
        effects: { heating: true, fumes: { color: '#FFFFFF', name: 'ammonium-chloride' }, gas: { name: 'ammonia-hydrogen-chloride', colorless: true } },
        needsHeat: true
    },

    {
        id: 'decomp-cuso4',
        name: { en: 'Copper Sulfate Dehydration', hi: 'कॉपर सल्फेट निर्जलीकरण' },
        type: 'decomposition',
        reactants: ['copper-sulfate-hydrated', 'heat'],
        specificPairs: [
            { chemical1: 'copper-sulfate-hydrated', chemical2: 'heat' }
        ],
        products: { en: 'Anhydrous copper sulfate + Water', hi: 'निर्जल कॉपर सल्फेट + पानी' },
        equation: { en: 'CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)', hi: 'CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)' },
        observation: { en: 'Blue crystals turn white, water condenses on walls', hi: 'नीले क्रिस्टल सफेद हो जाते हैं, दीवारों पर पानी संघनित होता है' },
        effects: { heating: true, color: '#F5F5F4', condensation: true, solids: [{ name: 'copper-sulfate-anhydrous', color: '#F5F5F4' }] },
        needsHeat: true
    },

    // Equilibrium
    {
        id: 'equilibrium-fescn',
        name: { en: 'Iron(III) Thiocyanate Equilibrium', hi: 'आयरन(III) थायोसाइनेट संतुलन' },
        type: 'equilibrium',
        reactants: ['ferric-salt', 'thiocyanate'],
        specificPairs: [
            { salt1: 'ferric-chloride', salt2: 'potassium-thiocyanate' }
        ],
        products: { en: '[Fe(SCN)]²⁺ complex (blood red)', hi: '[Fe(SCN)]²⁺ कॉम्प्लेक्स (खून जैसा लाल)' },
        equation: { en: 'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺', hi: 'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺' },
        observation: { en: 'Blood red color appears, shifts with concentration', hi: 'खून जैसा लाल रंग प्रकट होता है, सांद्रता के साथ बदलता है' },
        effects: { color: '#B42338' },
        needsHeat: false
    },

    // Organic tests
    {
        id: 'organic-iodine-starch',
        name: { en: 'Iodine-Starch Test', hi: 'आयोडीन-स्टार्च परीक्षण' },
        type: 'organic-test',
        reactants: ['iodine', 'starch'],
        specificPairs: [
            { chemical1: 'iodine', chemical2: 'starch' }
        ],
        products: { en: 'Blue-black complex', hi: 'नीला-काला कॉम्प्लेक्स' },
        equation: { en: 'I₂ + Starch → Blue-black complex', hi: 'I₂ + Starch → नीला-काला कॉम्प्लेक्स' },
        observation: { en: 'Intense blue-black color appears', hi: 'गहरा नीला-काला रंग प्रकट होता है' },
        effects: { color: '#1E1B4B' },
        needsHeat: false
    },

    {
        id: 'organic-benedicts',
        name: { en: "Benedict's Test", hi: "बेनेडिक्ट परीक्षण" },
        type: 'organic-test',
        reactants: ['benedicts-reagent', 'reducing-sugar'],
        specificPairs: [
            { chemical1: 'benedicts-reagent', chemical2: 'glucose' },
            { chemical1: 'fehlings-a', chemical2: 'glucose' }
        ],
        products: { en: 'Copper(I) oxide (brick red precipitate)', hi: 'कॉपर(I) ऑक्साइड (ईंट लाल अवक्षेप)' },
        equation: { en: 'R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ + 3H₂O', hi: 'R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ + 3H₂O' },
        observation: { en: 'Blue → green → yellow → brick red', hi: 'नीला → हरा → पीला → ईंट लाल' },
        effects: { heating: true, color: '#B45309', precipitate: { name: 'copper-oxide', color: '#B45309' } },
        needsHeat: true
    },

    {
        id: 'organic-tollens',
        name: { en: "Tollens' Test (Silver Mirror)", hi: "टोलेंस परीक्षण (सिल्वर मिरर)" },
        type: 'organic-test',
        reactants: ['tollens-reagent', 'aldehyde'],
        specificPairs: [
            { chemical1: 'tollens-reagent', chemical2: 'glucose' }
        ],
        products: { en: 'Silver mirror + Carboxylate', hi: 'चांदी का दर्पण + कार्बोक्सिलेट' },
        equation: { en: 'R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O', hi: 'R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O' },
        observation: { en: 'Silver mirror forms on test tube', hi: 'टेस्ट ट्यूब पर चांदी का दर्पण बनता है' },
        effects: { silverMirror: true },
        needsHeat: true
    },

    // Esterification
    {
        id: 'esterification',
        name: { en: 'Esterification', hi: 'एस्टरीकरण' },
        type: 'organic-synthesis',
        reactants: ['carboxylic-acid', 'alcohol'],
        specificPairs: [
            { chemical1: 'ethanoic-acid', chemical2: 'ethanol' }
        ],
        products: { en: 'Ethyl ethanoate + Water', hi: 'एथिल एथेनोएट + पानी' },
        equation: { en: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', hi: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O' },
        observation: { en: 'Fruity smell of ester detected', hi: 'एस्टर की फल जैसी गंध आती है' },
        effects: { smell: 'fruity', color: '#FFFFFF' },
        needsHeat: true,
        catalyst: 'conc-sulfuric-acid'
    },

    // Redox
    {
        id: 'redox-kmno4',
        name: { en: 'KMnO₄ Redox Reaction', hi: 'KMnO₄ रेडॉक्स अभिक्रिया' },
        type: 'redox',
        reactants: ['kmno4', 'reducing-agent'],
        specificPairs: [
            { chemical1: 'potassium-permanganate', chemical2: 'oxalic-acid' },
            { chemical1: 'potassium-permanganate', chemical2: 'hydrogen-peroxide' },
            { chemical1: 'potassium-permanganate', chemical2: 'sulfur-dioxide' }
        ],
        products: { en: 'Mn²⁺ (colorless) + Oxidized products', hi: 'Mn²⁺ (रंगहीन) + ऑक्सीकृत उत्पाद' },
        equation: { en: '2MnO₄⁻ + 5H₂C₂O₄ + 6H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', hi: '2MnO₄⁻ + 5H₂C₂O₄ + 6H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O' },
        observation: { en: 'Purple color disappears', hi: 'बैंगनी रंग गायब हो जाता है' },
        effects: { color: '#FFFFFF' },
        needsHeat: false
    },

    // Gas tests
    {
        id: 'gas-co2-limewater',
        name: { en: 'CO₂ + Lime Water Test', hi: 'CO₂ + चूने के पानी का परीक्षण' },
        type: 'gas-evolution',
        reactants: ['carbon-dioxide', 'calcium-hydroxide'],
        specificPairs: [
            { chemical1: 'carbon-dioxide', chemical2: 'calcium-hydroxide' }
        ],
        products: { en: 'Calcium carbonate (milky)', hi: 'कैल्शियम कार्बोनेट (दूधिया)' },
        equation: { en: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O', hi: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O' },
        observation: { en: 'Lime water turns milky', hi: 'चूने का पानी दूधिया हो जाता है' },
        effects: { precipitate: { name: 'calcium-carbonate', color: '#FFFFFF', amount: 'high' } },
        needsHeat: false
    },

    // Indicator reactions
    {
        id: 'indicator-phenolphthalein-base',
        name: { en: 'Phenolphthalein in Base', hi: 'क्षार में फेनोल्फथेलिन' },
        type: 'color-change',
        reactants: ['phenolphthalein', 'base'],
        specificPairs: [
            { chemical1: 'phenolphthalein', chemical2: 'sodium-hydroxide' },
            { chemical1: 'phenolphthalein', chemical2: 'potassium-hydroxide' },
            { chemical1: 'phenolphthalein', chemical2: 'calcium-hydroxide' }
        ],
        products: { en: 'Pink color', hi: 'गुलाबी रंग' },
        equation: { en: 'Indicator + OH⁻ → Pink form', hi: 'इंडिकेटर + OH⁻ → गुलाबी रूप' },
        observation: { en: 'Colorless solution turns pink', hi: 'रंगहीन विलयन गुलाबी हो जाता है' },
        effects: { color: '#FCE7F3' },
        needsHeat: false
    },

    {
        id: 'indicator-methyl-orange-acid',
        name: { en: 'Methyl Orange in Acid', hi: 'अम्ल में मेथिल ऑरेंज' },
        type: 'color-change',
        reactants: ['methyl-orange', 'acid'],
        specificPairs: [
            { chemical1: 'methyl-orange', chemical2: 'hydrochloric-acid' },
            { chemical1: 'methyl-orange', chemical2: 'sulfuric-acid' }
        ],
        products: { en: 'Red color', hi: 'लाल रंग' },
        equation: { en: 'Indicator + H⁺ → Red form', hi: 'इंडिकेटर + H⁺ → लाल रूप' },
        observation: { en: 'Yellow solution turns orange-red', hi: 'पीला विलयन नारंगी-लाल हो जाता है' },
        effects: { color: '#FED7AA' },
        needsHeat: false
    },

    // Fehling's test
    {
        id: 'fehlings-test',
        name: { en: "Fehling's Test", hi: "फेहलिंग परीक्षण" },
        type: 'organic-test',
        reactants: ['fehlings-a', 'fehlings-b', 'reducing-sugar'],
        specificPairs: [
            { chemical1: 'fehlings-a', chemical2: 'glucose' },
            { chemical1: 'fehlings-b', chemical2: 'glucose' }
        ],
        products: { en: 'Copper(I) oxide (brick red precipitate)', hi: 'कॉपर(I) ऑक्साइड (ईंट लाल अवक्षेप)' },
        equation: { en: 'R-CHO + 2Cu²⁺ + 4OH⁻ → R-COO⁻ + Cu₂O↓ + 2H₂O', hi: 'R-CHO + 2Cu²⁺ + 4OH⁻ → R-COO⁻ + Cu₂O↓ + 2H₂O' },
        observation: { en: 'Deep blue to brick red precipitate', hi: 'गहरा नीला से ईंट लाल अवक्षेप' },
        effects: { heating: true, color: '#B45309', precipitate: { name: 'copper-oxide', color: '#B45309' } },
        needsHeat: true
    },

    // Saponification
    {
        id: 'saponification',
        name: { en: 'Saponification (Soap Making)', hi: 'सैपोनिफिकेशन (साबुन बनाना)' },
        type: 'organic-synthesis',
        reactants: ['ester', 'base'],
        specificPairs: [
            { chemical1: 'vegetable-oil', chemical2: 'sodium-hydroxide' }
        ],
        products: { en: 'Soap + Glycerol', hi: 'साबुन + ग्लिसरॉल' },
        equation: { en: 'Fat + 3NaOH → 3Soap + Glycerol', hi: 'वसा + 3NaOH → 3साबुन + ग्लिसरॉल' },
        observation: { en: 'Mixture becomes homogeneous, pasty soap forms', hi: 'मिश्रण सजातीय हो जाता है, पेस्टी साबुन बनता है' },
        effects: { heating: true, stirring: true, color: '#F5F5F4', viscosity: 'high', precipitate: { name: 'soap', color: '#F5F5F4', amount: 'high' } },
        needsHeat: true
    }
];

// Helper functions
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

function matchesRule(chem1, chem2, rule) {
    const cat1 = getChemicalCategory(chem1);
    const cat2 = getChemicalCategory(chem2);

    // Check specific pairs first
    if (rule.specificPairs) {
        for (const pair of rule.specificPairs) {
            if ((pair.chemical1 === chem1 && pair.chemical2 === chem2) ||
                (pair.chemical1 === chem2 && pair.chemical2 === chem1) ||
                (pair.metal === chem1 && pair.salt === chem2) ||
                (pair.metal === chem2 && pair.salt === chem1) ||
                (pair.salt1 === chem1 && pair.salt2 === chem2) ||
                (pair.salt1 === chem2 && pair.salt2 === chem1)) {
                return true;
            }
        }
    }

    // Check general reactant types
    if (rule.reactants) {
        const [r1, r2] = rule.reactants;
        if ((cat1 === r1 && cat2 === r2) || (cat1 === r2 && cat2 === r1)) {
            // Special handling for metal+salt (need specific metal reactivity)
            if (r1 === 'metal' && r2 === 'copper-salt') {
                const metalProps = CHEMICAL_REACTION_PROPS[chem1] || CHEMICAL_REACTION_PROPS[chem2];
                const saltProps = CHEMICAL_REACTION_PROPS[chem1 === chem2 ? chem1 : (chem1 === r1 ? chem2 : chem1)];
                if (metalProps && metalProps.reactivity && ['high', 'medium'].includes(metalProps.reactivity)) {
                    return true;
                }
            }
            return true;
        }
    }

    return false;
}

export function getReactionBetween(chem1, chem2) {
    // Check if it's heat
    if (chem1 === 'heat' || chem2 === 'heat') {
        const other = chem1 === 'heat' ? chem2 : chem1;
        // Check for heat-triggered reactions
        for (const rule of REACTION_RULES) {
            if (rule.needsHeat && matchesRule(other, 'heat', rule)) {
                return rule;
            }
        }
        return null;
    }

    // Check all rules
    for (const rule of REACTION_RULES) {
        if (matchesRule(chem1, chem2, rule)) {
            return rule;
        }
    }

    // Check if there's a predefined reaction in LAB_REACTIONS
    for (const reaction of LAB_REACTIONS) {
        if (reaction.chemicals.includes(chem1) && reaction.chemicals.includes(chem2)) {
            // Check if this is a 2-chemical reaction
            if (reaction.chemicals.length === 2) {
                return {
                    id: reaction.id,
                    name: reaction.title,
                    type: reaction.type,
                    products: reaction.equation,
                    equation: reaction.equation,
                    observation: reaction.observations[0],
                    effects: reaction.steps[1]?.effects || {},
                    needsHeat: false
                };
            }
        }
    }

    return null;
}

export function getAllPossibleReactions(chemicals) {
    const reactions = [];
    for (let i = 0; i < chemicals.length; i++) {
        for (let j = i + 1; j < chemicals.length; j++) {
            const reaction = getReactionBetween(chemicals[i], chemicals[j]);
            if (reaction) {
                reactions.push({ ...reaction, reactants: [chemicals[i], chemicals[j]] });
            }
        }
    }
    return reactions;
}

export { CHEMICAL_REACTION_PROPS, REACTION_RULES };