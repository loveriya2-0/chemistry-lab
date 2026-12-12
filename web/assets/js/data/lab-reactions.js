/**
 * Virtual Chemistry Lab - Reaction Data
 * Extracted from Flutter app assets/content/library/lab-reactions.json
 * Contains all 19 interactive lab reactions with bilingual support
 */

export const LAB_REACTIONS = [
    {
        "id": "rx-h2-evolution",
        "title": { "en": "Hydrogen Gas Evolution", "hi": "हाइड्रोजन गैस उत्सर्जन" },
        "type": "acid-metal",
        "class": 10,
        "description": { "en": "Zinc reacts with dilute HCl to produce hydrogen gas", "hi": "जिंक तनु HCl के साथ अभिक्रिया करके हाइड्रोजन गैस उत्पन्न करता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 5g zinc granules to the test tube", "hi": "टेस्ट ट्यूब में 5 ग्राम जिंक ग्रेन्यूल्स डालें" },
                "chemical": "zinc-granules",
                "amount": "5g",
                "observation": { "en": "Zinc granules settle at the bottom", "hi": "जिंक ग्रेन्यूल्स तल पर बैठ जाते हैं" },
                "effects": { "solids": [{ "name": "zinc-granules", "amount": "5g", "color": "#9CA3AF", "settles": true }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 10mL dilute HCl to the test tube", "hi": "टेस्ट ट्यूब में 10 मिली तनु HCl डालें" },
                "chemical": "hydrochloric-acid",
                "amount": "10mL",
                "observation": { "en": "Effervescence occurs, colorless gas evolves with popping sound", "hi": "बुलबुले उठते हैं, रंगहीन गैस पॉप ध्वनि के साथ निकलती है" },
                "effects": { "bubbles": true, "gas": { "name": "hydrogen", "colorless": true, "flammable": true, "sound": "pop" } }
            }
        ],
        "chemicals": ["zinc-granules", "hydrochloric-acid"],
        "observations": [
            { "en": "Effervescence due to H₂ gas evolution", "hi": "H₂ गैस निकलने के कारण बुलबुले उठना" },
            { "en": "Gas burns with a pop sound", "hi": "गैस पॉप ध्वनि के साथ जलती है" },
            { "en": "Solution remains colorless", "hi": "विलेयन रंगहीन रहता है" }
        ],
        "conclusion": { "en": "Active metals displace hydrogen from dilute acids", "hi": "सक्रिय धातुएं तनु अम्लों से हाइड्रोजन विस्थापित करती हैं" },
        "equation": { "en": "Zn + 2HCl → ZnCl₂ + H₂↑", "hi": "Zn + 2HCl → ZnCl₂ + H₂↑" }
    },
    {
        "id": "rx-co2-evolution",
        "title": { "en": "Carbon Dioxide Evolution", "hi": "कार्बन डाइऑक्साइड उत्सर्जन" },
        "type": "carbonate-acid",
        "class": 10,
        "description": { "en": "Calcium carbonate reacts with HCl to produce CO₂ gas", "hi": "कैल्शियम कार्बोनेट HCl के साथ अभिक्रिया करके CO₂ गैस उत्पन्न करता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 2g calcium carbonate to the test tube", "hi": "टेस्ट ट्यूब में 2 ग्राम कैल्शियम कार्बोनेट डालें" },
                "chemical": "calcium-carbonate",
                "amount": "2g",
                "observation": { "en": "White powder settles at bottom", "hi": "सफेद पाउडर तल पर बैठ जाता है" },
                "effects": { "solids": [{ "name": "calcium-carbonate", "amount": "2g", "color": "#FFFFFF", "settles": true }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 10mL dilute HCl", "hi": "10 मिली तनु HCl डालें" },
                "chemical": "hydrochloric-acid",
                "amount": "10mL",
                "observation": { "en": "Brisk effervescence, colorless gas turns lime water milky", "hi": "तेज बुलबुले, रंगहीन गैस चूने के पानी को दूधिया बनाती है" },
                "effects": { "bubbles": true, "gas": { "name": "carbon-dioxide", "colorless": true, "limeWaterTest": "milky" } }
            }
        ],
        "chemicals": ["calcium-carbonate", "hydrochloric-acid"],
        "observations": [
            { "en": "Brisk effervescence with colorless gas", "hi": "रंगहीन गैस के साथ तेज बुलबुले" },
            { "en": "Gas turns lime water milky", "hi": "गैस चूने के पानी को दूधिया बनाती है" },
            { "en": "White precipitate of CaCO₃ forms in lime water", "hi": "चूने के पानी में CaCO₃ का सफेद अवक्षेप बनता है" }
        ],
        "conclusion": { "en": "Carbonates react with acids to produce CO₂ gas", "hi": "कार्बोनेट अम्लों के साथ अभिक्रिया करके CO₂ गैस उत्पन्न करते हैं" },
        "equation": { "en": "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑", "hi": "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑" }
    },
    {
        "id": "rx-ferric-thiocyanate",
        "title": { "en": "Iron(III) Thiocyanate Equilibrium", "hi": "आयरन(III) थायोसाइनेट संतुलन" },
        "type": "equilibrium",
        "class": 12,
        "description": { "en": "Study the shift in equilibrium of Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺", "hi": "Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ के संतुलन में परिवर्तन का अध्ययन" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 10mL of 0.1M Ferric Chloride solution to the beaker", "hi": "बीकर में 10 मिली 0.1M फेरिक क्लोराइड विलयन डालें" },
                "chemical": "ferric-chloride",
                "amount": "10mL",
                "observation": { "en": "Pale yellow solution of FeCl₃ forms", "hi": "FeCl₃ का हल्का पीला विलयन बनता है" },
                "effects": { "color": "#FFF3CD", "liquidLevel": 35 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 5mL of 0.1M Potassium Thiocyanate solution", "hi": "5 मिली 0.1M पोटेशियम थायोसाइनेट विलयन डालें" },
                "chemical": "potassium-thiocyanate",
                "amount": "5mL",
                "observation": { "en": "Blood red color appears due to [Fe(SCN)]²⁺ complex formation", "hi": "[Fe(SCN)]²⁺ कॉम्प्लेक्स बनने से खून जैसा लाल रंग प्रकट होता है" },
                "effects": { "color": "#B42338", "liquidLevel": 50 }
            },
            {
                "order": 3,
                "instruction": { "en": "Add 15mL water to dilute the solution", "hi": "विलयन को तनु करने के लिए 15 मिली पानी डालें" },
                "chemical": "water",
                "amount": "15mL",
                "observation": { "en": "Color intensity decreases due to dilution shifting equilibrium backward", "hi": "तनुकरण के कारण संतुलन पीछे खिसकने से रंग की तीव्रता कम होती है" },
                "effects": { "color": "#F59E0B", "liquidLevel": 80 }
            },
            {
                "order": 4,
                "instruction": { "en": "Add 5mL more Potassium Thiocyanate to shift equilibrium forward", "hi": "संतुलन को आगे खिसकाने के लिए 5 मिली और पोटेशियम थायोसाइनेट डालें" },
                "chemical": "potassium-thiocyanate",
                "amount": "5mL",
                "observation": { "en": "Blood red color intensifies as equilibrium shifts forward", "hi": "संतुलन आगे खिसकने से खून जैसा लाल रंग गहरा होता है" },
                "effects": { "color": "#7F1D1D", "liquidLevel": 95 }
            }
        ],
        "chemicals": ["ferric-chloride", "potassium-thiocyanate", "water"],
        "observations": [
            { "en": "Fe³⁺ (pale yellow) + SCN⁻ (colorless) ⇌ [Fe(SCN)]²⁺ (blood red)", "hi": "Fe³⁺ (हल्का पीला) + SCN⁻ (रंगहीन) ⇌ [Fe(SCN)]²⁺ (खून जैसा लाल)" },
            { "en": "Dilution shifts equilibrium left (Le Chatelier's principle)", "hi": "तनुकरण संतुलन को बाएं खिसकाता है (ली चैटेलियर का सिद्धांत)" },
            { "en": "Adding SCN⁻ shifts equilibrium right, intensifying color", "hi": "SCN⁻ डालने से संतुलन दाएं खिसकता है, रंग गहरा होता है" }
        ],
        "conclusion": { "en": "Equilibrium shifts to counteract changes in concentration (Le Chatelier's Principle)", "hi": "सांद्रता में परिवर्तन का प्रतिकार करने के लिए संतुलन खिसकता है (ली चैटेलियर का सिद्धांत)" },
        "equation": { "en": "Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (blood red)", "hi": "Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (खून जैसा लाल)" }
    },
    {
        "id": "rx-naoh-oxalic",
        "title": { "en": "NaOH vs Oxalic Acid Titration", "hi": "NaOH बनाम ऑक्सेलिक अम्ल टाइट्रेशन" },
        "type": "acid-base-titration",
        "class": 12,
        "description": { "en": "Standardize NaOH solution using standard oxalic acid solution", "hi": "मानक ऑक्सेलिक अम्ल विलयन का उपयोग करके NaOH विलयन को मानकीकृत करें" },
        "duration": 600,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Rinse burette with NaOH solution and fill it", "hi": "ब्यूरेट को NaOH विलयन से धोकर भरें" },
                "chemical": "sodium-hydroxide",
                "amount": "50mL",
                "observation": { "en": "Burette filled with NaOH solution, initial reading noted", "hi": "ब्यूरेट NaOH विलयन से भरा, प्रारंभिक पाठ्यांक नोट किया" },
                "effects": { "apparatus": "burette", "liquidLevel": 0 }
            },
            {
                "order": 2,
                "instruction": { "en": "Pipette 20mL oxalic acid into conical flask", "hi": "पिपेट से 20 मिली ऑक्सेलिक अम्ल को कोनिकल फ्लास्क में लें" },
                "chemical": "oxalic-acid",
                "amount": "20mL",
                "observation": { "en": "20mL oxalic acid transferred to conical flask", "hi": "20 मिली ऑक्सेलिक अम्ल कोनिकल फ्लास्क में स्थानांतरित" },
                "effects": { "apparatus": "conical-flask", "color": "#FFFFFF", "liquidLevel": 40 }
            },
            {
                "order": 3,
                "instruction": { "en": "Add 2-3 drops phenolphthalein indicator", "hi": "2-3 बूंदें फेनोल्फथेलिन सूचक डालें" },
                "chemical": "phenolphthalein",
                "amount": "2-3 drops",
                "observation": { "en": "Solution remains colorless (acidic)", "hi": "विलेयन रंगहीन रहता है (अम्लीय)" },
                "effects": { "color": "#FFFFFF" }
            },
            {
                "order": 4,
                "instruction": { "en": "Titrate with NaOH until permanent pink color appears", "hi": "NaOH से टाइट्रेट करें जब तक स्थायी गुलाबी रंग न आ जाए" },
                "chemical": "sodium-hydroxide",
                "amount": "variable",
                "observation": { "en": "Permanent light pink endpoint reached", "hi": "स्थायी हल्का गुलाबी अंत बिंदु प्राप्त हुआ" },
                "effects": { "color": "#FCE7F3", "endpoint": true }
            }
        ],
        "chemicals": ["sodium-hydroxide", "oxalic-acid", "phenolphthalein"],
        "observations": [
            { "en": "Phenolphthalein colorless in acid, pink in base", "hi": "फेनोल्फथेलिन अम्ल में रंगहीन, क्षार में गुलाबी" },
            { "en": "Endpoint: first permanent pale pink color", "hi": "अंत बिंदु: पहला स्थायी हल्का गुलाबी रंग" },
            { "en": "NaOH + H₂C₂O₄ → Na₂C₂O₄ + 2H₂O", "hi": "NaOH + H₂C₂O₄ → Na₂C₂O₄ + 2H₂O" }
        ],
        "conclusion": { "en": "NaOH concentration calculated from titration volume and oxalic acid molarity", "hi": "टाइट्रेशन आयतन और ऑक्सेलिक अम्ल की मोलरता से NaOH की सांद्रता परिकलित" },
        "equation": { "en": "2NaOH + H₂C₂O₄ → Na₂C₂O₄ + 2H₂O", "hi": "2NaOH + H₂C₂O₄ → Na₂C₂O₄ + 2H₂O" }
    },
    {
        "id": "rx-hcl-na2co3",
        "title": { "en": "HCl vs Sodium Carbonate Titration", "hi": "HCl बनाम सोडियम कार्बोनेट टाइट्रेशन" },
        "type": "acid-base-titration",
        "class": 12,
        "description": { "en": "Determine strength of HCl using standard Na₂CO₃ solution", "hi": "मानक Na₂CO₃ विलयन का उपयोग करके HCl की शक्ति निर्धारित करें" },
        "duration": 600,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Rinse burette with HCl solution and fill it", "hi": "ब्यूरेट को HCl विलयन से धोकर भरें" },
                "chemical": "hydrochloric-acid",
                "amount": "50mL",
                "observation": { "en": "Burette filled with HCl solution", "hi": "ब्यूरेट HCl विलयन से भरा" },
                "effects": { "apparatus": "burette", "liquidLevel": 0 }
            },
            {
                "order": 2,
                "instruction": { "en": "Pipette 20mL sodium carbonate into conical flask", "hi": "पिपेट से 20 मिली सोडियम कार्बोनेट कोनिकल फ्लास्क में लें" },
                "chemical": "sodium-carbonate",
                "amount": "20mL",
                "observation": { "en": "20mL Na₂CO₃ solution in conical flask", "hi": "कोनिकल फ्लास्क में 20 मिली Na₂CO₃ विलयन" },
                "effects": { "apparatus": "conical-flask", "color": "#FFFFFF", "liquidLevel": 40 }
            },
            {
                "order": 3,
                "instruction": { "en": "Add 2-3 drops methyl orange indicator", "hi": "2-3 बूंदें मेथिल ऑरेंज सूचक डालें" },
                "chemical": "methyl-orange",
                "amount": "2-3 drops",
                "observation": { "en": "Solution turns yellow (basic pH)", "hi": "विलेयन पीला हो जाता है (क्षारीय pH)" },
                "effects": { "color": "#FEF08A" }
            },
            {
                "order": 4,
                "instruction": { "en": "Titrate with HCl until color changes to orange-red", "hi": "HCl से टाइट्रेट करें जब तक रंग नारंगी-लाल न हो जाए" },
                "chemical": "hydrochloric-acid",
                "amount": "variable",
                "observation": { "en": "Color changes from yellow to orange-red at endpoint", "hi": "रंग पीले से नारंगी-लाल में अंत बिंदु पर बदलता है" },
                "effects": { "color": "#FED7AA", "endpoint": true }
            }
        ],
        "chemicals": ["hydrochloric-acid", "sodium-carbonate", "methyl-orange"],
        "observations": [
            { "en": "Methyl orange: yellow in base, red in acid", "hi": "मेथिल ऑरेंज: क्षार में पीला, अम्ल में लाल" },
            { "en": "Endpoint: yellow to orange-red transition", "hi": "अंत बिंदु: पीले से नारंगी-लाल संक्रमण" },
            { "en": "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑", "hi": "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑" }
        ],
        "conclusion": { "en": "HCl strength determined from titration data and Na₂CO₃ molarity", "hi": "टाइट्रेशन डेटा और Na₂CO₃ की मोलरता से HCl की शक्ति निर्धारित" },
        "equation": { "en": "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑", "hi": "2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑" }
    },
    {
        "id": "rx-cu-displacement",
        "title": { "en": "Copper Displacement Reaction", "hi": "कॉपर विस्थापन अभिक्रिया" },
        "type": "displacement",
        "class": 10,
        "description": { "en": "Iron displaces copper from copper sulfate solution", "hi": "लोहा कॉपर सल्फेट विलयन से कॉपर को विस्थापित करता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 20mL copper sulfate solution to beaker", "hi": "बीकर में 20 मिली कॉपर सल्फेट विलयन डालें" },
                "chemical": "copper-sulfate",
                "amount": "20mL",
                "observation": { "en": "Blue solution of CuSO₄", "hi": "CuSO₄ का नीला विलयन" },
                "effects": { "color": "#1E40AF", "liquidLevel": 40 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add iron nail to the solution", "hi": "विलेयन में लोहे की कील डालें" },
                "chemical": "iron-nail",
                "amount": "1 piece",
                "observation": { "en": "Brown copper deposits on iron nail, solution fades to green", "hi": "लोहे की कील पर भूरा कॉपर जमा, विलयन हरा पड़ जाता है" },
                "effects": { "color": "#166534", "solids": [{ "name": "copper-deposit", "color": "#B45309", "onObject": "iron-nail" }] }
            }
        ],
        "chemicals": ["copper-sulfate", "iron-nail"],
        "observations": [
            { "en": "Blue CuSO₄ solution turns light green (FeSO₄)", "hi": "नीला CuSO₄ विलयन हल्का हरा (FeSO₄) हो जाता है" },
            { "en": "Reddish-brown copper deposits on iron nail", "hi": "लोहे की कील पर लालिमायुक्त भूरा कॉपर जमा होता है" },
            { "en": "Iron is more reactive than copper", "hi": "लोहा कॉपर से अधिक अभिक्रियाशील है" }
        ],
        "conclusion": { "en": "More reactive metal displaces less reactive metal from its salt solution", "hi": "अधिक अभिक्रियाशील धातु कम अभिक्रियाशील धातु को उसके लवण विलयन से विस्थापित करती है" },
        "equation": { "en": "Fe + CuSO₄ → FeSO₄ + Cu↓", "hi": "Fe + CuSO₄ → FeSO₄ + Cu↓" }
    },
    {
        "id": "rx-zinc-displacement",
        "title": { "en": "Zinc Displaces Copper", "hi": "जिंक कॉपर को विस्थापित करता है" },
        "type": "displacement",
        "class": 10,
        "description": { "en": "Zinc granules displace copper from copper sulfate", "hi": "जिंक ग्रेन्यूल्स कॉपर सल्फेट से कॉपर को विस्थापित करते हैं" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 20mL copper sulfate solution", "hi": "20 मिली कॉपर सल्फेट विलयन डालें" },
                "chemical": "copper-sulfate",
                "amount": "20mL",
                "observation": { "en": "Blue CuSO₄ solution", "hi": "नीला CuSO₄ विलयन" },
                "effects": { "color": "#1E40AF", "liquidLevel": 40 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add zinc granules", "hi": "जिंक ग्रेन्यूल्स डालें" },
                "chemical": "zinc-granules",
                "amount": "2g",
                "observation": { "en": "Copper deposits on zinc, solution becomes colorless", "hi": "जिंक पर कॉपर जमा, विलयन रंगहीन हो जाता है" },
                "effects": { "color": "#FFFFFF", "solids": [{ "name": "copper-deposit", "color": "#B45309", "onObject": "zinc-granules" }] }
            }
        ],
        "chemicals": ["copper-sulfate", "zinc-granules"],
        "observations": [
            { "en": "Blue color fades as Cu²⁺ is reduced", "hi": "Cu²⁺ के अपचयित होने से नीला रंग फीका पड़ता है" },
            { "en": "Reddish copper coats zinc granules", "hi": "लालिमायुक्त कॉपर जिंक ग्रेन्यूल्स पर परत बनाता है" }
        ],
        "conclusion": { "en": "Zn is more reactive than Cu, displaces it from solution", "hi": "Zn, Cu से अधिक अभिक्रियाशील है, इसे विलयन से विस्थापित करता है" },
        "equation": { "en": "Zn + CuSO₄ → ZnSO₄ + Cu↓", "hi": "Zn + CuSO₄ → ZnSO₄ + Cu↓" }
    },
    {
        "id": "rx-double-displacement",
        "title": { "en": "Double Displacement - BaCl₂ + Na₂SO₄", "hi": "द्विविस्थापन - BaCl₂ + Na₂SO₄" },
        "type": "double-displacement",
        "class": 10,
        "description": { "en": "Barium chloride reacts with sodium sulfate to form white BaSO₄ precipitate", "hi": "बेरियम क्लोराइड सोडियम सल्फेट से अभिक्रिया करके सफेद BaSO₄ अवक्षेप बनाता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 10mL barium chloride solution", "hi": "10 मिली बेरियम क्लोराइड विलयन डालें" },
                "chemical": "barium-chloride",
                "amount": "10mL",
                "observation": { "en": "Colorless BaCl₂ solution", "hi": "रंगहीन BaCl₂ विलयन" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 30 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 10mL sodium sulfate solution", "hi": "10 मिली सोडियम सल्फेट विलयन डालें" },
                "chemical": "sodium-sulfate",
                "amount": "10mL",
                "observation": { "en": "White precipitate of BaSO₄ forms immediately", "hi": "सफेद BaSO₄ अवक्षेप तुरंत बनता है" },
                "effects": { "precipitate": { "name": "barium-sulfate", "color": "#FFFFFF", "amount": "high" }, "liquidLevel": 60 }
            }
        ],
        "chemicals": ["barium-chloride", "sodium-sulfate"],
        "observations": [
            { "en": "White precipitate of BaSO₄ forms instantly", "hi": "सफेद BaSO₄ अवक्षेप तुरंत बनता है" },
            { "en": "Precipitate is insoluble in water and dilute acids", "hi": "अवक्षेप पानी और तनु अम्लों में अविलेय है" }
        ],
        "conclusion": { "en": "Ion exchange forms insoluble BaSO₄ precipitate", "hi": "आयन विनिमय अविलेय BaSO₄ अवक्षेप बनाता है" },
        "equation": { "en": "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl", "hi": "BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl" }
    },
    {
        "id": "rx-lead-iodide",
        "title": { "en": "Lead Iodide Precipitation", "hi": "लेड आयोडाइड अवक्षेपण" },
        "type": "double-displacement",
        "class": 11,
        "description": { "en": "Lead nitrate reacts with potassium iodide to form yellow PbI₂ precipitate", "hi": "लेड नाइट्रेट पोटेशियम आयोडाइड से अभिक्रिया करके पीला PbI₂ अवक्षेप बनाता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 10mL lead nitrate solution", "hi": "10 मिली लेड नाइट्रेट विलयन डालें" },
                "chemical": "lead-nitrate",
                "amount": "10mL",
                "observation": { "en": "Colorless Pb(NO₃)₂ solution", "hi": "रंगहीन Pb(NO₃)₂ विलयन" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 30 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 10mL potassium iodide solution", "hi": "10 मिली पोटेशियम आयोडाइड विलयन डालें" },
                "chemical": "potassium-iodide",
                "amount": "10mL",
                "observation": { "en": "Bright yellow precipitate of PbI₂ forms", "hi": "चमकीला पीला PbI₂ अवक्षेप बनता है" },
                "effects": { "precipitate": { "name": "lead-iodide", "color": "#FACC15", "amount": "high" }, "liquidLevel": 60 }
            }
        ],
        "chemicals": ["lead-nitrate", "potassium-iodide"],
        "observations": [
            { "en": "Golden yellow precipitate of PbI₂", "hi": "सुनहरा पीला PbI₂ अवक्षेप" },
            { "en": "Precipitate dissolves in hot water, recrystallizes on cooling", "hi": "अवक्षेप गर्म पानी में घुलता है, ठंडा होने पर पुनः क्रिस्टलीकृत होता है" }
        ],
        "conclusion": { "en": "Double displacement forms insoluble yellow PbI₂", "hi": "द्विविस्थापन अविलेय पीला PbI₂ बनाता है" },
        "equation": { "en": "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃", "hi": "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃" }
    },
    {
        "id": "rx-ammonium-chloride",
        "title": { "en": "Ammonium Chloride Decomposition", "hi": "अमोनियम क्लोराइड अपघटन" },
        "type": "decomposition",
        "class": 9,
        "description": { "en": "Heating ammonium chloride produces NH₃ and HCl gases", "hi": "अमोनियम क्लोराइड को गर्म करने पर NH₃ और HCl गैसें उत्पन्न होती हैं" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 2g ammonium chloride to test tube", "hi": "टेस्ट ट्यूब में 2 ग्राम अमोनियम क्लोराइड डालें" },
                "chemical": "ammonium-chloride",
                "amount": "2g",
                "observation": { "en": "White crystalline solid", "hi": "सफेद क्रिस्टलीय ठोस" },
                "effects": { "solids": [{ "name": "ammonium-chloride", "amount": "2g", "color": "#FFFFFF", "settles": true }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Heat the test tube gently", "hi": "टेस्ट ट्यूब को धीरे से गर्म करें" },
                "chemical": "heat",
                "amount": "gentle",
                "observation": { "en": "White fumes of NH₄Cl form at cooler part of tube", "hi": "ट्यूब के ठंडे भाग पर NH₄Cl के सफेद धुएं बनते हैं" },
                "effects": { "heating": true, "fumes": { "color": "#FFFFFF", "name": "ammonium-chloride" }, "gas": { "name": "ammonia-hydrogen-chloride", "colorless": true } }
            }
        ],
        "chemicals": ["ammonium-chloride"],
        "observations": [
            { "en": "Sublimation: solid → gas → solid", "hi": "उर्ध्वपातन: ठोस → गैस → ठोस" },
            { "en": "White fumes condense on cooler parts", "hi": "सफेद धुएं ठंडे भागों पर संघनित होते हैं" },
            { "en": "Reversible decomposition", "hi": "प्रतिवर्ती अपघटन" }
        ],
        "conclusion": { "en": "NH₄Cl sublimes on heating, reversible reaction", "hi": "NH₄Cl गर्म करने पर उर्ध्वपातित होता है, प्रतिवर्ती अभिक्रिया" },
        "equation": { "en": "NH₄Cl(s) ⇌ NH₃(g) + HCl(g)", "hi": "NH₄Cl(s) ⇌ NH₃(g) + HCl(g)" }
    },
    {
        "id": "rx-copper-sulfate-heating",
        "title": { "en": "Copper Sulfate Dehydration", "hi": "कॉपर सल्फेट निर्जलीकरण" },
        "type": "decomposition",
        "class": 9,
        "description": { "en": "Blue hydrated CuSO₄·5H₂O loses water to become white anhydrous CuSO₄", "hi": "नीला जलीय CuSO₄·5H₂O पानी खोकर सफेद निर्जल CuSO₄ बन जाता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 2g blue copper sulfate crystals", "hi": "2 ग्राम नीले कॉपर सल्फेट क्रिस्टल्स डालें" },
                "chemical": "copper-sulfate-hydrated",
                "amount": "2g",
                "observation": { "en": "Blue crystalline solid (CuSO₄·5H₂O)", "hi": "नीला क्रिस्टलीय ठोस (CuSO₄·5H₂O)" },
                "effects": { "solids": [{ "name": "copper-sulfate-hydrated", "amount": "2g", "color": "#1E40AF", "settles": true }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Heat the test tube strongly", "hi": "टेस्ट ट्यूब को तेजी से गर्म करें" },
                "chemical": "heat",
                "amount": "strong",
                "observation": { "en": "Blue crystals turn white, water droplets form on tube walls", "hi": "नीले क्रिस्टल सफेद हो जाते हैं, ट्यूब की दीवारों पर पानी की बूंदें बनती हैं" },
                "effects": { "heating": true, "color": "#F5F5F4", "solids": [{ "name": "copper-sulfate-anhydrous", "color": "#F5F5F4" }], "condensation": true }
            }
        ],
        "chemicals": ["copper-sulfate-hydrated"],
        "observations": [
            { "en": "Blue CuSO₄·5H₂O → White CuSO₄ + 5H₂O", "hi": "नीला CuSO₄·5H₂O → सफेद CuSO₄ + 5H₂O" },
            { "en": "Water condenses on cooler tube walls", "hi": "पानी ट्यूब की ठंडी दीवारों पर संघनित होता है" },
            { "en": "Reversible: adding water restores blue color", "hi": "प्रतिवर्ती: पानी डालने से नीला रंग वापस आ जाता है" }
        ],
        "conclusion": { "en": "Hydrated salts lose water of crystallization on heating", "hi": "जलीय लवण गर्म करने पर क्रिस्टलीकरण का पानी खो देते हैं" },
        "equation": { "en": "CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)", "hi": "CuSO₄·5H₂O(s) → CuSO₄(s) + 5H₂O(g)" }
    },
    {
        "id": "rx-fe-s-synthesis",
        "title": { "en": "Iron Sulfide Synthesis", "hi": "आयरन सल्फाइड संश्लेषण" },
        "type": "combination",
        "class": 9,
        "description": { "en": "Iron and sulfur combine on heating to form iron(II) sulfide", "hi": "लोहा और सल्फर गर्म करने पर मिलकर आयरन(II) सल्फाइड बनाते हैं" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Mix 7g iron filings and 4g sulfur powder", "hi": "7 ग्राम लोहे का बुरादा और 4 ग्राम सल्फर पाउडर मिलाएं" },
                "chemical": "iron-filings",
                "amount": "7g",
                "observation": { "en": "Grey iron + yellow sulfur mixture", "hi": "ग्रे लोहा + पीला सल्फर मिश्रण" },
                "effects": { "solids": [{ "name": "iron-filings", "amount": "7g", "color": "#9CA3AF" }, { "name": "sulfur", "amount": "4g", "color": "#FACC15" }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Heat the mixture strongly in test tube", "hi": "मिश्रण को टेस्ट ट्यूब में तेजी से गर्म करें" },
                "chemical": "heat",
                "amount": "strong",
                "observation": { "en": "Glow spreads through mixture, black FeS forms", "hi": "चमक मिश्रण में फैलती है, काला FeS बनता है" },
                "effects": { "heating": true, "glow": true, "solids": [{ "name": "iron-sulfide", "color": "#1F2937" }] }
            }
        ],
        "chemicals": ["iron-filings", "sulfur"],
        "observations": [
            { "en": "Mixture glows red hot (exothermic)", "hi": "मिश्रण लाल गर्म चमकता है (ऊष्माक्षेपी)" },
            { "en": "Black solid FeS formed, non-magnetic", "hi": "काला ठोस FeS बनता है, अचुंबकीय" },
            { "en": "Properties differ from Fe and S", "hi": "गुण Fe और S से भिन्न हैं" }
        ],
        "conclusion": { "en": "Combination reaction forms compound with new properties", "hi": "संयोग अभिक्रिया नए गुणों वाला यौगिक बनाती है" },
        "equation": { "en": "Fe + S → FeS", "hi": "Fe + S → FeS" }
    },
    {
        "id": "rx-mg-o2-combination",
        "title": { "en": "Magnesium Oxide Formation", "hi": "मैग्नीशियम ऑक्साइड निर्माण" },
        "type": "combination",
        "class": 10,
        "description": { "en": "Magnesium burns in air to form white magnesium oxide", "hi": "मैग्नीशियम हवा में जलकर सफेद मैग्नीशियम ऑक्साइड बनाता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Hold magnesium ribbon with tongs", "hi": "मैग्नीशियम रिबन को चिमटे से पकड़ें" },
                "chemical": "magnesium-ribbon",
                "amount": "5cm",
                "observation": { "en": "Silvery-white metallic ribbon", "hi": "चांदी जैसा सफेद धात्विक रिबन" },
                "effects": { "solids": [{ "name": "magnesium-ribbon", "color": "#E5E7EB" }] }
            },
            {
                "order": 2,
                "instruction": { "en": "Burn magnesium in Bunsen flame", "hi": "मैग्नीशियम को बन्सेन फ्लेम में जलाएं" },
                "chemical": "heat",
                "amount": "flame",
                "observation": { "en": "Brilliant white flame, white ash (MgO) forms", "hi": "चमकीली सफेद ज्वाला, सफेद राख (MgO) बनती है" },
                "effects": { "heating": true, "brightLight": true, "solids": [{ "name": "magnesium-oxide", "color": "#FFFFFF" }] }
            }
        ],
        "chemicals": ["magnesium-ribbon"],
        "observations": [
            { "en": "Dazzling white flame (do not look directly)", "hi": "चकाचौंध सफेद ज्वाला (सीधे न देखें)" },
            { "en": "White powdery MgO ash remains", "hi": "सफेद पाउडरनुमा MgO राख बचती है" },
            { "en": "MgO is basic oxide", "hi": "MgO क्षारीय ऑक्साइड है" }
        ],
        "conclusion": { "en": "Metal + oxygen → metal oxide (combination)", "hi": "धातु + ऑक्सीजन → धातु ऑक्साइड (संयोग)" },
        "equation": { "en": "2Mg + O₂ → 2MgO", "hi": "2Mg + O₂ → 2MgO" }
    },
    {
        "id": "rx-sodium-hydroxide-co2",
        "title": { "en": "NaOH Absorbs CO₂", "hi": "NaOH CO₂ अवशोषित करता है" },
        "type": "acid-base",
        "class": 11,
        "description": { "en": "Sodium hydroxide solution absorbs carbon dioxide gas", "hi": "सोडियम हाइड्रॉक्साइड विलयन कार्बन डाइऑक्साइड गैस अवशोषित करता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 20mL sodium hydroxide solution", "hi": "20 मिली सोडियम हाइड्रॉक्साइड विलयन डालें" },
                "chemical": "sodium-hydroxide",
                "amount": "20mL",
                "observation": { "en": "Colorless NaOH solution", "hi": "रंगहीन NaOH विलयन" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 40 }
            },
            {
                "order": 2,
                "instruction": { "en": "Bubble CO₂ gas through the solution", "hi": "विलेयन से CO₂ गैस बुलबुलाएं" },
                "chemical": "carbon-dioxide",
                "amount": "excess",
                "observation": { "en": "Solution remains clear, Na₂CO₃ forms", "hi": "विलेयन साफ रहता है, Na₂CO₃ बनता है" },
                "effects": { "bubbles": true, "gas": { "name": "carbon-dioxide", "absorbed": true } }
            }
        ],
        "chemicals": ["sodium-hydroxide", "carbon-dioxide"],
        "observations": [
            { "en": "CO₂ absorbed by NaOH, no gas escapes", "hi": "CO₂ NaOH द्वारा अवशोषित, कोई गैस नहीं निकलती" },
            { "en": "Forms sodium carbonate", "hi": "सोडियम कार्बोनेट बनता है" }
        ],
        "conclusion": { "en": "Basic oxides/hydroxides absorb acidic oxides", "hi": "क्षारीय ऑक्साइड/हाइड्रॉक्साइड अम्लीय ऑक्साइड अवशोषित करते हैं" },
        "equation": { "en": "2NaOH + CO₂ → Na₂CO₃ + H₂O", "hi": "2NaOH + CO₂ → Na₂CO₃ + H₂O" }
    },
    {
        "id": "rx-iodine-starch",
        "title": { "en": "Iodine-Starch Test", "hi": "आयोडीन-स्टार्च परीक्षण" },
        "type": "organic-test",
        "class": 12,
        "description": { "en": "Iodine solution gives blue-black color with starch", "hi": "आयोडीन विलयन स्टार्च के साथ नीला-काला रंग देता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 5mL starch solution to test tube", "hi": "टेस्ट ट्यूब में 5 मिली स्टार्च विलयन डालें" },
                "chemical": "starch",
                "amount": "5mL",
                "observation": { "en": "Colorless starch solution", "hi": "रंगहीन स्टार्च विलयन" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 25 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 2-3 drops iodine solution", "hi": "2-3 बूंदें आयोडीन विलयन डालें" },
                "chemical": "iodine",
                "amount": "2-3 drops",
                "observation": { "en": "Intense blue-black color appears", "hi": "गहरा नीला-काला रंग प्रकट होता है" },
                "effects": { "color": "#1E1B4B" }
            }
        ],
        "chemicals": ["starch", "iodine"],
        "observations": [
            { "en": "Blue-black complex indicates starch presence", "hi": "नीला-काला कॉम्प्लेक्स स्टार्च की उपस्थिति दर्शाता है" },
            { "en": "Color disappears on heating, reappears on cooling", "hi": "गर्म करने पर रंग गायब, ठंडा होने पर पुनः प्रकट होता है" }
        ],
        "conclusion": { "en": "Iodine forms inclusion complex with helical starch", "hi": "आयोडीन कुंडलित स्टार्च के साथ समावेशी कॉम्प्लेक्स बनाता है" },
        "equation": { "en": "I₂ + Starch → Blue-black complex", "hi": "I₂ + Starch → नीला-काला कॉम्प्लेक्स" }
    },
    {
        "id": "rx-benedicts-test",
        "title": { "en": "Benedict's Test for Reducing Sugars", "hi": "बेनेडिक्ट परीक्षण अपचयी शर्करा के लिए" },
        "type": "organic-test",
        "class": 12,
        "description": { "en": "Benedict's reagent tests for reducing sugars (glucose, fructose)", "hi": "बेनेडिक्ट अभिकर्मक अपचयी शर्करा (ग्लूकोज, फ्रक्टोज) का परीक्षण करता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 2mL glucose solution to test tube", "hi": "टेस्ट ट्यूब में 2 मिली ग्लूकोज विलयन डालें" },
                "chemical": "glucose",
                "amount": "2mL",
                "observation": { "en": "Colorless glucose solution", "hi": "रंगहीन ग्लूकोज विलयन" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 20 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 2mL Benedict's reagent", "hi": "2 मिली बेनेडिक्ट अभिकर्मक डालें" },
                "chemical": "benedicts-reagent",
                "amount": "2mL",
                "observation": { "en": "Blue Benedict's reagent added", "hi": "नीला बेनेडिक्ट अभिकर्मक डाला गया" },
                "effects": { "color": "#1E3A8A", "liquidLevel": 40 }
            },
            {
                "order": 3,
                "instruction": { "en": "Heat in boiling water bath for 3-5 minutes", "hi": "उबलते पानी के स्नान में 3-5 मिनट गर्म करें" },
                "chemical": "heat",
                "amount": "water-bath",
                "observation": { "en": "Color changes: blue → green → yellow → brick red", "hi": "रंग बदलता है: नीला → हरा → पीला → ईंट लाल" },
                "effects": { "heating": true, "color": "#B45309" }
            }
        ],
        "chemicals": ["glucose", "benedicts-reagent"],
        "observations": [
            { "en": "Blue → green → yellow → orange → brick red", "hi": "नीला → हरा → पीला → नारंगी → ईंट लाल" },
            { "en": "Brick red precipitate = Cu₂O (positive test)", "hi": "ईंट लाल अवक्षेप = Cu₂O (सकारात्मक परीक्षण)" },
            { "en": "Non-reducing sugars (sucrose) give negative test", "hi": "अनपचयी शर्करा (सुक्रोज) नकारात्मक परीक्षण देती हैं" }
        ],
        "conclusion": { "en": "Reducing sugars reduce Cu²⁺ to Cu⁺ (Cu₂O precipitate)", "hi": "अपचयी शर्करा Cu²⁺ को Cu⁺ (Cu₂O अवक्षेप) में अपचयित करती हैं" },
        "equation": { "en": "R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ + 3H₂O", "hi": "R-CHO + 2Cu²⁺ + 5OH⁻ → R-COO⁻ + Cu₂O↓ + 3H₂O" }
    },
    {
        "id": "rx-fehling-test",
        "title": { "en": "Fehling's Test", "hi": "फेहलिंग परीक्षण" },
        "type": "organic-test",
        "class": 12,
        "description": { "en": "Fehling's A & B solutions test for reducing sugars", "hi": "फेहलिंग A और B विलयन अपचयी शर्करा का परीक्षण करते हैं" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Mix equal volumes Fehling's A and B", "hi": "फेहलिंग A और B को समान आयतन में मिलाएं" },
                "chemical": "fehlings-a",
                "amount": "1mL",
                "observation": { "en": "Deep blue solution (Cu²⁺-tartrate complex)", "hi": "गहरा नीला विलयन (Cu²⁺-टारट्रेट कॉम्प्लेक्स)" },
                "effects": { "color": "#1E3A8A" }
            },
            {
                "order": 2,
                "instruction": { "en": "Add glucose solution and heat", "hi": "ग्लूकोज विलयन डालें और गर्म करें" },
                "chemical": "glucose",
                "amount": "1mL",
                "observation": { "en": "Red precipitate of Cu₂O forms on heating", "hi": "गर्म करने पर Cu₂O का लाल अवक्षेप बनता है" },
                "effects": { "heating": true, "color": "#B45309", "precipitate": { "name": "copper-oxide", "color": "#B45309" } }
            }
        ],
        "chemicals": ["fehlings-a", "fehlings-b", "glucose"],
        "observations": [
            { "en": "Deep blue to brick red precipitate", "hi": "गहरा नीला से ईंट लाल अवक्षेप" },
            { "en": "Similar to Benedict's but uses separate solutions", "hi": "बेनेडिक्ट के समान लेकिन अलग विलयनों का उपयोग" }
        ],
        "conclusion": { "en": "Reducing sugars reduce Cu²⁺ to Cu₂O in alkaline medium", "hi": "अपचयी शर्करा क्षारीय माध्यम में Cu²⁺ को Cu₂O में अपचयित करती हैं" },
        "equation": { "en": "R-CHO + 2Cu²⁺ + 4OH⁻ → R-COO⁻ + Cu₂O↓ + 2H₂O", "hi": "R-CHO + 2Cu²⁺ + 4OH⁻ → R-COO⁻ + Cu₂O↓ + 2H₂O" }
    },
    {
        "id": "rx-tollens-test",
        "title": { "en": "Tollens' Test (Silver Mirror)", "hi": "टोलेंस परीक्षण (सिल्वर मिरर)" },
        "type": "organic-test",
        "class": 12,
        "description": { "en": "Tollens' reagent oxidizes aldehydes to give silver mirror", "hi": "टोलेंस अभिकर्मक एल्डिहाइड को ऑक्सीकृत करके सिल्वर मिरर देता है" },
        "duration": 300,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Prepare Tollens' reagent (AgNO₃ + NH₄OH)", "hi": "टोलेंस अभिकर्मक तैयार करें (AgNO₃ + NH₄OH)" },
                "chemical": "tollens-reagent",
                "amount": "5mL",
                "observation": { "en": "Clear colorless reagent", "hi": "साफ रंगहीन अभिकर्मक" },
                "effects": { "color": "#FFFFFF" }
            },
            {
                "order": 2,
                "instruction": { "en": "Add formaldehyde and warm gently", "hi": "फॉर्मेल्डिहाइड डालें और धीरे से गर्म करें" },
                "chemical": "formaldehyde",
                "amount": "1mL",
                "observation": { "en": "Silver mirror deposits on test tube walls", "hi": "टेस्ट ट्यूब की दीवारों पर सिल्वर मिरर जमा होता है" },
                "effects": { "heating": true, "silverMirror": true, "color": "#9CA3AF" }
            }
        ],
        "chemicals": ["tollens-reagent", "formaldehyde"],
        "observations": [
            { "en": "Silver mirror on glass = positive for aldehydes", "hi": "कांच पर सिल्वर मिरर = एल्डिहाइड के लिए सकारात्मक" },
            { "en": "Ketones do not give this test", "hi": "कीटोन यह परीक्षण नहीं देते" }
        ],
        "conclusion": { "en": "Aldehydes reduce Ag⁺ to metallic Ag (silver mirror)", "hi": "एल्डिहाइड Ag⁺ को धात्विक Ag (सिल्वर मिरर) में अपचयित करते हैं" },
        "equation": { "en": "R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O", "hi": "R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ + 4NH₃ + 2H₂O" }
    },
    {
        "id": "rx-lucas-test",
        "title": { "en": "Lucas Test for Alcohols", "hi": "लुकास परीक्षण अल्कोहल के लिए" },
        "type": "organic-test",
        "class": 12,
        "description": { "en": "Lucas reagent distinguishes 1°, 2°, 3° alcohols by reaction rate", "hi": "लुकास अभिकर्मक 1°, 2°, 3° अल्कोहल को अभिक्रिया दर से अलग करता है" },
        "duration": 600,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 2mL Lucas reagent to test tube", "hi": "टेस्ट ट्यूब में 2 मिली लुकास अभिकर्मक डालें" },
                "chemical": "lucas-reagent",
                "amount": "2mL",
                "observation": { "en": "Clear reagent (ZnCl₂/HCl)", "hi": "साफ अभिकर्मक (ZnCl₂/HCl)" },
                "effects": { "color": "#FFFFFF" }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 1mL tertiary butyl alcohol", "hi": "1 मिली टर्शरी ब्यूटिल अल्कोहल डालें" },
                "chemical": "tert-butyl-alcohol",
                "amount": "1mL",
                "observation": { "en": "Immediate cloudiness (3° alcohol reacts instantly)", "hi": "तुरंत धुंधलापन (3° अल्कोहल तुरंत अभिक्रिया करता है)" },
                "effects": { "color": "#F5F5F4", "cloudy": true }
            }
        ],
        "chemicals": ["lucas-reagent", "tert-butyl-alcohol"],
        "observations": [
            { "en": "3° alcohol: immediate cloudiness", "hi": "3° अल्कोहल: तुरंत धुंधलापन" },
            { "en": "2° alcohol: 5-10 minutes", "hi": "2° अल्कोहल: 5-10 मिनट" },
            { "en": "1° alcohol: no reaction at room temp", "hi": "1° अल्कोहल: कमरे के तापमान पर कोई अभिक्रिया नहीं" }
        ],
        "conclusion": { "en": "Reactivity order: 3° > 2° > 1° (carbocation stability)", "hi": "अभिक्रियाशीलता क्रम: 3° > 2° > 1° (कार्बोकेशन स्थिरता)" },
        "equation": { "en": "R-OH + HCl/ZnCl₂ → R-Cl + H₂O", "hi": "R-OH + HCl/ZnCl₂ → R-Cl + H₂O" }
    },
    {
        "id": "rx-esterification",
        "title": { "en": "Esterification Reaction", "hi": "एस्टरीकरण अभिक्रिया" },
        "type": "organic-synthesis",
        "class": 12,
        "description": { "en": "Ethanol + acetic acid → ethyl acetate (fruity smell)", "hi": "इथेनॉल + एसिटिक अम्ल → एथिल एसीटेट (फलों जैसी गंध)" },
        "duration": 900,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 5mL ethanol and 5mL glacial acetic acid", "hi": "5 मिली इथेनॉल और 5 मिली ग्लेशियल एसिटिक अम्ल डालें" },
                "chemical": "ethanol",
                "amount": "5mL",
                "observation": { "en": "Clear mixture of alcohol and acid", "hi": "अल्कोहल और अम्ल का साफ मिश्रण" },
                "effects": { "color": "#FFFFFF", "liquidLevel": 40 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 2 drops conc. H₂SO₄ catalyst", "hi": "2 बूंदें सांद्र H₂SO₄ उत्प्रेरक डालें" },
                "chemical": "sulfuric-acid-conc",
                "amount": "2 drops",
                "observation": { "en": "Catalyst added, mixture warms slightly", "hi": "उत्प्रेरक डाला गया, मिश्रण थोड़ा गर्म होता है" },
                "effects": { "color": "#FFFFFF" }
            },
            {
                "order": 3,
                "instruction": { "en": "Heat in water bath for 15-20 minutes", "hi": "पानी के स्नान में 15-20 मिनट गर्म करें" },
                "chemical": "heat",
                "amount": "water-bath",
                "observation": { "en": "Fruity smell of ethyl acetate develops", "hi": "एथिल एसीटेट की फलों जैसी गंध विकसित होती है" },
                "effects": { "heating": true, "smell": "fruity", "color": "#FFFFFF" }
            },
            {
                "order": 4,
                "instruction": { "en": "Pour into sodium carbonate solution to neutralize", "hi": "सोडियम कार्बोनेट विलयन में डालकर उदासीन करें" },
                "chemical": "sodium-carbonate",
                "amount": "20mL",
                "observation": { "en": "Effervescence (CO₂), ester layer separates", "hi": "बुलबुले (CO₂), एस्टर परत अलग होती है" },
                "effects": { "bubbles": true, "layers": true, "gas": { "name": "carbon-dioxide" } }
            }
        ],
        "chemicals": ["ethanol", "acetic-acid-glacial", "sulfuric-acid-conc", "sodium-carbonate"],
        "observations": [
            { "en": "Fruity smell confirms ester formation", "hi": "फलों जैसी गंध एस्टर निर्माण की पुष्टि करती है" },
            { "en": "Conc. H₂SO₄ acts as catalyst and dehydrating agent", "hi": "सांद्र H₂SO₄ उत्प्रेरक और निर्जलीकरण एजेंट के रूप में कार्य करता है" },
            { "en": "Reversible reaction, equilibrium limited", "hi": "प्रतिवर्ती अभिक्रिया, संतुलन सीमित" }
        ],
        "conclusion": { "en": "Alcohol + carboxylic acid ⇌ ester + water (reversible)", "hi": "अल्कोहल + कार्बोक्सिलिक अम्ल ⇌ एस्टर + पानी (प्रतिवर्ती)" },
        "equation": { "en": "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O", "hi": "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O" }
    },
    {
        "id": "rx-saponification",
        "title": { "en": "Saponification (Soap Making)", "hi": "सैपोनिफिकेशन (साबुन बनाना)" },
        "type": "organic-synthesis",
        "class": 12,
        "description": { "en": "Fat/oil + NaOH → soap + glycerol", "hi": "वसा/तेल + NaOH → साबुन + ग्लिसरॉल" },
        "duration": 900,
        "steps": [
            {
                "order": 1,
                "instruction": { "en": "Add 10mL vegetable oil to beaker", "hi": "बीकर में 10 मिली वनस्पति तेल डालें" },
                "chemical": "vegetable-oil",
                "amount": "10mL",
                "observation": { "en": "Clear yellow oil", "hi": "साफ पीला तेल" },
                "effects": { "color": "#FACC15", "liquidLevel": 30 }
            },
            {
                "order": 2,
                "instruction": { "en": "Add 20mL 20% NaOH solution", "hi": "20 मिली 20% NaOH विलयन डालें" },
                "chemical": "sodium-hydroxide",
                "amount": "20mL",
                "observation": { "en": "Two immiscible layers initially", "hi": "प्रारंभ में दो अमिश्रणीय परतें" },
                "effects": { "layers": true, "liquidLevel": 70 }
            },
            {
                "order": 3,
                "instruction": { "en": "Heat with stirring for 20-30 minutes", "hi": "हिलाते हुए 20-30 मिनट गर्म करें" },
                "chemical": "heat",
                "amount": "stirring",
                "observation": { "en": "Mixture becomes homogeneous, pasty soap forms", "hi": "मिश्रण सजातीय हो जाता है, पेस्टी साबुन बनता है" },
                "effects": { "heating": true, "stirring": true, "color": "#F5F5F4", "viscosity": "high" }
            },
            {
                "order": 4,
                "instruction": { "en": "Add saturated NaCl to salt out soap", "hi": "साबुन को साल्ट आउट करने के लिए संतृप्त NaCl डालें" },
                "chemical": "sodium-chloride",
                "amount": "excess",
                "observation": { "en": "Soap separates as solid curds", "hi": "साबुन ठोस दही जैसे टुकड़ों के रूप में अलग होता है" },
                "effects": { "precipitate": { "name": "soap", "color": "#F5F5F4", "amount": "high" } }
            }
        ],
        "chemicals": ["vegetable-oil", "sodium-hydroxide", "sodium-chloride"],
        "observations": [
            { "en": "Soap precipitates on adding common salt", "hi": "साधारण नमक डालने पर साबुन अवक्षेपित होता है" },
            { "en": "Glycerol remains in solution", "hi": "ग्लिसरॉल विलयन में रह जाता है" },
            { "en": "Soap has hydrophobic tail and hydrophilic head", "hi": "साबुन में हाइड्रोफोबिक टेल और हाइड्रोफिलिक हेड होता है" }
        ],
        "conclusion": { "en": "Ester + base → soap (salt of fatty acid) + glycerol", "hi": "एस्टर + क्षार → साबुन (वसीय अम्ल का लवण) + ग्लिसरॉल" },
        "equation": { "en": "Fat + 3NaOH → 3Soap + Glycerol", "hi": "वसा + 3NaOH → 3साबुन + ग्लिसरॉल" }
    }
];

