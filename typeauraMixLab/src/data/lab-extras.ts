// Curated safety, simulation-scope and viva content for the reaction labs.
// The generated lab data (labs.json) carries the observed chemistry; these
// entries fill the practical-exam context that the reaction library does not
// store. Keep the claims conservative: this is preparation, not a real bench.

export type LabExtras = {
  safety: string[];
  limits: string[];
  viva: { question: string; answer: string }[];
};

const commonLimits = [
  'The simulation shows the visible change at classroom scale; it does not model concentrations, volumes or reaction rate.',
  'Colours and precipitate textures are indicative. Real observations can differ with purity, concentration and the lighting in your lab.',
];

export const labExtras: Record<string, LabExtras> = {
  'rx-lead-iodide': {
    safety: [
      'Lead nitrate is toxic and a heavy-metal salt: wear goggles and gloves, avoid skin contact and do not inhale the powder.',
      'Wash hands after the practical and collect lead-containing waste separately. Do not pour it down the sink.',
    ],
    limits: [
      ...commonLimits,
      'The model does not show the precipitate settling, the effect of concentration on particle size, or the nitrate ions left in solution.',
    ],
    viva: [
      {
        question: 'Why is lead iodide seen as a yellow precipitate?',
        answer:
          'Lead iodide is insoluble in water. When Pb²⁺ and I⁻ ions meet, they form a solid that comes out of solution; the yellow colour is characteristic of PbI₂.',
      },
      {
        question: 'What type of reaction is this, and how would you test for Pb²⁺?',
        answer:
          'It is a double displacement (precipitation) reaction. Adding potassium iodide solution to a lead(II) salt gives a yellow precipitate of lead iodide.',
      },
    ],
  },

  'rx-zinc-sulphuric-acid': {
    safety: [
      'Dilute sulphuric acid is corrosive: wear goggles and gloves, and add the acid slowly. Never add water to concentrated acid.',
      'Hydrogen gas is flammable. Keep flames away from the apparatus and use only small quantities of zinc and acid.',
    ],
    limits: [
      ...commonLimits,
      'Bubbling rate and gas volume are not modelled, and the pop test is described rather than demonstrated with a flame.',
    ],
    viva: [
      {
        question: 'Which gas is evolved, and how would you test it?',
        answer:
          'Hydrogen is evolved. Bring a burning splint near the mouth of the test tube: hydrogen burns with a characteristic pop sound.',
      },
      {
        question: 'Why does zinc react with dilute sulphuric acid but copper does not?',
        answer:
          'Zinc is above hydrogen in the reactivity series, so it displaces hydrogen from the acid. Copper is below hydrogen and cannot do this with dilute acid.',
      },
    ],
  },

  'rx-quicklime-water': {
    safety: [
      'Quicklime (calcium oxide) is corrosive and the reaction produces a lot of heat and steam. Wear goggles and gloves.',
      'Add water slowly and in small amounts, and do not touch the beaker until it has cooled.',
    ],
    limits: [
      ...commonLimits,
      'The model does not show steam, cracking of the lumps or a temperature reading; it only indicates that the beaker becomes hot.',
    ],
    viva: [
      {
        question: 'Why does the beaker become hot when water is added to quicklime?',
        answer:
          'The combination reaction releases heat, so it is exothermic: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + heat.',
      },
      {
        question: 'Name the product and classify the reaction.',
        answer:
          'The product is calcium hydroxide (slaked lime). Two reactants combine to form one product, so it is a combination reaction.',
      },
    ],
  },

  'rx-ferrous-sulphate-heat': {
    safety: [
      'Heating ferrous sulphate releases sulphur dioxide and sulphur trioxide, which irritate the respiratory tract. Use a small amount and work in a fume cupboard or well-ventilated room.',
      'Wear goggles and avoid inhaling the vapours. Let the apparatus cool before handling it.',
    ],
    limits: [
      ...commonLimits,
      'The two stages — loss of water of crystallisation and decomposition — are shown as one colour change, and the gases are described rather than collected or tested.',
    ],
    viva: [
      {
        question: 'What colour change is observed when ferrous sulphate crystals are heated?',
        answer:
          'The pale green crystals lose water and then decompose, leaving a reddish-brown solid, ferric oxide. A smell of burning sulphur is noticed.',
      },
      {
        question: 'Classify the reaction and name the gases formed.',
        answer:
          'It is a thermal decomposition reaction. Sulphur dioxide and sulphur trioxide are released along with water vapour.',
      },
    ],
  },

  'rx-iron-copper-sulphate': {
    safety: [
      'Copper sulphate is harmful if swallowed and irritates the eyes and skin. Wear goggles and gloves and avoid contact with cuts.',
      'Do not pour copper-containing waste down the sink; collect it as heavy-metal waste and wash hands afterwards.',
    ],
    limits: [
      ...commonLimits,
      'The time needed for the blue colour to fade and the texture of the copper deposit are not modelled; the colour change is shown as immediate.',
    ],
    viva: [
      {
        question: 'Why does the blue colour of copper sulphate fade?',
        answer:
          'Iron displaces copper from the solution, so Cu²⁺ ions are removed and replaced by Fe²⁺ ions. The blue colour of the copper sulphate solution therefore fades.',
      },
      {
        question: 'Why does a brown deposit form on the iron nail?',
        answer:
          'Copper metal is deposited on the nail. Iron is more reactive than copper, so it reduces Cu²⁺ to Cu while itself being oxidised to Fe²⁺.',
      },
    ],
  },

  'rx-silver-chloride-sunlight': {
    safety: [
      'Silver salts stain skin and clothing and can be harmful. Handle the solid with goggles and gloves.',
      'Chlorine may be released during the reaction, so keep the container closed and avoid inhaling fumes. Dispose of silver waste as hazardous waste.',
    ],
    limits: [
      ...commonLimits,
      'The model speeds up photolysis. In sunlight the change can take minutes to hours, and the final shade of grey depends on the exposure and particle size.',
    ],
    viva: [
      {
        question: 'Why does white silver chloride turn grey in sunlight?',
        answer:
          'Light decomposes silver chloride into silver metal and chlorine. The fine silver particles give the grey colour.',
      },
      {
        question: 'What type of reaction is this, and where is it used?',
        answer:
          'It is a photolytic (light-induced) decomposition reaction. The light sensitivity of silver halides is used in photographic film.',
      },
    ],
  },

  'rx-tollens-test': {
    safety: [
      "Tollens' reagent must be freshly prepared and used immediately. On standing it can form fulminating silver, which is explosive — never store the reagent and clean the glassware with dilute acid after the test.",
      'Use a water bath for warming, not a direct flame, and wear goggles and gloves. Avoid contact with the alkaline silver solution.',
    ],
    limits: [
      ...commonLimits,
      'The model forms the silver mirror as soon as warming begins. In the real test the mirror builds up over several minutes and depends on perfectly clean glassware and gentle heating.',
    ],
    viva: [
      {
        question: "What is the silver mirror in Tollens' test?",
        answer:
          'It is metallic silver. The aldehyde reduces Ag⁺ in the ammoniacal silver nitrate to Ag, which deposits on the glass as a shiny mirror.',
      },
      {
        question: 'Why do ketones not give Tollens\' test?',
        answer:
          'Ketones do not have a hydrogen atom on the carbonyl carbon, so they are not easily oxidised by this mild oxidising agent.',
      },
    ],
  },

  'rx-fehling-test': {
    safety: [
      'Copper(II) solutions are harmful if swallowed and can irritate the eyes and skin. Wear goggles and gloves.',
      'Heat the mixture in a boiling water bath rather than over a direct flame, and collect copper-containing waste separately.',
    ],
    limits: [
      ...commonLimits,
      'The model does not show the tartrate complex or the effect of excess reagent; it shows only the final reddish-brown copper(I) oxide precipitate.',
    ],
    viva: [
      {
        question: 'What is the reddish-brown precipitate formed in Fehling\'s test?',
        answer:
          'It is copper(I) oxide, Cu₂O, formed when the aldehyde reduces Cu²⁺. The change from deep blue to a red precipitate is the positive test.',
      },
      {
        question: 'Which compounds do not give Fehling\'s test?',
        answer:
          'Ketones and aromatic aldehydes do not give Fehling\'s test. Aliphatic aldehydes do, because they are oxidised more readily.',
      },
    ],
  },

  'rx-phenol-bromine-water': {
    safety: [
      'Phenol is toxic, corrosive and can be absorbed through the skin. Wear gloves, goggles and a lab coat, and work in a fume cupboard.',
      'Bromine water is an irritant and a strong oxidiser. Avoid skin contact and inhalation, and dispose of the waste as hazardous organic waste.',
    ],
    limits: [
      ...commonLimits,
      'The model omits the orange colour of excess bromine and the side products; it shows the white precipitate and the decolourisation only.',
    ],
    viva: [
      {
        question: 'What precipitate forms when bromine water is added to phenol?',
        answer:
          'A white precipitate of 2,4,6-tribromophenol forms as bromine substitutes hydrogen atoms at the ortho and para positions of the ring.',
      },
      {
        question: 'Why does phenol react with bromine water without a catalyst?',
        answer:
          'The –OH group donates electron density into the benzene ring (activates it), making the ring much more reactive than benzene towards electrophilic substitution.',
      },
    ],
  },

  'rx-ferric-thiocyanate': {
    safety: [
      'Iron(III) chloride solutions are acidic and can irritate the skin and eyes; potassium thiocyanate is harmful if swallowed. Wear goggles and gloves.',
      'Avoid mixing the waste with strong oxidisers, and dispose of it through the school\'s chemical waste route. Wash hands afterwards.',
    ],
    limits: [
      ...commonLimits,
      'Colour intensity is shown qualitatively. The model does not calculate the equilibrium constant or let you measure absorbance, so it cannot give a quantitative Le Chatelier result.',
    ],
    viva: [
      {
        question: 'Why does adding more thiocyanate deepen the red colour?',
        answer:
          'Extra SCN⁻ is a reactant, so the equilibrium shifts forward to use it up, forming more blood-red [Fe(SCN)]²⁺ complex (Le Chatelier\'s principle).',
      },
      {
        question: 'What happens to the colour on dilution, and why?',
        answer:
          'The red colour becomes lighter. Dilution lowers the concentration of all species, and the equilibrium shifts towards the side with more dissolved particles as the system responds.',
      },
    ],
  },
};

export default labExtras;