// Chemical properties for bottle rendering
export const CHEMICAL_PROPERTIES = {
    "zinc-granules": { name: { en: "Zinc Granules", hi: "जिंक ग्रेन्यूल्स" }, formula: "Zn", color: "#9CA3AF", type: "solid", density: 7.14 },
    "hydrochloric-acid": { name: { en: "Dilute HCl", hi: "तनु HCl" }, formula: "HCl", color: "#FFFFFF", type: "liquid", density: 1.02 },
    "calcium-carbonate": { name: { en: "Calcium Carbonate", hi: "कैल्शियम कार्बोनेट" }, formula: "CaCO₃", color: "#FFFFFF", type: "solid", density: 2.71 },
    "ferric-chloride": { name: { en: "Ferric Chloride (0.1M)", hi: "फेरिक क्लोराइड (0.1M)" }, formula: "FeCl₃", color: "#FFF3CD", type: "liquid", density: 1.23 },
    "potassium-thiocyanate": { name: { en: "Potassium Thiocyanate (0.1M)", hi: "पोटेशियम थायोसाइनेट (0.1M)" }, formula: "KSCN", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "water": { name: { en: "Distilled Water", hi: "आसुत जल" }, formula: "H₂O", color: "#E0F2FE", type: "liquid", density: 1.00 },
    "sodium-hydroxide": { name: { en: "Sodium Hydroxide", hi: "सोडियम हाइड्रॉक्साइड" }, formula: "NaOH", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "oxalic-acid": { name: { en: "Oxalic Acid (0.1M)", hi: "ऑक्सेलिक अम्ल (0.1M)" }, formula: "H₂C₂O₄", color: "#FFFFFF", type: "liquid", density: 1.02 },
    "phenolphthalein": { name: { en: "Phenolphthalein Indicator", hi: "फेनोल्फथेलिन सूचक" }, formula: "C₂₀H₁₄O₄", color: "#FCE7F3", type: "liquid", density: 1.00 },
    "sodium-carbonate": { name: { en: "Sodium Carbonate (0.1M)", hi: "सोडियम कार्बोनेट (0.1M)" }, formula: "Na₂CO₃", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "methyl-orange": { name: { en: "Methyl Orange Indicator", hi: "मेथिल ऑरेंज सूचक" }, formula: "C₁₄H₁₄N₃NaO₃S", color: "#FEF08A", type: "liquid", density: 1.00 },
    "copper-sulfate": { name: { en: "Copper Sulfate (0.1M)", hi: "कॉपर सल्फेट (0.1M)" }, formula: "CuSO₄", color: "#1E40AF", type: "liquid", density: 1.15 },
    "iron-nail": { name: { en: "Iron Nail", hi: "लोहे की कील" }, formula: "Fe", color: "#78716C", type: "solid", density: 7.87 },
    "zinc-granules": { name: { en: "Zinc Granules", hi: "जिंक ग्रेन्यूल्स" }, formula: "Zn", color: "#9CA3AF", type: "solid", density: 7.14 },
    "barium-chloride": { name: { en: "Barium Chloride (0.1M)", hi: "बेरियम क्लोराइड (0.1M)" }, formula: "BaCl₂", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "sodium-sulfate": { name: { en: "Sodium Sulfate (0.1M)", hi: "सोडियम सल्फेट (0.1M)" }, formula: "Na₂SO₄", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "lead-nitrate": { name: { en: "Lead Nitrate (0.1M)", hi: "लेड नाइट्रेट (0.1M)" }, formula: "Pb(NO₃)₂", color: "#FFFFFF", type: "liquid", density: 1.20 },
    "potassium-iodide": { name: { en: "Potassium Iodide (0.1M)", hi: "पोटेशियम आयोडाइड (0.1M)" }, formula: "KI", color: "#FFFFFF", type: "liquid", density: 1.15 },
    "ammonium-chloride": { name: { en: "Ammonium Chloride", hi: "अमोनियम क्लोराइड" }, formula: "NH₄Cl", color: "#FFFFFF", type: "solid", density: 1.53 },
    "copper-sulfate-hydrated": { name: { en: "Copper Sulfate Pentahydrate", hi: "कॉपर सल्फेट पेंटाहाइड्रेट" }, formula: "CuSO₄·5H₂O", color: "#1E40AF", type: "solid", density: 2.28 },
    "iron-filings": { name: { en: "Iron Filings", hi: "लोहे का बुरादा" }, formula: "Fe", color: "#9CA3AF", type: "solid", density: 7.87 },
    "sulfur": { name: { en: "Sulfur Powder", hi: "सल्फर पाउडर" }, formula: "S", color: "#FACC15", type: "solid", density: 2.07 },
    "magnesium-ribbon": { name: { en: "Magnesium Ribbon", hi: "मैग्नीशियम रिबन" }, formula: "Mg", color: "#E5E7EB", type: "solid", density: 1.74 },
    "carbon-dioxide": { name: { en: "Carbon Dioxide Gas", hi: "कार्बन डाइऑक्साइड गैस" }, formula: "CO₂", color: "#FFFFFF", type: "gas", density: 0.00198 },
    "starch": { name: { en: "Starch Solution (1%)", hi: "स्टार्च विलयन (1%)" }, formula: "(C₆H₁₀O₅)ₙ", color: "#FFFFFF", type: "liquid", density: 1.02 },
    "iodine": { name: { en: "Iodine Solution", hi: "आयोडीन विलयन" }, formula: "I₂/KI", color: "#8B5CF6", type: "liquid", density: 1.10 },
    "glucose": { name: { en: "Glucose Solution (1%)", hi: "ग्लूकोज विलयन (1%)" }, formula: "C₆H₁₂O₆", color: "#FFFFFF", type: "liquid", density: 1.02 },
    "benedicts-reagent": { name: { en: "Benedict's Reagent", hi: "बेनेडिक्ट अभिकर्मक" }, formula: "CuSO₄/Na₂CO₃", color: "#1E3A8A", type: "liquid", density: 1.15 },
    "fehlings-a": { name: { en: "Fehling's A Solution", hi: "फेहलिंग A विलयन" }, formula: "CuSO₄", color: "#1E3A8A", type: "liquid", density: 1.10 },
    "fehlings-b": { name: { en: "Fehling's B Solution", hi: "फेहलिंग B विलयन" }, formula: "NaOH/Rochelle Salt", color: "#FFFFFF", type: "liquid", density: 1.10 },
    "tollens-reagent": { name: { en: "Tollens' Reagent", hi: "टोलेंस अभिकर्मक" }, formula: "[Ag(NH₃)₂]OH", color: "#FFFFFF", type: "liquid", density: 1.05 },
    "formaldehyde": { name: { en: "Formaldehyde", hi: "फॉर्मेल्डिहाइड" }, formula: "HCHO", color: "#FFFFFF", type: "liquid", density: 1.09 },
    "lucas-reagent": { name: { en: "Lucas Reagent", hi: "लुकास अभिकर्मक" }, formula: "ZnCl₂/HCl", color: "#FFFFFF", type: "liquid", density: 1.20 },
    "tert-butyl-alcohol": { name: { en: "tert-Butyl Alcohol", hi: "टर्शरी ब्यूटिल अल्कोहल" }, formula: "C₄H₁₀O", color: "#FFFFFF", type: "liquid", density: 0.78 },
    "ethanol": { name: { en: "Ethanol", hi: "इथेनॉल" }, formula: "C₂H₅OH", color: "#FFFFFF", type: "liquid", density: 0.79 },
    "acetic-acid-glacial": { name: { en: "Glacial Acetic Acid", hi: "ग्लेशियल एसिटिक अम्ल" }, formula: "CH₃COOH", color: "#FFFFFF", type: "liquid", density: 1.05 },
    "sulfuric-acid-conc": { name: { en: "Conc. Sulfuric Acid", hi: "सांद्र सल्फ्यूरिक अम्ल" }, formula: "H₂SO₄", color: "#FFFFFF", type: "liquid", density: 1.84 },
    "vegetable-oil": { name: { en: "Vegetable Oil", hi: "वनस्पति तेल" }, formula: "Triglycerides", color: "#FACC15", type: "liquid", density: 0.92 },
    "sodium-chloride": { name: { en: "Sodium Chloride (sat.)", hi: "सोडियम क्लोराइड (संतृप्त)" }, formula: "NaCl", color: "#FFFFFF", type: "solid", density: 2.16 }
};

// Helper to get reaction by ID
export function getReactionById(id) {
    return LAB_REACTIONS.find(r => r.id === id);
}

// Helper to get reactions by class
export function getReactionsByClass(classNum) {
    return LAB_REACTIONS.filter(r => r.class === classNum);
}

// Helper to get reactions by type
export function getReactionsByType(type) {
    return LAB_REACTIONS.filter(r => r.type === type);
}

// Helper to get chemical properties
export function getChemicalProperties(id) {
    return CHEMICAL_PROPERTIES[id] || { name: { en: id, hi: id }, formula: id, color: "#FFFFFF", type: "liquid" };
}

// Get all unique types
export function getAllTypes() {
    return [...new Set(LAB_REACTIONS.map(r => r.type))].sort();
}

// Get all classes
export function getAllClasses() {
    return [...new Set(LAB_REACTIONS.map(r => r.class))].sort((a, b) => a - b);
}

// Get all unique chemical IDs from all reactions
export function getAllChemicals() {
    const chemicals = new Set();
    LAB_REACTIONS.forEach(reaction => {
        reaction.chemicals.forEach(chem => chemicals.add(chem));
    });
    return Array.from(chemicals).sort();
}