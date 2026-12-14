import { ChapterData } from '../types/chemistry';

export const WING_10_CHAPTERS: ChapterData[] = [
  {
    id: 'c10-ch1',
    classId: '10',
    wingLabel: 'WING II · CLASS X',
    chapterNumber: 1,
    title: 'Chemical Reactions and Equations',
    subtitle:
      'Law of conservation of mass, balancing equations, combination, thermal/electrolytic/photolytic decomposition, displacement, precipitation, redox, corrosion, and rancidity',
    accessionCode: 'ACC. X.01 · REACTION TAXONOMY',
    linkedSpecimenId: 'galvanic-cell',
    diagramType: 'redox-Types',
    curatorialLead:
      'Every balanced chemical equation is a rigorous conservation ledger of atoms. Whether magnesium burns with a dazzling white flame, quicklime hisses exothermically into slaked lime, or silver halides darken in sunlight, chemical change unfolds across five canonical CBSE Board reaction archetypes.',
    headerMeta: [
      'CBSE Board High-Yield',
      '5 Core Modules',
      '2 Visual Plates',
      'NCERT Activity Coverage',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    sections: [
      // =====================================================================
      // MODULE 01
      // =====================================================================
      {
        heading: '01. Chemical Equations & Balancing (Law of Conservation of Mass)',
        prose: [
          'A chemical reaction occurs whenever one or more original substances (reactants) rearrange their chemical bonds to form new substances (products) with distinct chemical identities and properties. In the laboratory, five classic macroscopic indicators confirm a chemical change: change in state, change in colour, evolution of a gas, change in temperature, and formation of an insoluble precipitate.',
          'A skeletal chemical equation lists the chemical formulae of reactants and products without equalising atom counts on both sides (for example, $\\text{Mg} + \\text{O}_2 \\rightarrow \\text{MgO}$). Because mass can neither be created nor destroyed in a chemical reaction, every skeletal equation must be balanced using stoichiometric coefficients (never by altering subscripts) and made informative by specifying physical states—$(s)$ solid, $(l)$ liquid, $(g)$ gas, and $(aq)$ aqueous solution—along with reaction conditions ($\\Delta$ for heat, sunlight, catalyst, or pressure such as $340\\text{ atm}$) above or below the reaction arrow.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · LAW OF CONSERVATION OF MASS',
            title: 'Why Every Chemical Equation Must Be Balanced',
            body: 'Mass can neither be created nor destroyed in a chemical reaction. Therefore, the total mass of the elements present in the products of a chemical reaction must equal the total mass of the elements present in the reactants—meaning the number of atoms of each element remains identical before and after the reaction.',
            equation:
              '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)',
            variableLegend: [
              { symbol: '(s),\\ (l),\\ (g)', meaning: 'Solid, liquid, and gaseous physical states' },
              { symbol: '(aq)', meaning: 'Aqueous solution dissolved in water' },
              { symbol: '\\Delta,\\ \\text{sunlight},\\ 340\\text{ atm}', meaning: 'Reaction conditions written on the arrow' },
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'BALANCED EQUATIONS & OBSERVATIONS · ACTIVITY 1.1 & ARROW CONDITIONS',
            items: [
              {
                label: 'NCERT Activity 1.1 — Burning of Magnesium Ribbon in Air',
                units: 'Dazzling White Flame',
                latex: '2\\text{Mg}(s) + \\text{O}_2(g) \\longrightarrow 2\\text{MgO}(s)',
                note: 'Observation: Cleaned magnesium ribbon burns with a dazzling white flame and changes into a white powdery ash of basic magnesium oxide ($\\text{MgO}$).',
              },
              {
                label: 'Industrial Synthesis Showing Pressure & Temperature Conditions',
                units: '340 atm Condition',
                latex: '\\text{CO}(g) + 2\\text{H}_2(g) \\xrightarrow{340\\text{ atm}} \\text{CH}_3\\text{OH}(l)',
                note: 'Reaction conditions such as temperature, pressure, sunlight, or catalysts are written explicitly above or below the arrow.',
              },
              {
                label: 'Photosynthesis — Sunlight & Chlorophyll Conditions',
                units: 'Endothermic · Plants',
                latex:
                  '6\\text{CO}_2(aq) + 12\\text{H}_2\\text{O}(l) \\xrightarrow[\\text{Chlorophyll}]{\\text{Sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6(aq) + 6\\text{O}_2(aq) + 6\\text{H}_2\\text{O}(l)',
                note: 'Classic NCERT example showing both physical states and dual conditions above/below the arrow.',
              },
            ],
          },
        ],
        miniCards: {
          heading: 'FIVE MACROSCOPIC INDICATORS OF A CHEMICAL REACTION',
          columns: 3,
          items: [
            {
              badge: 'INDICATOR 01',
              title: 'Change in State & Colour',
              body: 'Solid candle wax burns to gaseous $\\text{CO}_2$ and $\\text{H}_2\\text{O}$; blue $\\text{CuSO}_4(aq)$ turns pale green $\\text{FeSO}_4(aq)$ on dipping an iron nail.',
              highlight: 'Macroscopic visual confirmation',
            },
            {
              badge: 'INDICATOR 02',
              title: 'Evolution of Gas & Precipitate',
              body: 'Zinc granules in dilute $\\text{H}_2\\text{SO}_4$ evolve $\\text{H}_2(g)$ (Activity 1.3); mixing $\\text{Pb(NO}_3)_2$ and $\\text{KI}$ yields bright yellow $\\text{PbI}_2\\downarrow$ (Activity 1.2).',
              highlight: '$\\uparrow$ gas evolved · $\\downarrow$ insoluble ppt',
            },
            {
              badge: 'INDICATOR 03',
              title: 'Change in Temperature',
              body: 'Quicklime ($\\text{CaO}$) reacting with water heats up the beaker sharply (exothermic), whereas $\\text{Ba(OH)}_2 + \\text{NH}_4\\text{Cl}$ cools the flask (endothermic).',
              highlight: 'Heat liberated or absorbed',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · NCERT ACTIVITY 1.1 · 2 MARKS',
            question: 'Why is a magnesium ribbon cleaned by rubbing with sandpaper before burning it in air?',
            points: [
              'Magnesium is a reactive metal that slowly reacts with atmospheric oxygen and moisture/carbon dioxide to form a stable, protective surface coating of basic magnesium oxide / magnesium carbonate.',
              'Rubbing with sandpaper removes this passivating layer so that the fresh underlying magnesium metal comes into direct contact with oxygen and burns smoothly with a dazzling white flame.',
            ],
          },
        ],
      },

      // =====================================================================
      // MODULE 02
      // =====================================================================
      {
        heading: '02. Combination & Exothermic Reactions',
        prose: [
          'In a combination reaction, two or more reactants (elements or compounds) combine to form a single product ($A + B \\rightarrow AB$). Because new chemical bonds are formed, the majority of combination reactions release heat to the surroundings and are therefore exothermic.',
          'Three NCERT Board favourites anchor this module: the vigorous slaking of quicklime ($\\text{CaO}$, Activity 1.4), the slow carbonation of slaked lime on whitewashed walls to form a lustrous marble-like film of $\\text{CaCO}_3$, and cellular respiration—in which glucose undergoes slow oxidative breakdown inside living cells to liberate energy.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · COMBINATION & EXOTHERMIC',
            title: 'Combination Reaction vs. Exothermic Reaction',
            body: 'A reaction in which a single product is formed from two or more reactants is called a combination reaction. Reactions in which heat energy is released along with the formation of products are called exothermic chemical reactions (e.g., burning of natural gas, respiration, and decomposition of vegetable matter into compost).',
            equation:
              '\\text{CH}_4(g) + 2\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(g) + \\text{Heat}',
          },
        ],
        formulaCards: [
          {
            heading: 'BALANCED EQUATIONS & OBSERVATIONS · COMBINATION & EXOTHERMIC BOARD FAVOURITES',
            items: [
              {
                label: 'Slaking of Quicklime (NCERT Activity 1.4)',
                units: 'Vigorous · Highly Exothermic',
                latex: '\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}',
                note: 'Observation: Calcium oxide (quicklime) reacts vigorously with water with a hissing sound to form calcium hydroxide (slaked lime); the beaker becomes very hot to touch.',
              },
              {
                label: 'Whitewashing Walls — Shiny Marble-Like Finish',
                units: '2–3 Days Carbonation',
                latex: '\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\longrightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)',
                note: 'Observation: Aqueous slaked lime applied on walls reacts slowly with atmospheric $\\text{CO}_2$ to form a thin, shiny white layer of calcium carbonate ($\\text{CaCO}_3$, same formula as marble).',
              },
              {
                label: 'Cellular Respiration — Exothermic Biochemical Process',
                units: 'Releases Energy',
                latex:
                  '\\text{C}_6\\text{H}_{12}\\text{O}_6(aq) + 6\\text{O}_2(aq) \\longrightarrow 6\\text{CO}_2(aq) + 6\\text{H}_2\\text{O}(l) + \\text{Energy}',
                note: 'Glucose derived from digested carbohydrates combines with oxygen inside cells to liberate energy needed for life processes.',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why does a solution of slaked lime used for whitewashing give a shiny finish to walls only after 2 to 3 days?',
            points: [
              'Calcium hydroxide ($\\text{Ca(OH)}_2$) present in the freshly applied whitewash reacts slowly with carbon dioxide ($\\text{CO}_2$) in the air.',
              'Over 2–3 days, this reaction deposits a thin, lustrous layer of insoluble calcium carbonate ($\\text{CaCO}_3$, chemically identical to marble) on the wall surface: $\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)$.',
            ],
          },
        ],
      },

      // =====================================================================
      // MODULE 03
      // =====================================================================
      {
        heading: '03. Decomposition Reactions (Thermal, Electrolytic & Photolytic — Endothermic)',
        prose: [
          'A decomposition reaction is the exact opposite of a combination reaction: a single compound breaks down into two or more simpler substances ($AB \\rightarrow A + B$). Because breaking existing chemical bonds strictly requires energy input from the surroundings, all decomposition reactions are endothermic.',
          'Depending on the external form of energy supplied to break the reactant bonds, NCERT classifies decomposition into three Board-critical categories: Thermal decomposition (heat, $\\Delta$), Electrolytic decomposition (electric current), and Photolytic decomposition (sunlight, $h\\nu$). Memorising exact crystal colours, residue colours, and gas odours from Activities 1.5–1.8 is essential for scoring full marks in CBSE 3-mark and 4-mark questions.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · ENDOTHERMIC DECOMPOSITION',
            title: 'Decomposition Reactions Require Energy Input',
            body: 'A reaction in which a single reactant breaks down to give simpler products is called a decomposition reaction. Reactions in which energy is absorbed—in the form of heat, light, or electricity—to break down the reactants are known as endothermic reactions.',
          },
        ],
        tables: [
          {
            title: '3-Row Decomposition Master Table · Thermal vs. Electrolytic vs. Photolytic (NCERT Board Core)',
            columns: ['Type & Energy Source', 'NCERT Activity & Reactant', 'Balanced Chemical Equation', 'Key Colour / Gas Observation'],
            rows: [
              [
                'Thermal Decomposition (Heat, $\\Delta$)',
                'Activity 1.5: Ferrous sulphate ($\\text{FeSO}_4 \\cdot 7\\text{H}_2\\text{O}$); Activity 1.6: Lead nitrate; Limestone ($\\text{CaCO}_3$)',
                '$2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)$; $2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)$',
                'Pale green $\\text{FeSO}_4$ $\\rightarrow$ reddish-brown $\\text{Fe}_2\\text{O}_3$ + burning-sulphur smell; White $\\text{Pb(NO}_3)_2$ $\\rightarrow$ yellow $\\text{PbO}$ + brown $\\text{NO}_2$ fumes.',
              ],
              [
                'Electrolytic Decomposition (Electricity)',
                'Activity 1.7: Acidified water ($\\text{H}_2\\text{O}$ + few drops dil. $\\text{H}_2\\text{SO}_4$)',
                '$2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)$',
                '$2:1$ volume ratio — double volume of $\\text{H}_2$ (pop sound) at Cathode ($-$) compared to $\\text{O}_2$ (rekindles glowing splint) at Anode ($+$).',
              ],
              [
                'Photolytic Decomposition (Sunlight)',
                'Activity 1.8: Silver chloride ($\\text{AgCl}$) & Silver bromide ($\\text{AgBr}$)',
                '$2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)$; $2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)$',
                'White $\\text{AgCl}$ / pale yellow $\\text{AgBr}$ turns grey due to metallic $\\text{Ag}$; used in black-and-white photography.',
              ],
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'BALANCED EQUATIONS & OBSERVATIONS · ALL 5 DECOMPOSITION BOARD CLASSICS',
            items: [
              {
                label: 'Activity 1.5 — Thermal Decomposition of Ferrous Sulphate',
                units: 'Pale Green → Reddish-Brown',
                latex: '2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)',
                note: 'Hydrated green $\\text{FeSO}_4 \\cdot 7\\text{H}_2\\text{O}$ first loses water of crystallisation to become white anhydrous $\\text{FeSO}_4$, then decomposes into reddish-brown ferric oxide ($\\text{Fe}_2\\text{O}_3$) with the characteristic pungent smell of burning sulphur.',
              },
              {
                label: 'Activity 1.6 — Thermal Decomposition of Lead(II) Nitrate',
                units: 'White → Yellow + Brown Fumes',
                latex: '2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)',
                note: 'Observation: Decrepitation (crackling sound), yellow solid residue of lead(II) oxide ($\\text{PbO}$), and dense pungent reddish-brown fumes of nitrogen dioxide ($\\text{NO}_2$).',
              },
              {
                label: 'Thermal Decomposition of Limestone (Cement Manufacture)',
                units: 'Endothermic Calcination',
                latex: '\\text{CaCO}_3(s) \\xrightarrow{\\Delta} \\text{CaO}(s) + \\text{CO}_2(g)',
                note: 'Limestone decomposes on strong heating into quicklime ($\\text{CaO}$, used in cement) and carbon dioxide gas that turns lime water milky.',
              },
              {
                label: 'Activity 1.7 — Electrolytic Decomposition of Water',
                units: '2 : 1 Gas Volume Ratio',
                latex: '2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)',
                note: 'A few drops of dilute $\\text{H}_2\\text{SO}_4$ make pure water electrically conducting; $\\text{H}_2$ collects at the cathode ($-$) and $\\text{O}_2$ at the anode ($+$).',
              },
              {
                label: 'Activity 1.8 — Photolytic Decomposition of Silver Halides',
                units: 'White / Pale Yellow → Grey',
                latex:
                  '2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g) \\qquad \\text{and} \\qquad 2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)',
                note: 'Both reactions are endothermic photolytic decompositions used in black-and-white photography; hence $\\text{AgCl}$ and $\\text{AgBr}$ are stored in dark-coloured bottles.',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · ACTIVITY 1.7 & 1.8 · 2 MARKS',
            question: 'Why are a few drops of dilute sulphuric acid added to water during electrolysis, and why is $\\text{AgCl}$ stored in dark amber bottles?',
            points: [
              'Pure distilled water is a poor conductor of electricity due to extremely low ion concentration; adding a few drops of dilute $\\text{H}_2\\text{SO}_4$ supplies mobile ions ($\\text{H}^+$ and $\\text{SO}_4^{2-}$) to increase electrical conductivity.',
              'Silver chloride ($\\text{AgCl}$) undergoes photolytic decomposition in sunlight into grey silver metal and chlorine gas ($2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)$); dark-coloured bottles block light and prevent decomposition.',
            ],
          },
        ],
      },

      // =====================================================================
      // MODULE 04
      // =====================================================================
      {
        heading: '04. Displacement & Double Displacement (Precipitation) Reactions',
        prose: [
          'In a displacement reaction, a more reactive element displaces a less reactive element from its aqueous salt solution ($A + BC \\rightarrow AC + B$). Because iron, zinc, and lead sit above copper in the reactivity series, each readily displaces copper metal from blue copper(II) sulphate solution.',
          'In a double displacement reaction, two ionic compounds in aqueous solution mutually exchange their ions ($AB + CD \\rightarrow AD\\downarrow + CB$). Whenever one of the newly paired products is insoluble in water, it settles immediately as a solid precipitate—making it a precipitation reaction.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · PRECIPITATION REACTION',
            title: 'Double Displacement & Precipitation Reactions',
            body: 'Reactions in which there is an exchange of ions between the reactants are called double displacement reactions. Any reaction that produces an insoluble solid substance (a precipitate, indicated by $\\downarrow$ or $(s)$) separating out of solution is termed a precipitation reaction.',
          },
        ],
        formulaCards: [
          {
            heading: 'BALANCED EQUATIONS & OBSERVATIONS · ACTIVITIES 1.9, 1.10 & 1.2',
            items: [
              {
                label: 'Activity 1.9 — Iron Nail Dipped in Copper(II) Sulphate (Displacement)',
                units: 'Blue → Pale Green + Brown Coating',
                latex: '\\text{Fe}(s) + \\text{CuSO}_4(aq) \\longrightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)',
                note: 'Observation: The deep blue colour of $\\text{CuSO}_4(aq)$ fades to pale green $\\text{FeSO}_4(aq)$, and the grey iron nail develops a reddish-brown deposit of displaced copper metal. Zinc ($\\text{Zn}$) and Lead ($\\text{Pb}$) displace copper similarly.',
              },
              {
                label: 'Activity 1.10 — Sodium Sulphate + Barium Chloride (Precipitation)',
                units: 'White Precipitate (BaSO₄↓)',
                latex: '\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\longrightarrow \\text{BaSO}_4(s)\\downarrow + 2\\text{NaCl}(aq)',
                note: 'Observation: Mixing two colourless aqueous solutions instantaneously forms an insoluble white precipitate of barium sulphate ($\\text{BaSO}_4\\downarrow$) via exchange of $\\text{Ba}^{2+}$ and $\\text{SO}_4^{2-}$ ions.',
              },
              {
                label: 'Activity 1.2 — Lead(II) Nitrate + Potassium Iodide (Precipitation)',
                units: 'Bright Yellow Precipitate (PbI₂↓)',
                latex: '\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\longrightarrow \\text{PbI}_2(s)\\downarrow + 2\\text{KNO}_3(aq)',
                note: 'Observation: Two colourless aqueous solutions immediately produce a brilliant yellow precipitate of lead(II) iodide ($\\text{PbI}_2\\downarrow$).',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'Displacement vs. Double Displacement Reactions (3-Mark CBSE Comparison)',
            columns: ['Feature', 'Single Displacement Reaction', 'Double Displacement Reaction'],
            rows: [
              [
                'General Pattern',
                '$A + BC \\longrightarrow AC + B$',
                '$AB + CD \\longrightarrow AD\\downarrow + CB$',
              ],
              [
                'Mechanism',
                'A more reactive element replaces a less reactive element from its salt solution.',
                'Mutual exchange of cations and anions between two aqueous ionic compounds.',
              ],
              [
                'Rate & Observation',
                'Usually slower; gradual colour fading and metallic deposit on surface.',
                'Usually instantaneous ionic reaction; often yields an insoluble precipitate ($\\downarrow$).',
              ],
              [
                'NCERT Benchmark',
                '$\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)$',
                '$\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\rightarrow \\text{BaSO}_4(s)\\downarrow + 2\\text{NaCl}(aq)$',
              ],
            ],
          },
        ],
      },

      // =====================================================================
      // MODULE 05
      // =====================================================================
      {
        heading: '05. Oxidation, Reduction (Redox), Corrosion & Rancidity',
        prose: [
          'If a substance gains oxygen or loses hydrogen during a reaction, it is said to be oxidised; if a substance loses oxygen or gains hydrogen, it is said to be reduced. Whenever one reactant is oxidised while another is simultaneously reduced in the same reaction, the process is called an oxidation–reduction (redox) reaction.',
          'Oxidation also drives two major everyday phenomena tested frequently in CBSE Class X Boards: Corrosion—the slow destructive attack of air, moisture, or acids on exposed metal surfaces—and Rancidity—the aerial oxidation of fats and oils in food that ruins taste and odour.',
        ],
        tables: [
          {
            title: 'Oxidation vs. Reduction · Classical & Electronic Definitions',
            columns: ['Criterion', 'Oxidation', 'Reduction'],
            rows: [
              ['Oxygen Transfer', 'Gain of oxygen ($+\\text{O}$)', 'Loss of oxygen ($-\\text{O}$)'],
              ['Hydrogen Transfer', 'Loss of hydrogen ($-\\text{H}$)', 'Gain of hydrogen ($+\\text{H}$)'],
              ['Electron Transfer', 'Loss of electrons (OIL)', 'Gain of electrons (RIG)'],
              ['Role as Redox Agent', 'Substance oxidised acts as the Reducing Agent (RA)', 'Substance reduced acts as the Oxidising Agent (OA)'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'The #1 Class X Redox Exam Trap: Substance Reduced = Oxidising Agent!',
            warning:
              'Students routinely invert oxidising and reducing agents or pick species from the product (RHS) side. Remember the Board rule: BOTH the Oxidising Agent and the Reducing Agent are ALWAYS chosen from the REACTANT (LHS) side. The reactant that gets REDUCED supplies oxygen (or accepts electrons) to oxidise the partner—so it is the Oxidising Agent. The reactant that gets OXIDISED removes oxygen (or donates electrons) to reduce the partner—so it is the Reducing Agent.',
            equations: [
              {
                label: 'Quick Mental Check on Copper(II) Oxide + Hydrogen (Activity 1.11)',
                latex:
                  '\\underbrace{\\text{CuO}(s)}_{\\text{Reduced } \\Rightarrow \\text{ Oxidising Agent}} + \\underbrace{\\text{H}_2(g)}_{\\text{Oxidised } \\Rightarrow \\text{ Reducing Agent}} \\xrightarrow{\\Delta} \\text{Cu}(s) + \\text{H}_2\\text{O}(g)',
              },
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'CLASSIC NCERT REDOX EQUATIONS · ALL 4 ROLES IDENTIFIED',
            items: [
              {
                label: 'Activity 1.11 — Reduction of Black Copper(II) Oxide by Hydrogen',
                units: 'Black CuO → Reddish-Brown Cu',
                latex: '\\text{CuO}(s) + \\text{H}_2(g) \\xrightarrow{\\Delta} \\text{Cu}(s) + \\text{H}_2\\text{O}(g)',
                note: 'Substance Oxidised: $\\text{H}_2$ | Substance Reduced: $\\text{CuO}$ | Oxidising Agent (OA): $\\text{CuO}$ | Reducing Agent (RA): $\\text{H}_2$.',
              },
              {
                label: 'Manganese(IV) Oxide + Concentrated Hydrochloric Acid',
                units: 'Greenish-Yellow Cl₂(g)',
                latex: '\\text{MnO}_2(s) + 4\\text{HCl}(aq) \\longrightarrow \\text{MnCl}_2(aq) + 2\\text{H}_2\\text{O}(l) + \\text{Cl}_2(g)',
                note: 'Substance Oxidised: $\\text{HCl}$ (to $\\text{Cl}_2$, loss of H) | Substance Reduced: $\\text{MnO}_2$ (to $\\text{MnCl}_2$, loss of O) | Oxidising Agent (OA): $\\text{MnO}_2$ | Reducing Agent (RA): $\\text{HCl}$.',
              },
              {
                label: 'Smelting Reduction of Zinc Oxide with Carbon',
                units: 'Metallurgical Redox',
                latex: '\\text{ZnO}(s) + \\text{C}(s) \\xrightarrow{\\Delta} \\text{Zn}(s) + \\text{CO}(g)',
                note: 'Substance Oxidised: $\\text{C}$ (to $\\text{CO}$) | Substance Reduced: $\\text{ZnO}$ (to $\\text{Zn}$) | Oxidising Agent (OA): $\\text{ZnO}$ | Reducing Agent (RA): $\\text{C}$.',
              },
            ],
          },
        ],
        miniCards: {
          heading: 'EVERYDAY OXIDATION · CORROSION & RANCIDITY (CBSE 2–3 MARK CARDS)',
          columns: 2,
          items: [
            {
              badge: 'CORROSION · IRON',
              title: 'Rusting of Iron ($\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$)',
              body: 'Exposed iron reacts slowly with moist air to form flaky reddish-brown hydrated ferric oxide (rust), weakening bridges, railings, and car bodies. Prevented by painting, oiling, galvanisation (zinc coating), or alloying.',
              highlight: 'Reddish-brown rust: $\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$',
            },
            {
              badge: 'CORROSION · SILVER & COPPER',
              title: 'Tarnishing of Silver & Patina on Copper',
              body: 'Silver articles develop a black coating of silver sulphide ($\\text{Ag}_2\\text{S}$) upon reacting with atmospheric $\\text{H}_2\\text{S}$. Copper develops a dull green coating of basic copper carbonate ($\\text{CuCO}_3 \\cdot \\text{Cu(OH)}_2$) in moist $\\text{CO}_2$.',
              highlight: 'Black $\\text{Ag}_2\\text{S}$ on Ag · Green $\\text{CuCO}_3 \\cdot \\text{Cu(OH)}_2$ on Cu',
            },
            {
              badge: 'RANCIDITY · CAUSE',
              title: 'Aerial Oxidation of Fats & Oils',
              body: 'When oil- and fat-containing foods are left exposed to air, unsaturated fats oxidise into foul-smelling volatile compounds—causing unpleasant smell and taste known as rancidity.',
              highlight: 'Oxidation of lipids $\\implies$ off-odour & stale taste',
            },
            {
              badge: 'RANCIDITY · PREVENTION',
              title: 'Nitrogen Flushing & Antioxidants',
              body: 'Prevented by adding chemical antioxidants (BHA/BHT), storing food in airtight containers, refrigerating to slow oxidation, and flushing chip packets with unreactive Nitrogen ($\\text{N}_2$) gas to displace oxygen.',
              highlight: 'Inert $\\text{N}_2$ gas displaces $\\text{O}_2$ in snack bags',
            },
          ],
        },
      },
    ],
    examKeywords: [
      'Law of Conservation of Mass',
      'skeletal chemical equation',
      'dazzling white flame',
      'protective surface coating',
      'combination reaction',
      'exothermic',
      'quicklime',
      'slaked lime',
      'Ca(OH)₂',
      'CaCO₃',
      'shiny white layer',
      'respiration',
      'decomposition reaction',
      'endothermic',
      'Thermal decomposition',
      'Electrolytic decomposition',
      'Photolytic decomposition',
      'pale green',
      'reddish-brown',
      'burning sulphur',
      'brown fumes',
      'black-and-white photography',
      '2:1 volume ratio',
      'displacement reaction',
      'double displacement',
      'precipitation reaction',
      'white precipitate',
      'bright yellow precipitate',
      'oxidised',
      'reduced',
      'Oxidising Agent',
      'Reducing Agent',
      'redox',
      'Corrosion',
      'hydrated ferric oxide',
      'basic copper carbonate',
      'silver sulphide',
      'Rancidity',
      'Nitrogen',
      'antioxidants',
    ],
    inquiryFlipCards: [
      {
        id: 'c10-1-why1',
        promptNumber: 'BOARD INQUIRY 01',
        contextTag: 'Photolytic Decomposition',
        question: 'Why are silver chloride ($\\text{AgCl}$) and silver bromide ($\\text{AgBr}$) always stored in dark-coloured bottles?',
        answer:
          'In the presence of sunlight, $\\text{AgCl}$ and $\\text{AgBr}$ undergo photolytic decomposition into grey silver metal and halogen gas ($2\\text{AgCl}(s) \\rightarrow 2\\text{Ag}(s) + \\text{Cl}_2(g)$). Dark amber/black bottles block light and prevent this decomposition.',
        cbseKeywords: 'Sunlight · Photolytic decomposition · Grey Ag metal · 2AgCl → 2Ag + Cl₂',
      },
      {
        id: 'c10-1-why2',
        promptNumber: 'BOARD INQUIRY 02',
        contextTag: 'Combination & Whitewashing',
        question: 'Why do newly whitewashed walls develop a shiny marble-like finish only two to three days after painting?',
        answer:
          'Slaked lime $\\text{Ca(OH)}_2(aq)$ applied on walls reacts slowly with atmospheric $\\text{CO}_2$ to form a thin, lustrous layer of calcium carbonate: $\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)$.',
        cbseKeywords: 'Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l) · Shiny finish',
      },
      {
        id: 'c10-1-why3',
        promptNumber: 'BOARD INQUIRY 03',
        contextTag: 'Rancidity Prevention',
        question: 'Why do snack manufacturers flush potato chip bags with nitrogen ($\\text{N}_2$) gas before sealing?',
        answer:
          'Nitrogen is an inert, unreactive antioxidant gas that displaces oxygen inside the packet, preventing aerial oxidation of oils and fats (rancidity) that otherwise ruins taste and odour.',
        cbseKeywords: 'Inert N₂ gas · Prevents oxidation of fats/oils · Stops rancidity',
      },
    ],
    contrastComparisons: [
      {
        id: 'c10-1-con1',
        leftTitle: 'Oxidation & Reducing Agent',
        rightTitle: 'Reduction & Oxidising Agent',
        leftPoints: [
          'Oxidation = gain of oxygen OR loss of hydrogen / electrons.',
          'The substance that gets OXIDISED supplies electrons/H or takes O, so it acts as the REDUCING AGENT.',
          'In $\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}$: $\\text{H}_2$ is oxidised to $\\text{H}_2\\text{O}$ $\\rightarrow$ $\\text{H}_2$ is the reducing agent.',
        ],
        rightPoints: [
          'Reduction = loss of oxygen OR gain of hydrogen / electrons.',
          'The substance that gets REDUCED supplies O or removes H, so it acts as the OXIDISING AGENT.',
          'In $\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}$: $\\text{CuO}$ is reduced to $\\text{Cu}$ $\\rightarrow$ $\\text{CuO}$ is the oxidising agent.',
        ],
        examTakeaway:
          'CBSE Board Rule: BOTH oxidising and reducing agents are ALWAYS chosen from the REACTANT (LHS) side — never from products!',
      },
    ],
    masteryCheck: [
      {
        id: 'c10-1-mc1',
        category: 'Assertion–Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R) and select the correct CBSE Board option.',
        assertion: 'Thermal decomposition of white lead(II) nitrate crystals produces pungent reddish-brown fumes.',
        reason: 'Lead(II) nitrate decomposes on heating to form yellow PbO(s), oxygen gas, and brown nitrogen dioxide (NO₂) gas.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: [
          'Heating 2Pb(NO₃)₂(s) produces yellow solid PbO, reddish-brown NO₂(g) fumes, and colourless O₂(g).',
          'Both statements are accurate and R directly explains the brown fumes observed in A.',
        ],
        equationLatex: '2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)',
      },
      {
        id: 'c10-1-mc2',
        category: 'Case-Based',
        caseContext:
          'NCERT Activity 1.5: A student gently heats pale green crystals of ferrous sulphate (FeSO₄·7H₂O) in a dry boiling tube. First the crystals lose water and turn white, then turn reddish-brown while emitting a sharp odour of burning sulphur.',
        prompt: 'Identify the reddish-brown solid residue and the two gases responsible for the burning-sulphur odour.',
        options: [
          'FeO(s) with H₂S(g) and O₂(g)',
          'Fe₂O₃(s) with SO₂(g) and SO₃(g)',
          'Fe₃O₄(s) with SO₂(g) and H₂(g)',
          'Fe(OH)₃(s) with NO₂(g) and SO₃(g)',
        ],
        correctIndex: 1,
        explanation: [
          'Hydrated FeSO₄·7H₂O first dehydrates to white anhydrous FeSO₄, then thermally decomposes into reddish-brown ferric oxide (Fe₂O₃) plus pungent SO₂ and SO₃ gases.',
        ],
        equationLatex: '2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)',
      },
      {
        id: 'c10-1-mc3',
        category: 'Formula / Numerical',
        prompt: 'In the balanced redox equation MnO₂(s) + x HCl(aq) → MnCl₂(aq) + y H₂O(l) + Cl₂(g), identify coefficients (x, y) and the oxidising agent.',
        options: [
          'x = 2, y = 1; Oxidising agent = HCl',
          'x = 4, y = 2; Oxidising agent = MnO₂',
          'x = 4, y = 2; Oxidising agent = HCl',
          'x = 2, y = 2; Oxidising agent = MnCl₂',
        ],
        correctIndex: 1,
        explanation: [
          'Balancing O and Cl gives MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂ (so x = 4, y = 2).',
          'MnO₂ loses oxygen to become MnCl₂ (reduced), so MnO₂ is the oxidising agent.',
        ],
        equationLatex: '\\text{MnO}_2(s) + 4\\text{HCl}(aq) \\longrightarrow \\text{MnCl}_2(aq) + 2\\text{H}_2\\text{O}(l) + \\text{Cl}_2(g)',
      },
      {
        id: 'c10-1-mc4',
        category: 'Conceptual',
        prompt: 'Mixing colourless aqueous solutions of potassium iodide (KI) and lead(II) nitrate [Pb(NO₃)₂] immediately yields which visual observation?',
        options: [
          'White precipitate of KNO₃',
          'Bright yellow precipitate of Lead(II) iodide (PbI₂)',
          'Blue precipitate of Pb(OH)₂',
          'Vigorous evolution of brown NO₂ gas',
        ],
        correctIndex: 1,
        explanation: [
          'Double displacement precipitation reaction: Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s, yellow ↓) + 2KNO₃(aq).',
        ],
        equationLatex: '\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\longrightarrow \\text{PbI}_2(s)\\downarrow + 2\\text{KNO}_3(aq)',
      },
      {
        id: 'c10-1-mc5',
        category: 'Conceptual',
        prompt: 'Which of the following processes is strictly ENDOTHERMIC in nature?',
        options: [
          'Slaking of quicklime (CaO + H₂O)',
          'Cellular respiration of glucose',
          'Decomposition of vegetable matter into compost',
          'Electrolysis of acidified water into H₂ and O₂',
        ],
        correctIndex: 3,
        explanation: [
          'Slaking of lime, respiration, and composting are all classic NCERT exothermic reactions; electrolysis of water absorbs electrical energy (endothermic).',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE CLASS X BOARD REVISION SHEET · CH. 1',
      tabLabel: 'Short Notes (CBSE Board)',
      boardStyle: true,
      snapshot: [
        'Balanced chemical equations satisfy the Law of Conservation of Mass and specify physical states $(s)$, $(l)$, $(g)$, $(aq)$ plus reaction conditions above the arrow.',
        'Reactions fall into five Board archetypes: Combination, Decomposition (Thermal, Electrolytic, Photolytic), Displacement, Double Displacement (Precipitation), and Redox.',
        'Energy flow classifies reactions into Exothermic (slaking lime, respiration, burning natural gas) and Endothermic (all decomposition reactions).',
        'Everyday redox effects include Corrosion (rusting of $\\text{Fe}$, green basic copper carbonate on $\\text{Cu}$, black $\\text{Ag}_2\\text{S}$ tarnish on $\\text{Ag}$) and Rancidity of fatty foods.',
      ],
      definitions: [],
      formulas: [
        {
          label: 'Thermal Decomposition of Lead(II) Nitrate',
          latex: '2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)',
          observableChange: 'White crystals $\\rightarrow$ yellow $\\text{PbO}$ residue + reddish-brown $\\text{NO}_2$ fumes.',
        },
        {
          label: 'Thermal Decomposition of Ferrous Sulphate',
          latex: '2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)',
          observableChange: 'Pale green crystals $\\rightarrow$ reddish-brown $\\text{Fe}_2\\text{O}_3$ solid + odour of burning sulphur.',
        },
        {
          label: 'Photolytic Decomposition of Silver Halides',
          latex:
            '2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g) \\quad | \\quad 2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)',
          observableChange: 'White $\\text{AgCl}$ / pale yellow $\\text{AgBr}$ turns grey in sunlight (black-and-white photography).',
        },
        {
          label: 'Double Displacement Precipitation ($\\text{BaSO}_4$ & $\\text{PbI}_2$)',
          latex: '\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\longrightarrow \\text{BaSO}_4(s)\\downarrow + 2\\text{NaCl}(aq)',
          observableChange: 'Instant insoluble white precipitate of $\\text{BaSO}_4$ (for $\\text{KI} + \\text{Pb(NO}_3)_2$ $\\rightarrow$ bright yellow $\\text{PbI}_2\\downarrow$).',
        },
        {
          label: 'Canonical Redox Equations ($\\text{CuO} + \\text{H}_2$ & $\\text{MnO}_2 + \\text{HCl}$)',
          latex:
            '\\text{CuO}(s) + \\text{H}_2(g) \\xrightarrow{\\Delta} \\text{Cu}(s) + \\text{H}_2\\text{O}(g) \\quad | \\quad \\text{MnO}_2(s) + 4\\text{HCl}(aq) \\longrightarrow \\text{MnCl}_2(aq) + 2\\text{H}_2\\text{O}(l) + \\text{Cl}_2(g)',
          observableChange: 'Black $\\text{CuO}$ turns reddish-brown metallic $\\text{Cu}$ on passing $\\text{H}_2$ gas.',
        },
      ],
      ncertActivities: [
        {
          activityNumber: 'ACTIVITY 1.1',
          title: 'Burning Cleaned Magnesium Ribbon',
          observation:
            'Burns with a dazzling white flame leaving white powdery ash of $\\text{MgO}(s)$. Sandpaper removes passivating $\\text{MgO}/\\text{MgCO}_3$ film.',
          latex: '2\\text{Mg}(s) + \\text{O}_2(g) \\longrightarrow 2\\text{MgO}(s)',
        },
        {
          activityNumber: 'ACTIVITY 1.4',
          title: 'Slaking of Quicklime (Calcium Oxide)',
          observation:
            'Beaker becomes noticeably hot (vigorous exothermic combination) producing aqueous slaked lime $\\text{Ca(OH)}_2$.',
          latex: '\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}',
        },
        {
          activityNumber: 'ACTIVITY 1.7',
          title: 'Electrolysis of Acidified Water',
          observation:
            'Volume of $\\text{H}_2$ gas at cathode ($-$) is double the volume of $\\text{O}_2$ gas at anode ($+$); $\\text{H}_2$ burns with a pop sound, $\\text{O}_2$ rekindles a glowing splint.',
          latex: '2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)',
        },
        {
          activityNumber: 'ACTIVITY 1.11',
          title: 'Heating Brown Copper Powder in China Dish',
          observation:
            'Reddish-brown copper turns coated with black copper(II) oxide ($\\text{CuO}$) due to aerial oxidation; passing $\\text{H}_2$ reverses it back to brown $\\text{Cu}$.',
          latex: '2\\text{Cu}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{CuO}(s)',
        },
      ],
      comparisonTable: {
        title: 'Thermal vs. Electrolytic vs. Photolytic Decomposition (3-Mark Board Comparison)',
        columns: ['Decomposition Type', 'Energy Source', 'Canonical NCERT Equation', 'Key Visual Observation'],
        rows: [
          ['Thermal', 'Heat ($\\Delta$)', '$\\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)$', 'Quicklime + $\\text{CO}_2$ turns lime water milky'],
          ['Electrolytic', 'Electric Current', '$2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{H}_2(g) + \\text{O}_2(g)$', '$2:1$ gas volume ratio (Cathode $\\text{H}_2$ : Anode $\\text{O}_2$)'],
          ['Photolytic', 'Sunlight ($h\\nu$)', '$2\\text{AgCl}(s) \\rightarrow 2\\text{Ag}(s) + \\text{Cl}_2(g)$', 'White $\\text{AgCl}$ turns grey on sun exposure'],
        ],
      },
      examPointers: [
        {
          title: 'Always Write Physical States & Arrow Conditions for Full Marks',
          detail:
            'CBSE marking schemes deduct 0.5 marks if "Sunlight", "$\\Delta$ (Heat)", or "$(s)/(aq)$" are omitted in photolytic, thermal, or precipitation equations.',
        },
        {
          title: 'Never Alter Subscripts While Balancing',
          detail:
            'Only adjust stoichiometric coefficients in front of formulas (e.g., $2\\text{H}_2\\text{O}$, never $\\text{H}_2\\text{O}_2$); changing subscripts alters the chemical identity of the substance.',
        },
        {
          title: 'Exact Tarnish & Corrosion Formulas',
          detail:
            'Silver turns black due to $\\text{Ag}_2\\text{S}$ (silver sulphide); Copper develops a green coating of basic copper carbonate ($\\text{CuCO}_3 \\cdot \\text{Cu(OH)}_2$); Iron forms reddish-brown hydrated ferric oxide ($\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c10-1-q1',
        questionNumber: 'NCERT INTEXT 1.1 · Burning Magnesium Ribbon',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why should a magnesium ribbon be cleaned before burning in air?',
        solutionSteps: [
          'Magnesium is a reactive metal that slowly reacts with atmospheric oxygen and carbon dioxide/moisture to form a stable protective layer of basic magnesium oxide / carbonate on its surface.',
          'This passivating layer prevents the underlying magnesium metal from burning easily.',
          'Rubbing the ribbon with sandpaper removes this protective oxide/carbonate coating so that pure magnesium reacts directly with oxygen and burns with a dazzling white flame.',
        ],
        equation: '2\\text{Mg}(s) + \\text{O}_2(g) \\longrightarrow 2\\text{MgO}(s)',
      },
      {
        id: 'c10-1-q2',
        questionNumber: 'NCERT INTEXT 1.4 · Substance X Used for Whitewashing',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'A solution of a substance “X” is used for whitewashing. (i) Name the substance “X” and write its formula. (ii) Write the reaction of the substance “X” named in (i) above with water.',
        solutionSteps: [
          '(i) The substance “X” used for preparing whitewash is Calcium oxide (commonly called Quicklime). Its chemical formula is $\\text{CaO}$.',
          '(ii) When calcium oxide reacts vigorously with water, it forms aqueous calcium hydroxide (slaked lime) with the liberation of a large amount of heat (exothermic combination reaction).',
          'Note for Board Value Points: Aqueous $\\text{Ca(OH)}_2$ subsequently reacts slowly with atmospheric $\\text{CO}_2$ over 2–3 days to form a shiny white layer of $\\text{CaCO}_3(s)$ on walls.',
        ],
        equation: '\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}',
      },
      {
        id: 'c10-1-q3',
        questionNumber: 'NCERT INTEXT 1.5 · 2:1 Gas Volume in Electrolysis of Water',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Why is the amount of gas collected in one of the test tubes in Activity 1.7 (Electrolysis of water) double of the amount collected in the other? Name this gas.',
        solutionSteps: [
          'Water ($\\text{H}_2\\text{O}$) consists of hydrogen and oxygen combined in a fixed $2:1$ atomic (and molar) ratio.',
          'During electrolytic decomposition, $2\\text{ mol}$ of water decompose to yield $2\\text{ mol}$ of hydrogen gas ($\\text{H}_2$) at the cathode ($-$) and $1\\text{ mol}$ of oxygen gas ($\\text{O}_2$) at the anode ($+$).',
          'Since equal moles of gases occupy equal volumes under identical temperature and pressure, the volume of gas collected at the cathode is exactly double the volume at the anode. The gas collected in double volume is Hydrogen ($\\text{H}_2$).',
        ],
        equation: '2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g)\\;(\\text{2 Vol, Cathode}) + \\text{O}_2(g)\\;(\\text{1 Vol, Anode})',
      },
      {
        id: 'c10-1-q4',
        questionNumber: 'NCERT INTEXT 1.6 · Iron Nail in Copper Sulphate Solution',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why does the colour of copper sulphate solution change when an iron nail is dipped in it?',
        solutionSteps: [
          'Iron ($\\text{Fe}$) is more reactive than copper ($\\text{Cu}$) in the metal reactivity series.',
          'When an iron nail is dipped into blue aqueous copper(II) sulphate ($\\text{CuSO}_4$), iron displaces copper from its salt solution to form pale green ferrous sulphate ($\\text{FeSO}_4$) solution.',
          'As a result, the blue colour of $\\text{CuSO}_4(aq)$ gradually fades to pale green, and displaced copper deposits as a brownish coating on the iron nail.',
        ],
        equation: '\\text{Fe}(s) + \\text{CuSO}_4(aq)\\;(\\text{Blue}) \\longrightarrow \\text{FeSO}_4(aq)\\;(\\text{Pale Green}) + \\text{Cu}(s)\\;(\\text{Brown})',
      },
      {
        id: 'c10-1-q5',
        questionNumber: 'NCERT EXERCISE 1.6 · Step-by-Step Balancing (All 4 Equations)',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Balance the following four chemical equations: (a) $\\text{HNO}_3 + \\text{Ca(OH)}_2 \\rightarrow \\text{Ca(NO}_3)_2 + \\text{H}_2\\text{O}$, (b) $\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + \\text{H}_2\\text{O}$, (c) $\\text{NaCl} + \\text{AgNO}_3 \\rightarrow \\text{AgCl} + \\text{NaNO}_3$, (d) $\\text{BaCl}_2 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{BaSO}_4 + \\text{HCl}$.',
        solutionSteps: [
          '(a) Count $\\text{NO}_3^-$ ions: RHS has $2\\ \\text{NO}_3^-$ in $\\text{Ca(NO}_3)_2$, so place coefficient $2$ before $\\text{HNO}_3$; total H on LHS becomes $2 + 2 = 4$, so place $2$ before $\\text{H}_2\\text{O}$: $2\\text{HNO}_3(aq) + \\text{Ca(OH)}_2(aq) \\rightarrow \\text{Ca(NO}_3)_2(aq) + 2\\text{H}_2\\text{O}(l)$.',
          '(b) Count $\\text{Na}$ atoms: RHS has $2\\ \\text{Na}$ in $\\text{Na}_2\\text{SO}_4$, so place $2$ before $\\text{NaOH}$; total H on LHS becomes $2 + 2 = 4$, so place $2$ before $\\text{H}_2\\text{O}$: $2\\text{NaOH}(aq) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{Na}_2\\text{SO}_4(aq) + 2\\text{H}_2\\text{O}(l)$.',
          '(c) Atom count check: $\\text{Na} = 1$, $\\text{Cl} = 1$, $\\text{Ag} = 1$, $\\text{NO}_3 = 1$ on both sides — already balanced: $\\text{NaCl}(aq) + \\text{AgNO}_3(aq) \\rightarrow \\text{AgCl}(s)\\downarrow + \\text{NaNO}_3(aq)$.',
          '(d) Count $\\text{Cl}$ and $\\text{H}$: LHS has $2\\ \\text{Cl}$ (in $\\text{BaCl}_2$) and $2\\ \\text{H}$ (in $\\text{H}_2\\text{SO}_4$), so place $2$ before $\\text{HCl}$: $\\text{BaCl}_2(aq) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{BaSO}_4(s)\\downarrow + 2\\text{HCl}(aq)$.',
        ],
        equation:
          '(a)\\;2\\text{HNO}_3 + \\text{Ca(OH)}_2 \\rightarrow \\text{Ca(NO}_3)_2 + 2\\text{H}_2\\text{O} \\quad | \\quad (b)\\;2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}',
      },
      {
        id: 'c10-1-q6',
        questionNumber: 'NCERT EXERCISE 1.10 · Why Is Respiration Exothermic?',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why is respiration considered an exothermic reaction? Explain with a balanced chemical equation.',
        solutionSteps: [
          'During digestion, complex carbohydrates in food (rice, potatoes, bread) are broken down into simpler glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$).',
          'Inside body cells, this glucose combines with inhaled oxygen during respiration to produce carbon dioxide, water, and a large amount of energy required to sustain life processes.',
          'Because energy is released into the system along with the products, respiration is classified as an exothermic reaction.',
        ],
        equation: '\\text{C}_6\\text{H}_{12}\\text{O}_6(aq) + 6\\text{O}_2(aq) \\longrightarrow 6\\text{CO}_2(aq) + 6\\text{H}_2\\text{O}(l) + \\text{Energy}',
      },
      {
        id: 'c10-1-q7',
        questionNumber: 'NCERT EXERCISE 1.11 & 1.12 · Decomposition vs. Combination & Energy Forms',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Why are decomposition reactions called the opposite of combination reactions? Write one equation each for decomposition reactions where energy is supplied in the form of heat, light, and electricity.',
        solutionSteps: [
          'In a combination reaction, two or more substances unite to form a single product ($A + B \\rightarrow AB$, usually releasing heat), whereas in a decomposition reaction a single reactant breaks down into two or more simpler substances ($AB \\rightarrow A + B$, always absorbing energy). Thus they are exact chemical opposites.',
          'Heat (Thermal Decomposition): $\\text{CaCO}_3(s) \\xrightarrow{\\Delta} \\text{CaO}(s) + \\text{CO}_2(g)$.',
          'Light (Photolytic Decomposition): $2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)$.',
          'Electricity (Electrolytic Decomposition): $2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)$.',
        ],
        equation:
          '\\text{CaCO}_3(s) \\xrightarrow{\\Delta} \\text{CaO}(s) + \\text{CO}_2(g) \\quad | \\quad 2\\text{AgCl}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Cl}_2(g)',
      },
      {
        id: 'c10-1-q8',
        questionNumber: 'NCERT EXERCISE 1.17 & 1.19 · Brown Element X & Nitrogen Flushing',
        badgeTag: '★ CBSE Most Repeated',
        question:
          '(a) A shiny brown-coloured element “X” on heating in air becomes black in colour. Name the element “X” and the black-coloured compound formed. (b) Why are oil and fat containing food items flushed with nitrogen?',
        solutionSteps: [
          '(a) The shiny brown element “X” is Copper ($\\text{Cu}$). On heating in air, copper undergoes oxidation by atmospheric oxygen to form black Copper(II) oxide ($\\text{CuO}$): $2\\text{Cu}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{CuO}(s)$.',
          '(b) Oil and fat containing food items get oxidised on exposure to atmospheric oxygen, turning rancid with unpleasant smell and taste.',
          'Nitrogen ($\\text{N}_2$) is a chemically unreactive (inert) gas; flushing chip packets with nitrogen displaces oxygen inside the bag and prevents aerial oxidation (rancidity), keeping food fresh.',
        ],
        equation: '2\\text{Cu}(s)\\;(\\text{Shiny Brown}) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{CuO}(s)\\;(\\text{Black})',
      },
    ],
    competencyQuestions: [
      {
        id: 'c10-1-cbq1',
        code: 'CBSE BOARD · ASSERTION–REASON 01',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Newly whitewashed walls appear dull initially but develop a shiny, marble-like white finish after two to three days. Reason (R): Aqueous calcium hydroxide applied on walls reacts slowly with atmospheric carbon dioxide to form a thin layer of calcium carbonate ($\\text{CaCO}_3$).',
        question:
          'Choose the correct CBSE Board option: (a) Both A and R are true, and R is the correct explanation of A; (b) Both A and R are true, but R is not the correct explanation of A; (c) A is true, but R is false; (d) A is false, but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Whitewash ($\\text{Ca(OH)}_2(aq)$) dries and gains sheen only after 2–3 days.',
          'Reason (R) is TRUE and directly explains A: $\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)$ deposits lustrous calcium carbonate (chemically identical to marble).',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
        equation: '\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\longrightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)',
      },
      {
        id: 'c10-1-cbq2',
        code: 'CBSE BOARD · ASSERTION–REASON 02',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Silver bromide ($\\text{AgBr}$) is stored in dark amber glass bottles in chemistry laboratories. Reason (R): Silver bromide undergoes an exothermic combination reaction in the presence of sunlight.',
        question:
          'Choose the correct CBSE Board option: (a) Both A and R are true, and R is the correct explanation of A; (b) Both A and R are true, but R is not the correct explanation of A; (c) A is true, but R is false; (d) A is false, but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Dark bottles shield $\\text{AgBr}$ from sunlight.',
          'Reason (R) is FALSE: $\\text{AgBr}$ undergoes an ENDOTHERMIC photolytic DECOMPOSITION (not an exothermic combination) in sunlight: $2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)$.',
        ],
        finalAnswer: '(c) A is true, but R is false.',
        equation: '2\\text{AgBr}(s) \\xrightarrow{\\text{Sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)',
      },
      {
        id: 'c10-1-cbq3',
        code: 'CBSE BOARD · ACTIVITY & PRECIPITATION (ACTIVITIES 1.2 & 1.10)',
        questionType: 'Activity / Colour-Change',
        marks: 3,
        scenario:
          'A Class X student performs two mixing experiments in separate test tubes: In Test Tube A, aqueous lead(II) nitrate is mixed with aqueous potassium iodide. In Test Tube B, aqueous sodium sulphate is mixed with aqueous barium chloride.',
        question:
          '(i) State the exact colour and chemical name of the solid formed in Test Tube A and Test Tube B. (ii) Identify the common reaction type for both experiments. (iii) Write balanced chemical equations with physical states for both.',
        stepByStepAnalysis: [
          '(i) Test Tube A forms a bright yellow precipitate of Lead(II) iodide ($\\text{PbI}_2$). Test Tube B forms an insoluble white precipitate of Barium sulphate ($\\text{BaSO}_4$). [1 Mark]',
          '(ii) Both are Double Displacement Reactions (specifically Precipitation Reactions) involving mutual exchange of ions. [1 Mark]',
          '(iii) Test Tube A: $\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\rightarrow \\text{PbI}_2(s)\\downarrow + 2\\text{KNO}_3(aq)$. Test Tube B: $\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\rightarrow \\text{BaSO}_4(s)\\downarrow + 2\\text{NaCl}(aq)$. [1 Mark]',
        ],
        finalAnswer:
          'Test Tube A: Yellow $\\text{PbI}_2\\downarrow$; Test Tube B: White $\\text{BaSO}_4\\downarrow$; Double Displacement / Precipitation reactions.',
        equation:
          '\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\longrightarrow \\text{PbI}_2(s)\\downarrow + 2\\text{KNO}_3(aq)',
      },
      {
        id: 'c10-1-cbq4',
        code: 'CBSE BOARD · DISPLACEMENT & OXIDATION COLOUR SHIFT (ACTIVITIES 1.9 & 1.11)',
        questionType: 'Activity / Colour-Change',
        marks: 3,
        scenario:
          '(Part A) An iron nail is kept immersed in a blue solution of salt “P” for 30 minutes until the solution turns pale green and the nail gains a reddish-brown coating. (Part B) When this reddish-brown powder is heated strongly in a china dish in air, it turns black; passing hydrogen gas over the hot black powder restores the original brown colour.',
        question:
          'Identify salt “P” and the black compound formed on heating. Write balanced chemical equations for: (1) the displacement reaction in Part A, and (2) both sequential reactions in Part B.',
        stepByStepAnalysis: [
          'Salt “P” is Copper(II) sulphate ($\\text{CuSO}_4$); the reddish-brown coating is metallic Copper ($\\text{Cu}$); the black compound formed on heating copper in air is Copper(II) oxide ($\\text{CuO}$). [1 Mark]',
          '(1) Displacement (Part A): $\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)$. [1 Mark]',
          '(2) Aerial Oxidation & Hydrogen Reduction (Part B): $2\\text{Cu}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{CuO}(s)$ followed by $\\text{CuO}(s) + \\text{H}_2(g) \\xrightarrow{\\Delta} \\text{Cu}(s) + \\text{H}_2\\text{O}(g)$. [1 Mark]',
        ],
        finalAnswer: 'Salt P = $\\text{CuSO}_4$; Black compound = $\\text{CuO}$; reversed to reddish-brown $\\text{Cu}$ by $\\text{H}_2$ reduction.',
        equation:
          '2\\text{Cu}(s) + \\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{CuO}(s) \\quad \\xrightarrow{+\\text{H}_2,\\;\\Delta} \\quad \\text{Cu}(s) + \\text{H}_2\\text{O}(g)',
      },
      {
        id: 'c10-1-cbq5',
        code: 'CBSE BOARD · CASE-BASED QUESTION (THERMAL DECOMPOSITION · ACTIVITIES 1.5 & 1.6)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'Thermal decomposition is an endothermic breakdown driven by heat ($\\Delta$). In Experiment I, $2\\text{ g}$ of pale green crystals of Salt X ($\\text{FeSO}_4 \\cdot 7\\text{H}_2\\text{O}$) are heated gently in a dry boiling tube: water droplets condense on the cooler neck, the solid first turns white and then reddish-brown, and a choking smell of burning sulphur is wafted toward the nose. In Experiment II, $2\\text{ g}$ of white Salt Y ($\\text{Pb(NO}_3)_2$) are heated over a flame: crackling sounds are heard, dense brown fumes fill the tube, and a yellow solid remains behind.',
        question:
          '(a) Why do the pale green crystals of Salt X turn white before turning reddish-brown? [1 Mark] (b) Name the reddish-brown residue and the two gases responsible for the burning-sulphur odour in Experiment I, with a balanced equation. [1.5 Marks] (c) Identify the brown fumes and the yellow residue in Experiment II, and write its balanced thermal decomposition equation. [1.5 Marks]',
        stepByStepAnalysis: [
          '(a) On gentle heating, hydrated ferrous sulphate ($\\text{FeSO}_4 \\cdot 7\\text{H}_2\\text{O}$, pale green) first loses its 7 molecules of water of crystallisation to form white anhydrous $\\text{FeSO}_4$. [1 Mark]',
          '(b) Reddish-brown residue = Ferric oxide ($\\text{Fe}_2\\text{O}_3$); choking gases = Sulphur dioxide ($\\text{SO}_2$) and Sulphur trioxide ($\\text{SO}_3$). Equation: $2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)$. [1.5 Marks]',
          '(c) Brown fumes = Nitrogen dioxide ($\\text{NO}_2$); yellow residue = Lead(II) oxide ($\\text{PbO}$). Equation: $2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)$. [1.5 Marks]',
        ],
        finalAnswer:
          '(a) Loss of $7\\text{H}_2\\text{O}$ yields white anhydrous $\\text{FeSO}_4$; (b) $\\text{Fe}_2\\text{O}_3 + \\text{SO}_2 + \\text{SO}_3$; (c) Yellow $\\text{PbO} +$ brown $\\text{NO}_2$ fumes.',
        equation:
          '2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g) \\quad | \\quad 2\\text{Pb(NO}_3)_2(s) \\xrightarrow{\\Delta} 2\\text{PbO}(s) + 4\\text{NO}_2(g) + \\text{O}_2(g)',
      },
      {
        id: 'c10-1-cbq6',
        code: 'CBSE BOARD · REDOX AGENT IDENTIFICATION',
        questionType: 'Redox Identification',
        marks: 3,
        scenario:
          'Consider the two classic NCERT redox reactions: (I) $\\text{MnO}_2(s) + 4\\text{HCl}(aq) \\longrightarrow \\text{MnCl}_2(aq) + 2\\text{H}_2\\text{O}(l) + \\text{Cl}_2(g)$ and (II) $\\text{ZnO}(s) + \\text{C}(s) \\xrightarrow{\\Delta} \\text{Zn}(s) + \\text{CO}(g)$.',
        question:
          'For BOTH reactions (I) and (II), clearly identify: (1) Substance oxidised, (2) Substance reduced, (3) Oxidising agent, and (4) Reducing agent—giving a one-line chemical reason for each.',
        stepByStepAnalysis: [
          'Reaction (I) — $\\text{MnO}_2 + 4\\text{HCl}$: $\\text{HCl}$ loses hydrogen to form $\\text{Cl}_2$, so $\\text{HCl}$ is oxidised (hence Reducing Agent = $\\text{HCl}$). $\\text{MnO}_2$ loses oxygen to form $\\text{MnCl}_2$, so $\\text{MnO}_2$ is reduced (hence Oxidising Agent = $\\text{MnO}_2$). [1.5 Marks]',
          'Reaction (II) — $\\text{ZnO} + \\text{C}$: $\\text{C}$ gains oxygen to form $\\text{CO}$, so $\\text{C}$ is oxidised (hence Reducing Agent = $\\text{C}$). $\\text{ZnO}$ loses oxygen to form $\\text{Zn}$, so $\\text{ZnO}$ is reduced (hence Oxidising Agent = $\\text{ZnO}$). [1.5 Marks]',
        ],
        finalAnswer:
          '(I) Oxidised / RA = $\\text{HCl}$, Reduced / OA = $\\text{MnO}_2$; (II) Oxidised / RA = $\\text{C}$, Reduced / OA = $\\text{ZnO}$.',
        equation:
          '\\text{MnO}_2(s) + 4\\text{HCl}(aq) \\longrightarrow \\text{MnCl}_2(aq) + 2\\text{H}_2\\text{O}(l) + \\text{Cl}_2(g)',
      },
    ],
    examinerChecklist: [
      'Always write physical state symbols — $(s), (l), (g), (aq)$ — and reaction conditions ($\\Delta$, Sunlight, Electricity) above the arrow to avoid losing $0.5$ mark per equation.',
      'State BOTH the chemical formula AND observable colour/gas change (e.g., bright yellow $\\text{PbI}_2$ ppt, reddish-brown $\\text{NO}_2$ fumes, pale-green to reddish-brown $\\text{Fe}_2\\text{O}_3$).',
      'In Redox questions, identify Oxidising Agent and Reducing Agent strictly from the REACTANT side — never pick a product as an agent.',
      'For Electrolysis of Water, always explicitly mention Cathode ($-$) collects $2\\text{ vol }\\text{H}_2$ (pop sound) and Anode ($+$) collects $1\\text{ vol }\\text{O}_2$ (rekindles glowing splinter).',
    ],
  },
  {
    id: 'c10-ch2',
    classId: '10',
    wingLabel: 'WING II · CLASS X',
    chapterNumber: 2,
    title: 'Acids, Bases and Salts',
    subtitle:
      'Indicators, aqueous ionisation, pH in everyday life, Chlor-Alkali process, and the 5 CBSE Board salts',
    accessionCode: 'ACC. X.02 · ACIDS, BASES & SALTS',
    linkedSpecimenId: 'titration-lab',
    diagramType: 'ph-spectrum',
    headerMeta: [
      'CBSE Board High-Yield',
      '5 Core Modules',
      '2 Visual Plates',
      'Interactive Salt Pathway & pH Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'From the hydronium ions that corrode tooth enamel below $\\text{pH } 5.5$ to the industrial electrolysis of brine that supplies caustic soda, chlorine, and bleaching powder, acid–base chemistry bridges everyday physiology and modern chemical manufacturing.',
    sections: [
      {
        heading: '01. Indicators — Natural, Synthetic & Olfactory',
        prose: [
          'Acids are sour in taste and release $\\text{H}^+(aq)$ (as hydronium ions, $\\text{H}_3\\text{O}^+$) in aqueous solution, whereas bases are bitter, soapy to touch, and release $\\text{OH}^-(aq)$ ions. Water-soluble bases are specifically called alkalis (e.g., $\\text{NaOH}$, $\\text{KOH}$, $\\text{Ca(OH)}_2$).',
          'Because tasting unknown laboratory chemicals is hazardous, chemists identify acidic or basic nature using acid–base indicators—dyes that undergo sharp colour shifts—or olfactory indicators whose odour changes in acidic versus basic media.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION · INDICATORS',
            title: 'Natural, Synthetic & Olfactory Acid–Base Indicators',
            body: 'Acid–base indicators are substances that indicate the presence of an acid or a base by changing their colour (visual indicators such as litmus, turmeric, red cabbage, methyl orange, and phenolphthalein) or by changing their characteristic smell (olfactory indicators such as onion, vanilla essence, and clove oil).',
          },
        ],
        tables: [
          {
            title: 'CBSE Board Indicator Colour & Odour Matrix (NCERT Table 2.1 & Activities 2.1–2.2)',
            columns: ['Indicator', 'Type', 'Colour / Smell in Acid', 'Colour / Smell in Base'],
            rows: [
              ['Blue / Red Litmus (from Lichen)', 'Natural (purple in neutral)', 'Blue litmus turns Red', 'Red litmus turns Blue'],
              ['Turmeric', 'Natural', 'Remains Yellow', 'Turns Reddish-Brown (soap stain)'],
              ['Red Cabbage Extract', 'Natural', 'Red / Pink', 'Green / Yellow-Green'],
              ['Methyl Orange', 'Synthetic', 'Red / Pink', 'Yellow'],
              ['Phenolphthalein', 'Synthetic', 'Colourless', 'Vivid Pink'],
              ['Onion / Vanilla Essence / Clove Oil', 'Olfactory (Smell)', 'Characteristic odour RETAINED', 'Characteristic odour DESTROYED (vanishes)'],
            ],
          },
        ],
        examTraps: [
          {
            title: 'Board Exam Trap: Visually Impaired Students & Curry Stain Question',
            warning:
              'CBSE repeatedly asks: (1) Which indicator can a visually impaired student use? Always write an olfactory indicator (vanilla essence, clove oil, or onion extract)—never litmus or phenolphthalein. (2) Why does a yellow curry stain on a white shirt turn reddish-brown when scrubbed with soap, and turn yellow again when washed with plenty of water? Soap is basic (turns turmeric reddish-brown); excess water washes away the base so neutral turmeric returns to yellow.',
          },
        ],
      },
      {
        heading: '02. Chemical Properties of Acids & Bases (Must-Know NCERT Reactions)',
        prose: [
          'Understanding the five core reaction patterns of acids and bases—with active metals, metal carbonates/hydrogencarbonates, mutual neutralisation, metallic oxides, and non-metallic oxides—accounts for the largest share of 2-mark and 3-mark Board equation questions in this chapter.',
          'Pay close attention to the two-step Limewater Test for $\\text{CO}_2(g)$ (Activity 2.5) and the distinctive blue-green solution formed when black copper(II) oxide dissolves in dilute $\\text{HCl}$ (Activity 2.7).',
        ],
        formulaCards: [
          {
            heading: 'FIVE CORE REACTION PATTERNS · BALANCED CBSE BOARD EQUATIONS',
            items: [
              {
                label: '1. Acid + Active Metal → Salt + Hydrogen Gas (Activity 2.3)',
                latex:
                  '\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\uparrow',
                units: 'Pop Sound Test',
                note: 'Hydrogen gas bubbles through soap solution and burns with a sharp pop sound when tested with a burning candle.',
              },
              {
                label: '2. Strong Base + Amphoteric Metal (Zn) → Sodium Zincate + H₂ (Activity 2.4)',
                latex:
                  '2\\text{NaOH}(aq) + \\text{Zn}(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{ZnO}_2(aq) + \\text{H}_2(g)\\uparrow',
                units: 'Warm NaOH',
                note: 'Not all metals react with bases—NCERT highlights zinc forming sodium zincate ($\\text{Na}_2\\text{ZnO}_2$) and $\\text{H}_2(g)$.',
              },
              {
                label: '3a. Metal Carbonate / Hydrogencarbonate + Acid → Salt + H₂O + CO₂ (Activity 2.5)',
                latex:
                  '\\text{Na}_2\\text{CO}_3(s) + 2\\text{HCl}(aq) \\longrightarrow 2\\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
                units: 'Brisk Effervescence',
                note: 'Baking soda reacts similarly: $\\text{NaHCO}_3(s) + \\text{HCl}(aq) \\longrightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$.',
              },
              {
                label: '3b. Limewater Test — Step 1 (Limited CO₂) & Step 2 (Excess CO₂)',
                latex:
                  '\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\longrightarrow \\text{CaCO}_3(s)\\downarrow\\text{ (white milky)} + \\text{H}_2\\text{O}(l)',
                units: 'Turns Milky',
                note: 'On passing excess $\\text{CO}_2$: $\\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g) \\longrightarrow \\text{Ca(HCO}_3)_2(aq)$ (soluble, milkiness disappears).',
              },
              {
                label: '4. Neutralisation Reaction — Acid + Base → Salt + Water (Activity 2.6)',
                latex:
                  '\\text{NaOH}(aq) + \\text{HCl}(aq) \\longrightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)',
                units: 'Net: H⁺ + OH⁻ → H₂O',
                note: 'Phenolphthalein pink colour of $\\text{NaOH}$ disappears completely when neutralised drop by drop with $\\text{HCl}$.',
              },
              {
                label: '5a. Metallic Oxide (Basic) + Acid → Salt + Water (Activity 2.7)',
                latex:
                  '\\text{CuO}(s)\\text{ [black]} + 2\\text{HCl}(aq) \\longrightarrow \\text{CuCl}_2(aq)\\text{ [blue-green]} + \\text{H}_2\\text{O}(l)',
                units: 'Basic Oxide',
                note: 'Black copper(II) oxide dissolves completely, turning the solution bright blue-green due to copper(II) chloride.',
              },
              {
                label: '5b. Non-Metallic Oxide (Acidic) + Base → Salt + Water',
                latex:
                  '\\text{CO}_2(g) + \\text{Ca(OH)}_2(aq) \\longrightarrow \\text{CaCO}_3(s)\\downarrow + \\text{H}_2\\text{O}(l)',
                units: 'Acidic Oxide',
                note: 'Because non-metallic oxides like $\\text{CO}_2$ react with bases to yield salt and water, they are acidic in nature.',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question:
              'Why are metallic oxides called basic oxides, whereas non-metallic oxides are called acidic oxides?',
            points: [
              'Metallic oxides (e.g., $\\text{CuO}$, $\\text{MgO}$) react with acids to produce salt and water, mimicking the behaviour of a base in a neutralisation reaction; hence they are basic metallic oxides.',
              'Non-metallic oxides (e.g., $\\text{CO}_2$, $\\text{SO}_2$) react with bases like $\\text{Ca(OH)}_2$ to produce salt and water, mimicking the behaviour of an acid; hence they are acidic non-metallic oxides.',
            ],
          },
        ],
      },
      {
        heading: '03. Aqueous Ionisation, Conductivity & Safe Dilution of Acids',
        prose: [
          'What do ALL acids have in common? Every acid generates hydrogen ions, $\\text{H}^+(aq)$, in water—responsible for both their acidic properties and electrical conductivity. However, merely containing hydrogen atoms in a formula is NOT enough: glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) and ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) do not ionise in water, so the bulb in Activity 2.8 does not glow.',
          'Similarly, in Activity 2.9, completely dry $\\text{HCl}$ gas does NOT turn dry blue litmus red because $\\text{H}^+$ ions cannot separate from $\\text{HCl}$ molecules without water. In water, $\\text{H}^+$ ions never exist alone—they immediately bind with water molecules to form hydronium ions ($\\text{H}_3\\text{O}^+$).',
        ],
        definitionPlacards: [
          {
            label: 'NCERT CORE PRINCIPLE · AQUEOUS IONISATION',
            title: 'Hydronium Ions (H₃O⁺) & The Meaning of Dilution',
            body: 'Hydrogen ions cannot exist alone, but exist after combining with water molecules as hydronium ions ($\\text{H}_3\\text{O}^+$). Mixing an acid or base with water results in a decrease in the concentration of ions ($\\text{H}_3\\text{O}^+$ / $\\text{OH}^-$) per unit volume—a process called dilution.',
            equation:
              '\\text{HCl}(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_3\\text{O}^+(aq) + \\text{Cl}^-(aq) \\qquad ; \\qquad \\text{NaOH}(s) \\xrightarrow{\\text{H}_2\\text{O}} \\text{Na}^+(aq) + \\text{OH}^-(aq)',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · MOST REPEATED 3-MARK QUESTION',
            question:
              'Why is it recommended that concentrated acid should always be added slowly to water with constant stirring, and NEVER water to concentrated acid?',
            points: [
              'The dissolution of a concentrated acid (such as $\\text{H}_2\\text{SO}_4$ or $\\text{HNO}_3$) in water is a highly exothermic process releasing a large amount of heat.',
              'If water is added to concentrated acid, the sudden heat generated may cause the mixture to splash out violently and cause severe acid burns; excessive local heating can also crack the glass beaker.',
              'Adding acid slowly drop-by-drop to a large volume of water with constant stirring allows the large mass of water to absorb and dissipate the heat safely.',
            ],
          },
        ],
        tables: [
          {
            title: 'Strong vs. Weak Acids & Bases (Degree of Ionisation in Water)',
            columns: ['Class', 'Degree of Ionisation', 'Ion Concentration', 'NCERT Examples'],
            rows: [
              ['Strong Acid', 'Complete ($\\approx 100\\%$) dissociation', 'High $[\\text{H}_3\\text{O}^+]$ (pH $0\\text{–}3$)', '$\\text{HCl}$, $\\text{H}_2\\text{SO}_4$, $\\text{HNO}_3$'],
              ['Weak Acid', 'Partial ionisation', 'Low $[\\text{H}_3\\text{O}^+]$ (pH $4\\text{–}6$)', '$\\text{CH}_3\\text{COOH}$ (acetic), citric, oxalic, carbonic acid'],
              ['Strong Base (Alkali)', 'Complete dissociation', 'High $[\\text{OH}^-]$ (pH $12\\text{–}14$)', '$\\text{NaOH}$, $\\text{KOH}$'],
              ['Weak Base', 'Partial ionisation', 'Moderate $[\\text{OH}^-]$ (pH $8\\text{–}11$)', '$\\text{NH}_4\\text{OH}$, $\\text{Mg(OH)}_2$ (Milk of Magnesia)'],
            ],
          },
        ],
      },
      {
        heading: '04. The pH Scale & Its 5 Everyday CBSE Board Applications',
        prose: [
          'The strength of an acid or base is quantified using a universal indicator—a mixture of several indicators that displays distinct colours across the pH scale from $0$ (very acidic) through $7$ (neutral) to $14$ (very alkaline). In pH, the letter “p” stands for the German word potenz (meaning power).',
          'Remember the inverse rule for Board MCQs: the higher the hydronium ion concentration $[\\text{H}_3\\text{O}^+]$, the LOWER is the pH value. Explore the interactive pH Indicator Lab below and master all five NCERT everyday-life applications:',
        ],
        miniCards: {
          heading: 'FIVE HIGH-YIELD CBSE APPLICATIONS OF pH IN EVERYDAY LIFE',
          columns: 3,
          items: [
            {
              badge: '01 · PHYSIOLOGY & RAIN',
              title: 'Living Organisms & Acid Rain',
              body: 'The human body works within a narrow physiological range of $\\text{pH } 7.0\\text{–}7.8$. When rainwater pH falls below $5.6$, it is called acid rain; flowing into rivers, it lowers river pH and threatens the survival of aquatic life.',
              highlight: 'Key thresholds: Body 7.0–7.8  •  Acid Rain < 5.6',
            },
            {
              badge: '02 · AGRICULTURE',
              title: 'Soil pH & Farmer Liming',
              body: 'Plants require a specific soil pH range for healthy growth. If soil becomes overly acidic, farmers treat fields with quicklime ($\\text{CaO}$), slaked lime ($\\text{Ca(OH)}_2$), or chalk ($\\text{CaCO}_3$) to neutralise excess soil acid.',
              highlight: 'Acidic soil remedy: CaO / Ca(OH)₂ / CaCO₃',
            },
            {
              badge: '03 · DIGESTIVE SYSTEM',
              title: 'Stomach Acidity & Antacids',
              body: 'Our stomach produces dilute $\\text{HCl}$ ($\\text{pH } \\approx 1.2$) to aid digestion. During indigestion, excess acid causes pain and irritation—relieved by mild bases called antacids such as Milk of Magnesia ($\\text{Mg(OH)}_2$, $\\text{pH } 10$).',
              highlight: 'Antacid: Mg(OH)₂ (Magnesium hydroxide)',
            },
            {
              badge: '04 · DENTAL CHEMISTRY',
              title: 'Tooth Decay Threshold (pH < 5.5)',
              body: 'Tooth enamel is made of calcium hydroxyapatite (a crystalline form of calcium phosphate)—the hardest substance in the body. Bacteria degrade leftover sugars into acids; when mouth pH falls below $5.5$, enamel corrodes. Basic toothpastes neutralise this acid.',
              highlight: 'Threshold: pH < 5.5  •  Remedy: Basic toothpaste',
            },
            {
              badge: '05 · SELF-DEFENCE IN NATURE',
              title: 'Bee Sting & Stinging Nettle Leaf',
              body: 'Honey-bee stings and stinging hairs of nettle leaves inject methanoic acid ($\\text{HCOOH}$), causing burning pain. Relief is obtained by rubbing a mild base such as baking soda ($\\text{NaHCO}_3$) or the traditional dock plant leaf growing near nettles.',
              highlight: 'Injected acid: Methanoic acid (HCOOH)',
            },
          ],
        },
        tables: [
          {
            title: 'NCERT Table 2.3 — Naturally Occurring Organic Acids (1-Mark MCQ Favourite)',
            columns: ['Natural Source', 'Acid Present', 'Natural Source', 'Acid Present'],
            rows: [
              ['Vinegar', 'Acetic acid', 'Sour milk (Curd)', 'Lactic acid'],
              ['Orange / Lemon', 'Citric acid', 'Ant sting / Nettle sting', 'Methanoic acid'],
              ['Tamarind', 'Tartaric acid', 'Tomato', 'Oxalic acid'],
            ],
          },
        ],
      },
      {
        heading: '05. Five Important Salts from Brine & Water of Crystallisation',
        prose: [
          'Salts having the same positive or negative radical belong to a single family (e.g., $\\text{NaCl}$ and $\\text{Na}_2\\text{SO}_4$ belong to the sodium salt family). Not all salts are neutral: salts of a strong acid and strong base are neutral ($\\text{pH } 7$); salts of a strong acid and weak base are acidic ($\\text{pH } < 7$); salts of a strong base and weak acid are basic ($\\text{pH } > 7$).',
          'Common salt ($\\text{NaCl}$) obtained from sea water or rock salt beds is the vital industrial feedstock for sodium hydroxide, bleaching powder, baking soda, and washing soda—paired with hydrated Plaster of Paris from gypsum.',
        ],
        formulaCards: [
          {
            heading: 'THE 5 CBSE BOARD SALTS — PREPARATION & KEY REACTIONS',
            items: [
              {
                label: '1. Sodium Hydroxide (NaOH) — Chlor-Alkali Process (Electrolysis of Brine)',
                latex:
                  '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)',
                units: 'Anode: Cl₂ · Cathode: H₂',
                note: '$\\text{NaOH}$ solution is formed near the cathode. Uses: soaps, paper, artificial fibres, degreasing metals.',
              },
              {
                label: '2. Bleaching Powder (CaOCl₂) — Calcium Oxychloride',
                latex:
                  '\\text{Ca(OH)}_2(s)\\text{ [dry slaked lime]} + \\text{Cl}_2(g) \\longrightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}(l)',
                units: 'Disinfectant & Bleaching',
                note: 'Uses: bleaching cotton/linen/wood pulp, oxidising agent in chemical industries, disinfecting drinking water.',
              },
              {
                label: '3a. Baking Soda (NaHCO₃) — Preparation from Brine',
                latex:
                  '\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\longrightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3(s)\\downarrow',
                units: 'Mild Basic Salt',
                note: 'Used in baking powder, antacids, and soda-acid fire extinguishers.',
              },
              {
                label: '3b. Baking Soda on Heating (Thermal Decomposition during Cooking)',
                latex:
                  '2\\text{NaHCO}_3(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
                units: 'Releases CO₂',
                note: 'Liberated $\\text{CO}_2$ makes bread and cakes soft and spongy.',
              },
              {
                label: '4. Washing Soda (Na₂CO₃·10H₂O) — Recrystallisation of Sodium Carbonate',
                latex:
                  '\\text{Na}_2\\text{CO}_3(s) + 10\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}(s)',
                units: '10 H₂O Crystallisation',
                note: 'Uses: glass, soap & paper industries, manufacturing borax, domestic cleaner, and removing permanent hardness of water.',
              },
              {
                label: '5. Plaster of Paris (CaSO₄·½H₂O) — Heating Gypsum at 373 K & Setting',
                latex:
                  '\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s)\\text{ [Gypsum]} \\xrightarrow{373\\text{ K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}(s) + 1\\tfrac{1}{2}\\text{H}_2\\text{O}(g)',
                units: 'Strict 373 K (100 °C)',
                note: 'On mixing with water, POP sets into hard solid gypsum: $\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\longrightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$.',
              },
            ],
          },
        ],
        examTraps: [
          {
            title: 'Exam Trap Alert: Baking Soda vs. Baking Powder (Why Does Cake Taste Bitter?)',
            warning:
              'Baking Soda is pure sodium hydrogencarbonate ($\\text{NaHCO}_3$). If used alone in a cake, heating converts it into sodium carbonate ($\\text{Na}_2\\text{CO}_3$), which is strongly basic and makes the cake taste BITTER. Baking Powder is a mixture of Baking Soda ($\\text{NaHCO}_3$) AND a mild edible acid such as tartaric acid. During baking, tartaric acid neutralises $\\text{Na}_2\\text{CO}_3$ to form a tasteless sodium tartrate salt while releasing $\\text{CO}_2$ gas.',
            equations: [
              {
                label: 'Reaction of Baking Powder in Cake Batter (Tartaric Acid furnishes H⁺)',
                latex:
                  '\\text{NaHCO}_3 + \\text{H}^+\\text{ (from tartaric acid)} \\longrightarrow \\text{CO}_2(g)\\uparrow + \\text{H}_2\\text{O}(l) + \\text{Sodium salt of acid}',
              },
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'NCERT ACTIVITY 2.15 · HYDRATED CRYSTALS',
            title: 'Water of Crystallisation — Blue ↔ White Copper Sulphate Test',
            body: 'Water of crystallisation is the fixed number of water molecules chemically present in one formula unit of a crystalline salt (e.g., $5$ in $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$, $10$ in $\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$, $2$ in $\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$). Heating blue copper sulphate crystals drives off water droplets onto the cooler tube walls, leaving white anhydrous $\\text{CuSO}_4$; adding $2\\text{–}3$ drops of water immediately restores the blue colour.',
            equation:
              '\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}(s)\\text{ [blue]} \\xrightleftharpoons[+5\\text{H}_2\\text{O}]{\\Delta} \\text{CuSO}_4(s)\\text{ [white]} + 5\\text{H}_2\\text{O}(g)',
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question:
              'Why is Plaster of Paris written with half a molecule of water ($\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$), and why must it be stored in a moisture-proof container?',
            points: [
              'Half a water molecule is written because two formula units of $\\text{CaSO}_4$ share one molecule of water of crystallisation (effectively $2\\text{CaSO}_4\\cdot\\text{H}_2\\text{O}$).',
              'If exposed to atmospheric moisture, Plaster of Paris absorbs $1\\tfrac{1}{2}$ molecules of water and rapidly sets into a hard solid mass of Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$), rendering it useless for moulding or orthopaedic casts.',
            ],
          },
        ],
      },
    ],
    examinerChecklist: [
      'Always write BOTH limewater equations when asked about passing $\\text{CO}_2$ through limewater: (1) milky insoluble $\\text{CaCO}_3$ first, and (2) clear soluble $\\text{Ca(HCO}_3)_2$ on passing excess $\\text{CO}_2$.',
      'For the Chlor-Alkali process, clearly label the exact electrode for each product: $\\text{Cl}_2(g)$ at Anode ($+$), $\\text{H}_2(g)$ at Cathode ($-$), and $\\text{NaOH}(aq)$ near the Cathode.',
      'Never confuse Baking Soda ($\\text{NaHCO}_3$) with Baking Powder ($\\text{NaHCO}_3$ + tartaric acid) or Washing Soda ($\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$)—write the full water of crystallisation formula.',
      'In Plaster of Paris preparation, explicitly write the controlled temperature $373\\text{ K}$ ($100^\\circ\\text{C}$) above the arrow—above $373\\text{ K}$ gypsum loses all water to form dead-burnt plaster ($\\text{CaSO}_4$).',
    ],
    examKeywords: [
      'olfactory indicators',
      'hydronium ions',
      'pop sound',
      'milky',
      'excess',
      'neutralisation reaction',
      'basic metallic oxide',
      'acidic non-metallic oxide',
      'exothermic',
      'acid slowly to water',
      'universal indicator',
      'acid rain',
      'tooth decay',
      'calcium hydroxyapatite',
      'milk of magnesia',
      'methanoic acid',
      'chlor-alkali process',
      'dry slaked lime',
      'bleaching powder',
      'baking soda',
      'baking powder',
      'tartaric acid',
      'washing soda',
      'water of crystallisation',
      'plaster of Paris',
      'moisture-proof',
      'gypsum',
      '373 K',
    ],
    inquiryFlipCards: [
      {
        id: 'c10-2-why1',
        promptNumber: 'BOARD INQUIRY 01',
        contextTag: 'NCERT Activity 2.9',
        question: 'Why does dry HCl gas NOT change the colour of dry blue litmus paper, whereas moist litmus turns red immediately?',
        answer:
          'Hydrogen ions ($\\text{H}^+ / \\text{H}_3\\text{O}^+$) are produced ONLY in the presence of water. Without water, dry $\\text{HCl}$ remains unionised covalent molecules and cannot show acidic character on dry litmus.',
        cbseKeywords: 'No water → no H⁺ / H₃O⁺ ions · Acidic behaviour requires aqueous medium',
      },
      {
        id: 'c10-2-why2',
        promptNumber: 'BOARD INQUIRY 02',
        contextTag: 'NCERT Activity 2.8',
        question: 'Glucose (C₆H₁₂O₆) and alcohol (C₂H₅OH) both contain hydrogen atoms, yet their aqueous solutions do not conduct electricity. Why?',
        answer:
          'Unlike $\\text{HCl}$ or $\\text{H}_2\\text{SO}_4$, covalent glucose and alcohol molecules do not dissociate in water to produce free mobile $\\text{H}^+(aq)$ ions; without mobile ions, no electric current flows.',
        cbseKeywords: 'No dissociation into H⁺(aq) ions · No mobile charge carriers',
      },
      {
        id: 'c10-2-why3',
        promptNumber: 'BOARD INQUIRY 03',
        contextTag: 'Everyday pH · Dairy',
        question: 'Why does a milkman add a tiny pinch of baking soda to fresh milk in summer, and why does this milk take longer to set as curd?',
        answer:
          'Baking soda ($\\text{NaHCO}_3$) shifts the pH of fresh milk from $6$ to slightly alkaline so it does not turn sour quickly. Because lactic acid produced by bacteria must first neutralise the added base before pH drops to curdling levels, curd sets more slowly.',
        cbseKeywords: 'Shifts pH from 6 to slightly alkaline · Lactic acid neutralises added base first',
      },
    ],
    contrastComparisons: [
      {
        id: 'c10-2-con1',
        leftTitle: 'Baking Soda (NaHCO₃)',
        rightTitle: 'Washing Soda (Na₂CO₃·10H₂O)',
        leftPoints: [
          'Chemical Name: Sodium hydrogencarbonate (mild non-corrosive base).',
          'Prepared by Solvay reaction: $\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 + \\text{NH}_3 \\rightarrow \\text{NH}_4\\text{Cl} + \\text{NaHCO}_3$.',
          'Uses: Antacid, soda-acid fire extinguisher, and making baking powder (with tartaric acid).',
        ],
        rightPoints: [
          'Chemical Name: Sodium carbonate decahydrate (basic crystalline salt).',
          'Prepared by heating $\\text{NaHCO}_3$ to $\\text{Na}_2\\text{CO}_3$, then recrystallising with $10\\text{ H}_2\\text{O}$.',
          'Uses: Removing permanent hardness of water, glass/soap/paper industries, borax synthesis.',
        ],
        examTakeaway:
          'Never confuse Baking Soda (single compound NaHCO₃) with Baking Powder (mixture of NaHCO₃ + mild edible tartaric acid).',
      },
      {
        id: 'c10-2-con2',
        leftTitle: 'Strong Acid (e.g., HCl, H₂SO₄)',
        rightTitle: 'Concentrated Acid',
        leftPoints: [
          'Measures DEGREE OF IONISATION in water (nearly $100\\%$ dissociation into $\\text{H}_3\\text{O}^+$).',
          'A dilute $0.01\\text{ M HCl}$ solution is STILL a strong acid because every molecule ionises.',
          'Contrasted with weak acids like $\\text{CH}_3\\text{COOH}$ or $\\text{H}_2\\text{CO}_3$ (partial ionisation).',
        ],
        rightPoints: [
          'Measures AMOUNT OF ACID PER UNIT VOLUME of solution (low water proportion).',
          'Pure glacial acetic acid is concentrated yet remains a WEAK acid.',
          'Contrasted with dilute acid (high proportion of water).',
        ],
        examTakeaway:
          'Strength = % ionisation (intrinsic property); Concentration = moles of solute per litre (adjustable by adding water).',
      },
    ],
    masteryCheck: [
      {
        id: 'c10-2-mc1',
        category: 'Assertion–Reason',
        prompt: 'Evaluate Assertion (A) and Reason (R) and select the correct option.',
        assertion: 'Tooth decay starts when the pH of the mouth falls below 5.5.',
        reason: 'Tooth enamel made of calcium hydroxyapatite begins to corrode when mouth bacteria ferment sugars into acid lowering pH below 5.5.',
        options: [
          'Both A and R are true, and R is the correct explanation of A.',
          'Both A and R are true, but R is not the correct explanation of A.',
          'A is true, but R is false.',
          'A is false, but R is true.',
        ],
        correctIndex: 0,
        explanation: [
          'Calcium hydroxyapatite (crystalline calcium phosphate) is the hardest substance in the body, yet corrodes below pH 5.5.',
          'Basic toothpaste neutralises excess bacterial acid; both A and R are true and R explains A.',
        ],
      },
      {
        id: 'c10-2-mc2',
        category: 'Case-Based',
        caseContext:
          'NCERT Activity 2.5: Carbon dioxide gas evolved by reacting Na₂CO₃ with dilute HCl is bubbled through lime water Ca(OH)₂(aq). Initially the solution turns milky white, but on passing EXCESS CO₂ continuously, the milkiness disappears completely.',
        prompt: 'Why does the milky turbidity vanish on passing excess CO₂?',
        options: [
          'CaCO₃ decomposes back into CaO and O₂',
          'Insoluble CaCO₃ converts into water-soluble calcium hydrogencarbonate, Ca(HCO₃)₂',
          'HCl evaporates and neutralises the precipitate',
          'Ca(OH)₂ precipitates as a transparent gel',
        ],
        correctIndex: 1,
        explanation: [
          'First: Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s, white milky) + H₂O(l).',
          'With excess CO₂: CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq, soluble & colourless).',
        ],
        equationLatex: '\\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g) \\longrightarrow \\text{Ca(HCO}_3)_2(aq)',
      },
      {
        id: 'c10-2-mc3',
        category: 'Formula / Numerical',
        prompt: 'During the Chlor-Alkali electrolysis of aqueous brine (2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂), identify which product forms at the Anode (+) and Cathode (−) respectively.',
        options: [
          'Anode: H₂(g), Cathode: Cl₂(g)',
          'Anode: Cl₂(g), Cathode: H₂(g) (with NaOH near cathode)',
          'Anode: O₂(g), Cathode: Na(s)',
          'Anode: NaOH(aq), Cathode: Cl₂(g)',
        ],
        correctIndex: 1,
        explanation: [
          'Chloride ions (Cl⁻) oxidise at the positive Anode to release Cl₂(g); H⁺ reduces at the negative Cathode to release H₂(g), leaving NaOH(aq) near the cathode.',
        ],
        equationLatex: '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g)\\,[\\text{Anode}] + \\text{H}_2(g)\\,[\\text{Cathode}]',
      },
      {
        id: 'c10-2-mc4',
        category: 'Conceptual',
        prompt: 'What happens when hydrated blue copper sulphate crystals (CuSO₄·5H₂O) are heated strongly in a dry boiling tube, and then 2 drops of water are added back?',
        options: [
          'Turns black permanently and does not revert',
          'Turns white (anhydrous CuSO₄) on heating, and regains its blue colour on adding water',
          'Turns green on heating and yellow on adding water',
          'Sublimes without colour change',
        ],
        correctIndex: 1,
        explanation: [
          'Heating removes the 5 molecules of water of crystallisation leaving white anhydrous CuSO₄; adding water rehydrates it back to blue CuSO₄·5H₂O.',
        ],
      },
      {
        id: 'c10-2-mc5',
        category: 'Conceptual',
        prompt: 'Which natural source–acid pairing is strictly accurate according to NCERT Class X Table 2.3?',
        options: [
          'Tamarind — Citric acid',
          'Tomato — Oxalic acid',
          'Ant sting — Acetic acid',
          'Curd — Tartaric acid',
        ],
        correctIndex: 1,
        explanation: [
          'NCERT Table 2.3: Vinegar (Acetic), Orange/Lemon (Citric), Tamarind (Tartaric), Tomato (Oxalic), Curd (Lactic), Ant/Nettle sting (Methanoic acid).',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE CLASS X BOARD 2026–27 · CH 02 SHORT NOTES',
      tabLabel: 'Short Notes (CBSE Board)',
      boardStyle: true,
      snapshot: [
        'Acids furnish $\\text{H}^+(aq) / \\text{H}_3\\text{O}^+$ ions only in water; dry $\\text{HCl}$ gas has no action on dry litmus, and glucose/alcohol do not conduct electricity.',
        'Active metals + dilute acid $\\rightarrow$ Salt + $\\text{H}_2(g)$ (pop sound); Metal carbonates/hydrogencarbonates + acid $\\rightarrow$ Salt + $\\text{H}_2\\text{O}$ + $\\text{CO}_2(g)$ (turns limewater milky, clears with excess $\\text{CO}_2$).',
        'Diluting concentrated acid is highly exothermic: ALWAYS add acid slowly to water with stirring—never water to acid.',
        'Lower pH = higher $[\\text{H}_3\\text{O}^+]$. Key Board numbers: Gastric juice ($1.2$), Lemon ($2.2$), Tooth decay ($< 5.5$), Acid rain ($< 5.6$), Human body ($7.0\\text{–}7.8$), Milk of Magnesia ($10.0$), $\\text{NaOH}$ ($14.0$).',
        'Brine ($\\text{NaCl}$) yields 4 key salts ($\\text{NaOH}$, $\\text{CaOCl}_2$, $\\text{NaHCO}_3$, $\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$), while Gypsum heated strictly at $373\\text{ K}$ yields Plaster of Paris ($\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$).',
      ],
      definitions: [],
      formulas: [
        {
          label: 'Chlor-Alkali Process (Electrolysis of Aqueous Brine)',
          latex:
            '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)',
          observableChange:
            '$\\text{Cl}_2$ at anode ($+$), $\\text{H}_2$ at cathode ($-$), and $\\text{NaOH}(aq)$ near cathode.',
          note: 'Board favourite 3-mark diagram & uses question.',
        },
        {
          label: 'Bleaching Powder from Dry Slaked Lime & Anode Chlorine',
          latex:
            '\\text{Ca(OH)}_2(s) + \\text{Cl}_2(g) \\longrightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}(l)',
          observableChange: 'Yields yellowish-white powder with strong chlorine odour.',
          note: 'Chemical name: Calcium oxychloride.',
        },
        {
          label: 'Limewater Test (Step 1: Milky White Ppt; Step 2: Excess CO₂ Clears Solution)',
          latex:
            '\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\longrightarrow \\text{CaCO}_3(s)\\downarrow + \\text{H}_2\\text{O}(l)',
          observableChange:
            'Turns milky white ($\\text{CaCO}_3$); excess $\\text{CO}_2$ forms soluble colourless $\\text{Ca(HCO}_3)_2$.',
        },
        {
          label: 'Black Copper(II) Oxide + Dilute HCl (Basic Nature of Metallic Oxide)',
          latex:
            '\\text{CuO}(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{CuCl}_2(aq) + \\text{H}_2\\text{O}(l)',
          observableChange: 'Black powder dissolves to form a vivid blue-green solution.',
        },
        {
          label: 'Baking Soda Heating & Washing Soda Recrystallisation',
          latex:
            '2\\text{NaHCO}_3(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
          observableChange:
            'Adding $10\\text{H}_2\\text{O}$ to $\\text{Na}_2\\text{CO}_3$ recrystallises Washing Soda ($\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$).',
        },
        {
          label: 'Plaster of Paris Preparation (373 K) & Hydration Back to Gypsum',
          latex:
            '\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s) \\xrightarrow{373\\text{ K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}(s) + 1\\tfrac{1}{2}\\text{H}_2\\text{O}(g)',
          observableChange:
            'White powder sets rapidly into a hard gypsum mass when mixed with water.',
        },
      ],
      ncertActivities: [
        {
          activityNumber: 'ACTIVITY 2.3',
          title: 'Zn Granules + Dilute H₂SO₄ Soap-Bubble Pop Test',
          observation:
            'Gas bubbles rise through soap solution and burn with a pop sound near a burning candle, confirming $\\text{H}_2(g)$.',
          latex:
            '\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\uparrow',
        },
        {
          activityNumber: 'ACTIVITY 2.9',
          title: 'Dry HCl Gas vs. Moist Blue Litmus Paper (CaCl₂ Guard Tube)',
          observation:
            'Dry blue litmus shows no colour change; wet blue litmus turns red immediately—proving water is essential for $\\text{H}_3\\text{O}^+$ formation.',
          latex: '\\text{HCl}(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_3\\text{O}^+(aq) + \\text{Cl}^-(aq)',
        },
        {
          activityNumber: 'ACTIVITY 2.15',
          title: 'Heating Blue Copper(II) Sulphate Pentahydrate Crystals',
          observation:
            'Blue crystals turn white on heating with water droplets on the tube neck; adding 2–3 drops of water restores the blue colour.',
          latex:
            '\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}(s) \\xrightleftharpoons[+5\\text{H}_2\\text{O}]{\\Delta} \\text{CuSO}_4(s) + 5\\text{H}_2\\text{O}(g)',
        },
      ],
      comparisonTable: {
        title: 'Quick Comparison — The 5 Important CBSE Board Salts',
        columns: ['Common Name', 'Formula', 'Chemical Name', 'Signature Board Use'],
        rows: [
          ['Caustic Soda', '$\\text{NaOH}$', 'Sodium hydroxide', 'Soaps, detergents, paper, artificial fibres'],
          ['Bleaching Powder', '$\\text{CaOCl}_2$', 'Calcium oxychloride', 'Disinfecting drinking water; bleaching cotton & pulp'],
          ['Baking Soda', '$\\text{NaHCO}_3$', 'Sodium hydrogencarbonate', 'Baking powder, antacids, soda-acid fire extinguishers'],
          ['Washing Soda', '$\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$', 'Sodium carbonate decahydrate', 'Removing permanent hardness of water; glass & soap'],
          ['Plaster of Paris', '$\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$', 'Calcium sulphate hemihydrate', 'Setting fractured bones; toys & smooth wall surfaces'],
        ],
      },
      examPointers: [
        {
          title: 'Baking Soda vs. Baking Powder',
          detail:
            'Baking soda is pure $\\text{NaHCO}_3$. Baking powder = $\\text{NaHCO}_3$ + mild edible acid (tartaric acid) to neutralise bitter $\\text{Na}_2\\text{CO}_3$ formed on heating.',
        },
        {
          title: 'Guard Tube on Humid Days (Activity 2.9)',
          detail:
            'Anhydrous $\\text{CaCl}_2$ is packed in the guard tube to absorb moisture from the evolved $\\text{HCl}$ gas so the dry-litmus test stays valid.',
        },
        {
          title: 'Salt pH Rules (Strong vs. Weak Parent)',
          detail:
            'Strong acid + strong base $\\rightarrow$ Neutral ($\\text{NaCl}$, $\\text{pH } 7$); Strong acid + weak base $\\rightarrow$ Acidic ($\\text{NH}_4\\text{Cl}$, $\\text{pH } < 7$); Strong base + weak acid $\\rightarrow$ Basic ($\\text{Na}_2\\text{CO}_3$, $\\text{pH } > 7$).',
        },
        {
          title: 'Overheating Gypsum Above 373 K',
          detail:
            'Heating gypsum above $373\\text{ K}$ removes ALL water of crystallisation, leaving anhydrous $\\text{CaSO}_4$ (dead-burnt plaster) which cannot set with water.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c10-2-sol1',
        questionNumber: 'NCERT INTEXT 2.1',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why should curd and sour substances not be kept in brass and copper vessels?',
        solutionSteps: [
          'Curd (contains lactic acid) and sour substances (citric/tartaric acids) are acidic in nature.',
          'Acids react with copper and the zinc/copper alloy in brass to form toxic, water-soluble metallic salts and hydrogen gas.',
          'These metallic salts spoil the food and can cause severe food poisoning if consumed.',
        ],
      },
      {
        id: 'c10-2-sol2',
        questionNumber: 'NCERT INTEXT 2.2',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Which gas is usually liberated when an acid reacts with a metal? Illustrate with an example and state how you will test for the presence of this gas.',
        solutionSteps: [
          'Hydrogen gas ($\\text{H}_2$) is usually liberated when an active metal reacts with a dilute mineral acid.',
          'Example: Adding zinc granules to dilute sulphuric acid yields zinc sulphate and effervescence of hydrogen gas.',
          'Confirmatory Test: Pass the evolved gas through soap solution and bring a burning candle near a gas-filled soap bubble — it burns with a characteristic “pop” sound, confirming $\\text{H}_2(g)$.',
        ],
        equation:
          '\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\uparrow',
      },
      {
        id: 'c10-2-sol3',
        questionNumber: 'NCERT INTEXT 2.4',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Why does an aqueous solution of an acid conduct electricity, whereas dry HCl gas does not change the colour of dry blue litmus paper?',
        solutionSteps: [
          'An aqueous solution of an acid (such as $\\text{HCl}(aq)$) dissociates in water to release free mobile hydronium ions ($\\text{H}_3\\text{O}^+$) and anions ($\\text{Cl}^-$), which carry electric current through the solution.',
          'Dry $\\text{HCl}$ gas contains covalent molecules with no water present to bring about dissociation into $\\text{H}^+ / \\text{H}_3\\text{O}^+$ ions.',
          'Because acidic behaviour requires $\\text{H}_3\\text{O}^+$ ions, completely dry $\\text{HCl}$ gas does not turn dry blue litmus paper red.',
        ],
        equation: '\\text{HCl}(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_3\\text{O}^+(aq) + \\text{Cl}^-(aq)',
      },
      {
        id: 'c10-2-sol4',
        questionNumber: 'NCERT INTEXT 2.7',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Five solutions A, B, C, D, and E when tested with universal indicator showed pH as 4, 1, 11, 7, and 9 respectively. Classify each solution and arrange the pH values in increasing order of hydrogen-ion concentration.',
        solutionSteps: [
          'Classification: (a) Neutral = Solution D ($\\text{pH } 7$); (b) Strongly alkaline = Solution C ($\\text{pH } 11$); (c) Strongly acidic = Solution B ($\\text{pH } 1$); (d) Weakly acidic = Solution A ($\\text{pH } 4$); (e) Weakly alkaline = Solution E ($\\text{pH } 9$).',
          'Rule: Lower pH corresponds to higher $\\text{H}^+(aq)$ ion concentration (inverse relationship).',
          'Increasing order of $[\\text{H}^+]$ concentration: Solution C ($\\text{pH } 11$) $<$ Solution E ($\\text{pH } 9$) $<$ Solution D ($\\text{pH } 7$) $<$ Solution A ($\\text{pH } 4$) $<$ Solution B ($\\text{pH } 1$).',
        ],
        equation: '[\\text{H}^+]: \\quad \\text{pH } 11 < \\text{pH } 9 < \\text{pH } 7 < \\text{pH } 4 < \\text{pH } 1',
      },
      {
        id: 'c10-2-sol5',
        questionNumber: 'NCERT EXERCISE 2.9',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Fresh milk has a pH of 6. (a) How do you think the pH will change as it turns into curd? (b) Why does a milkman shift the pH of fresh milk to slightly alkaline by adding a very small amount of baking soda? (c) Why does this milk take a longer time to set as curd?',
        solutionSteps: [
          '(a) As milk turns into curd, bacteria convert lactose into lactic acid, increasing $[\\text{H}^+]$ and causing the pH to FALL below $6$.',
          '(b) Adding a pinch of basic baking soda ($\\text{NaHCO}_3$) shifts the pH slightly above $7$ (alkaline), preventing the milk from souring quickly during storage or transport.',
          '(c) When curdling begins, the lactic acid produced by bacteria must FIRST neutralise the added alkaline baking soda before the pH can drop enough for milk proteins to coagulate into curd—hence it takes longer to set.',
        ],
      },
      {
        id: 'c10-2-sol6',
        questionNumber: 'NCERT EXERCISE 2.11',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Plaster of Paris should be stored in a moisture-proof container. Explain why with the help of a balanced chemical equation.',
        solutionSteps: [
          'Plaster of Paris is calcium sulphate hemihydrate ($\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$).',
          'In the presence of even small traces of atmospheric moisture, it absorbs water and undergoes an irreversible hydration reaction to set into a hard solid mass of gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$).',
          'Once hardened into gypsum, it loses its moulding property and becomes unusable—therefore it must be stored in airtight, moisture-proof containers.',
        ],
        equation:
          '\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}(s) + 1\\tfrac{1}{2}\\text{H}_2\\text{O}(l) \\longrightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}(s)\\text{ [Hard Gypsum]}',
      },
      {
        id: 'c10-2-sol7',
        questionNumber: 'NCERT EXERCISE 2.12',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What is a neutralisation reaction? Give two balanced chemical equations as examples.',
        solutionSteps: [
          'A neutralisation reaction is a chemical reaction in which an acid reacts with a base to form a salt and water, cancelling each other’s acidic and basic effects ($\\text{H}^+ + \\text{OH}^- \\longrightarrow \\text{H}_2\\text{O}$).',
          'Example 1: $\\text{NaOH}(aq) + \\text{HCl}(aq) \\longrightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)$ (Sodium hydroxide + Hydrochloric acid).',
          'Example 2: $2\\text{KOH}(aq) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{K}_2\\text{SO}_4(aq) + 2\\text{H}_2\\text{O}(l)$ (Potassium hydroxide + Sulphuric acid).',
        ],
        equation:
          '\\text{NaOH}(aq) + \\text{HCl}(aq) \\longrightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)',
      },
      {
        id: 'c10-2-sol8',
        questionNumber: 'NCERT EXERCISE 2.13',
        badgeTag: '★ CBSE Most Repeated',
        question:
          'Give two important uses each of Washing Soda and Baking Soda, and clearly state the chemical difference between Baking Soda and Baking Powder.',
        solutionSteps: [
          'Two Uses of Washing Soda ($\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$): (1) Used in glass, soap, and paper industries (and manufacture of borax); (2) Used for removing permanent hardness of water and as a domestic cleaning agent.',
          'Two Uses of Baking Soda ($\\text{NaHCO}_3$): (1) Used as an ingredient in antacids to neutralise excess stomach acid; (2) Used in soda-acid fire extinguishers and for preparing baking powder.',
          'Baking Soda vs. Baking Powder: Baking soda is a single pure compound ($\\text{NaHCO}_3$), whereas baking powder is a mixture of baking soda ($\\text{NaHCO}_3$) and a mild edible acid (tartaric acid) that neutralises bitter $\\text{Na}_2\\text{CO}_3$ during baking.',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c10-2-cbq1',
        code: 'CBSE BOARD · ASSERTION–REASON 01',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): While diluting concentrated sulphuric acid, the acid must always be added slowly to water with constant stirring rather than adding water to the acid.  |  Reason (R): Mixing concentrated acid with water is a highly endothermic process that cools the glass beaker rapidly.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Concentrated acid must always be added slowly to water with constant stirring to dissipate heat safely. [0.5 Mark]',
          'Reason (R) is FALSE: Dilution of concentrated acid is a highly EXOTHERMIC process (releases intense heat that can cause splashing/burns), not endothermic. [0.5 Mark]',
        ],
        finalAnswer: '(c) Assertion (A) is true, but Reason (R) is false.',
      },
      {
        id: 'c10-2-cbq2',
        code: 'CBSE BOARD · ASSERTION–REASON 02',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Dry hydrogen chloride gas ($\\text{HCl}$) does not turn dry blue litmus paper red.  |  Reason (R): Separation of $\\text{H}^+$ ions from $\\text{HCl}$ molecules cannot occur in the absence of water.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Assertion (A) is TRUE: Confirmed directly by NCERT Activity 2.9 using anhydrous $\\text{CaCl}_2$ guard tube.',
          'Reason (R) is TRUE and directly explains (A): Acids exhibit acidic properties only when they ionise in water to form $\\text{H}_3\\text{O}^+$ ions.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
        equation: '\\text{HCl}(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_3\\text{O}^+(aq) + \\text{Cl}^-(aq)',
      },
      {
        id: 'c10-2-cbq3',
        code: 'CBSE BOARD · CHLOR-ALKALI PRODUCT IDENTIFICATION',
        questionType: 'Chlor-Alkali Identification',
        marks: 3,
        scenario:
          'Electricity is passed through a concentrated aqueous solution of sodium chloride (brine) in a membrane cell. A greenish-yellow gas G is liberated at the anode ($+$), a colourless gas H is liberated at the cathode ($-$), and an alkaline solution A is collected near the cathode. When gas G is passed over dry slaked lime, a white disinfecting powder P is formed.',
        question:
          '(a) Name the industrial process and identify G, H, A, and P.  (b) Write balanced chemical equations for BOTH the electrolysis of brine and the formation of powder P.',
        stepByStepAnalysis: [
          '(a) Process = Chlor-Alkali Process. G = Chlorine gas ($\\text{Cl}_2$ at anode), H = Hydrogen gas ($\\text{H}_2$ at cathode), A = Sodium hydroxide solution ($\\text{NaOH}(aq)$ near cathode), P = Bleaching powder / Calcium oxychloride ($\\text{CaOCl}_2$). [1.5 Marks]',
          '(b) Electrolysis of brine: $2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)$. [0.75 Mark]',
          'Formation of bleaching powder: $\\text{Ca(OH)}_2(s) + \\text{Cl}_2(g) \\longrightarrow \\text{CaOCl}_2(s) + \\text{H}_2\\text{O}(l)$. [0.75 Mark]',
        ],
        finalAnswer:
          'Chlor-Alkali Process; G = $\\text{Cl}_2$, H = $\\text{H}_2$, A = $\\text{NaOH}(aq)$, P = $\\text{CaOCl}_2$.',
        equation:
          '2\\text{NaCl}(aq) + 2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{Electricity}} 2\\text{NaOH}(aq) + \\text{Cl}_2(g) + \\text{H}_2(g)',
      },
      {
        id: 'c10-2-cbq4',
        code: 'CBSE BOARD · LIMEWATER EXCESS CO₂ REASONING',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'A student adds dilute $\\text{HCl}$ to powdered eggshell (mainly $\\text{CaCO}_3$) and bubbles the briskly evolving gas into freshly prepared limewater. The solution first turns milky white, but on continuing to pass the gas for several minutes, the milkiness disappears and the solution turns colourless again.',
        question:
          'Explain BOTH observations with balanced chemical equations for Step 1 (limited gas) and Step 2 (excess gas).',
        stepByStepAnalysis: [
          'Step 1 (Limited $\\text{CO}_2$): $\\text{CO}_2$ reacts with limewater ($\\text{Ca(OH)}_2$) to form insoluble white precipitate of calcium carbonate ($\\text{CaCO}_3$), making the solution milky. [1 Mark]',
          'Step 2 (Excess $\\text{CO}_2$): Excess $\\text{CO}_2$ reacts with the white $\\text{CaCO}_3$ suspension and water to form water-soluble calcium hydrogencarbonate ($\\text{Ca(HCO}_3)_2$), causing the milkiness to vanish. [1 Mark]',
        ],
        finalAnswer:
          'Step 1 forms insoluble white $\\text{CaCO}_3$; Step 2 converts it into water-soluble colourless $\\text{Ca(HCO}_3)_2$.',
        equation:
          '\\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\text{ (excess)} \\longrightarrow \\text{Ca(HCO}_3)_2(aq)\\text{ (soluble)}',
      },
      {
        id: 'c10-2-cbq5',
        code: 'CBSE BOARD · CASE-BASED QUESTION (pH IN EVERYDAY LIFE)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'A dental health survey recorded oral pH readings after consuming sugary snacks: initially mouth pH was $6.8$, but within 20 minutes it dropped to $5.1$. Separately, a patient complaining of burning stomach indigestion after a spicy meal was advised to take a spoonful of Milk of Magnesia ($\\text{pH } 10.0$).',
        question:
          '(i) Why did the oral pH fall to $5.1$, and what chemical compound in tooth enamel starts corroding below pH $5.5$? [1 Mark]  (ii) How does brushing with standard toothpaste prevent tooth decay? [1 Mark]  (iii) Name the chemical formula of Milk of Magnesia and write the balanced neutralisation equation occurring inside the stomach. [2 Marks]',
        stepByStepAnalysis: [
          '(i) Bacteria present in the mouth degrade residual sugar/food particles to produce acids, dropping mouth pH below $5.5$. Calcium hydroxyapatite (crystalline calcium phosphate) in tooth enamel begins to corrode. [1 Mark]',
          '(ii) Toothpastes are generally BASIC in nature; they neutralise the excess acid produced by oral bacteria and prevent enamel erosion. [1 Mark]',
          '(iii) Milk of Magnesia is Magnesium hydroxide, $\\text{Mg(OH)}_2$. It is a mild base (antacid) that safely neutralises excess hydrochloric acid in the stomach: $\\text{Mg(OH)}_2(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{MgCl}_2(aq) + 2\\text{H}_2\\text{O}(l)$. [2 Marks]',
        ],
        finalAnswer:
          '(i) Bacterial acid corrodes calcium hydroxyapatite; (ii) Basic toothpaste neutralises mouth acid; (iii) $\\text{Mg(OH)}_2 + 2\\text{HCl} \\longrightarrow \\text{MgCl}_2 + 2\\text{H}_2\\text{O}$.',
        equation:
          '\\text{Mg(OH)}_2(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{MgCl}_2(aq) + 2\\text{H}_2\\text{O}(l)',
      },
      {
        id: 'c10-2-cbq6',
        code: 'CBSE BOARD · SALT-X MYSTERY IDENTIFICATION',
        questionType: 'Salt Identification',
        marks: 3,
        scenario:
          'A white kitchen salt X is commonly added to pakoras to make them crisp and soft. On heating X strongly, it decomposes to leave a solid basic salt Y and releases a gas Z that turns limewater milky. Separately, a hospital orthopaedic technician mixes another white powder W with water so it rapidly sets into a hard solid cast around a fractured bone.',
        question:
          '(a) Identify X, Y, Z, and W with their chemical formulae.  (b) Write the thermal decomposition equation of X and the setting equation of W.  (c) How is Y converted into Washing Soda?',
        stepByStepAnalysis: [
          '(a) X = Baking soda ($\\text{NaHCO}_3$), Y = Sodium carbonate / Soda ash ($\\text{Na}_2\\text{CO}_3$), Z = Carbon dioxide ($\\text{CO}_2$), W = Plaster of Paris ($\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$). [1 Mark]',
          '(b) Heating X: $2\\text{NaHCO}_3(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$. Setting W: $\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\longrightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$. [1 Mark]',
          '(c) Recrystallisation of $\\text{Na}_2\\text{CO}_3$ (Y) in water yields Washing Soda: $\\text{Na}_2\\text{CO}_3(s) + 10\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}(s)$. [1 Mark]',
        ],
        finalAnswer:
          'X = $\\text{NaHCO}_3$, Y = $\\text{Na}_2\\text{CO}_3$, Z = $\\text{CO}_2$, W = $\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}$; recrystallising Y gives $\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$.',
        equation:
          '2\\text{NaHCO}_3(s) \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow',
      },
    ],
  },
  {
    id: 'c10-ch3',
    classId: '10',
    wingLabel: 'WING II · CLASS X',
    chapterNumber: 3,
    title: 'Metals and Non-metals',
    subtitle: 'Physical exceptions, amphoteric oxides, ionic bonding, metallurgy & corrosion',
    accessionCode: 'ACC. X.03 · METALLURGICAL SERIES',
    linkedSpecimenId: 'galvanic-cell',
    diagramType: 'electrolytic-refining',
    headerMeta: [
      'CBSE Board High-Yield',
      '5 Core Modules',
      '2 Visual Plates',
      'Metallurgy Route Picker & Ionic Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'Why does native gold gleam untouched in ancient vaults while iron railway bridges demand sacrificial zinc galvanisation, and why does molten salt conduct electricity when dry crystals cannot? The answers unite metallic exceptions, the reactivity hierarchy, electrostatic ionic lattices, and modern metallurgical extraction.',
    examKeywords: [
      'amphoteric oxides',
      'sodium aluminate',
      'sodium zincate',
      'anodising',
      'strong oxidising agent',
      'aqua regia',
      'electrostatic forces of attraction',
      'free mobile ions',
      'minerals',
      'ores',
      'gangue',
      'roasting',
      'calcination',
      'thermite reaction',
      'electrolytic reduction',
      'anode mud',
      'electrolytic refining',
      'galvanisation',
      'sacrificial protection',
      'amalgam',
      'solder',
      '22-carat gold',
    ],
    examinerChecklist: [
      'When writing amphoteric oxide equations, always balance both acid ($\\text{HCl}$) and alkali ($\\text{NaOH}$) reactions and name the complex salt: sodium aluminate ($\\text{NaAlO}_2$) or sodium zincate ($\\text{Na}_2\\text{ZnO}_2$).',
      'For Iron + Steam, always write magnetic oxide $\\text{Fe}_3\\text{O}_4(s)$ (never $\\text{Fe}_2\\text{O}_3$ or $\\text{FeO}$): $3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)$.',
      'In Metallurgy questions, strictly match ore type to heating method: Roasting = Sulphide ore + Excess air ($\\text{SO}_2$); Calcination = Carbonate ore + Limited air ($\\text{CO}_2$).',
      'In Electrolytic Refining, never swap electrodes: Thick Impure metal = Anode ($+$), Thin Pure metal = Cathode ($-$), Acidified salt solution = Electrolyte, and insoluble precious impurities (Au, Ag, Pt) settle as Anode Mud.',
    ],
    sections: [
      {
        heading: '01. Physical Properties & CBSE Board Exceptions',
        prose: [
          'Metals are typically lustrous, hard, malleable, ductile, sonorous solids with high melting points and high thermal/electrical conductivity, whereas non-metals are generally dull, brittle solids or gases with low melting points and poor conductivity.',
          'CBSE Board papers rarely ask generic definitions of malleability or ductility—instead, examiners almost always test the 7 classical NCERT physical exceptions summarized in the master placard below.',
        ],
        tables: [
          {
            title: 'CBSE BOARD EXCEPTIONS MASTER TABLE (HIGHEST 1-MARK PROBABILITY)',
            columns: ['Property / General Rule', 'Element Exception', 'Category', 'Board-Ready Fact'],
            rows: [
              [
                'Physical state at room temperature',
                'Mercury ($\\text{Hg}$)',
                'Metal',
                'Only metal that is liquid at room temperature (used in thermometers and amalgams).',
              ],
              [
                'Physical state at room temperature',
                'Bromine ($\\text{Br}_2$)',
                'Non-metal',
                'Only non-metal that is a reddish-brown liquid at room temperature.',
              ],
              [
                'High melting point of metals',
                'Gallium ($\\text{Ga}$) & Caesium ($\\text{Cs}$)',
                'Metals',
                'Very low melting points ($\\approx 29.8^\\circ\\text{C}$ & $28.5^\\circ\\text{C}$)—melt on the palm of your hand.',
              ],
              [
                'Hardness & density of metals',
                'Lithium ($\\text{Li}$), Sodium ($\\text{Na}$), Potassium ($\\text{K}$)',
                'Alkali Metals',
                'So soft they can be cut easily with a knife; low densities and low melting points.',
              ],
              [
                'Non-metals are non-lustrous',
                'Iodine ($\\text{I}_2$)',
                'Non-metal',
                'Possesses a distinct violet-black metallic lustre despite being a non-metal.',
              ],
              [
                'Non-metals are soft with low MP',
                'Diamond (Allotrope of $\\text{C}$)',
                'Non-metal',
                'Hardest known natural substance with an extraordinarily high melting and boiling point.',
              ],
              [
                'Non-metals are poor conductors',
                'Graphite (Allotrope of $\\text{C}$)',
                'Non-metal',
                'Good conductor of electricity due to free delocalised electrons between hexagonal layers.',
              ],
            ],
          },
        ],
        examTraps: [
          {
            title: 'EXAM TRAP · BEST vs. POOREST METALLIC CONDUCTORS',
            warning:
              'Silver ($\\text{Ag}$) and Copper ($\\text{Cu}$) are the BEST conductors of heat, whereas Lead ($\\text{Pb}$) and Mercury ($\\text{Hg}$) are comparatively POOR conductors of heat. Also, Gold ($\\text{Au}$) is the most malleable and most ductile metal ($1\\text{ g}$ of gold can be drawn into a $2\\text{ km}$ long wire).',
          },
        ],
        keyTerms: [
          {
            term: 'Malleability & Ductility',
            definition:
              'Malleability is the ability of metals to be beaten into thin sheets (Au, Ag, Al foil); ductility is the ability to be drawn into thin wires.',
          },
          {
            term: 'Allotropy',
            definition:
              'Existence of an element in two or more physical forms with different structures and physical properties (e.g., Diamond and Graphite are allotropes of carbon).',
          },
        ],
      },
      {
        heading: '02. Chemical Properties, Amphoteric Oxides & Reactivity Series',
        prose: [
          'Metals react with oxygen to form basic metal oxides, with water to produce metal hydroxides or oxides plus hydrogen gas, and with dilute acids to form salt and hydrogen. Non-metals form acidic or neutral oxides and do not displace hydrogen from dilute acids.',
          'The reactivity hierarchy governs every displacement reaction: a more reactive metal displaces a less reactive metal from its aqueous salt solution.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · AMPHOTERIC OXIDES & ANODISING',
            title: 'Amphoteric Oxides ($\\text{Al}_2\\text{O}_3$ and $\\text{ZnO}$)',
            body: 'Metal oxides that react with BOTH acids as well as bases to produce salts and water are called amphoteric oxides. Aluminium oxide ($\\text{Al}_2\\text{O}_3$) and zinc oxide ($\\text{ZnO}$) are the two canonical NCERT examples. Anodising is the industrial electrolytic process of forming a thick, protective oxide layer on aluminium by making clean aluminium the anode in dilute $\\text{H}_2\\text{SO}_4$—the evolved $\\text{O}_2$ thickens the $\\text{Al}_2\\text{O}_3$ film, which can be dyed attractively and resists corrosion.',
          },
        ],
        formulaCards: [
          {
            heading: 'MUST-KNOW REACTIONS · AMPHOTERIC OXIDES, WATER & DISPLACEMENT',
            items: [
              {
                label: 'Al₂O₃ Acting as a Base (with Acid)',
                latex: '\\text{Al}_2\\text{O}_3(s) + 6\\text{HCl}(aq) \\longrightarrow 2\\text{AlCl}_3(aq) + 3\\text{H}_2\\text{O}(l)',
                note: 'Forms soluble aluminium chloride + water',
              },
              {
                label: 'Al₂O₃ Acting as an Acid (with Alkali)',
                latex: '\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) \\longrightarrow 2\\text{NaAlO}_2(aq) + \\text{H}_2\\text{O}(l)',
                note: 'Forms sodium aluminate ($\\text{NaAlO}_2$) + water',
              },
              {
                label: 'ZnO Acting as Base & Acid',
                latex: '\\text{ZnO}(s) + 2\\text{HCl}(aq) \\longrightarrow \\text{ZnCl}_2(aq) + \\text{H}_2\\text{O}(l) \\quad ; \\quad \\text{ZnO}(s) + 2\\text{NaOH}(aq) \\longrightarrow \\text{Na}_2\\text{ZnO}_2(aq) + \\text{H}_2\\text{O}(l)',
                note: 'Forms zinc chloride with $\\text{HCl}$ and sodium zincate ($\\text{Na}_2\\text{ZnO}_2$) with $\\text{NaOH}$',
              },
              {
                label: 'Potassium & Calcium with Cold Water',
                latex: '2\\text{K}(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{KOH}(aq) + \\text{H}_2(g) + \\text{Heat} \\quad ; \\quad \\text{Ca}(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{H}_2(g)',
                note: 'K/Na ignite $\\text{H}_2$ violently; Ca reacts less violently and floats',
              },
              {
                label: 'Iron & Aluminium with Steam (Red-Hot)',
                latex: '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g) \\quad ; \\quad 2\\text{Al}(s) + 3\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Al}_2\\text{O}_3(s) + 3\\text{H}_2(g)',
                note: 'Metals reacting with steam form metal OXIDE (not hydroxide) + $\\text{H}_2$',
              },
              {
                label: 'Displacement by Reactivity Series',
                latex: '\\text{Fe}(s) + \\text{CuSO}_4(aq) \\longrightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\downarrow',
                note: 'Blue solution fades to pale green; reddish-brown Cu coats iron nail',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'TIERED REACTIVITY OF METALS WITH WATER (NCERT TABLE)',
            columns: ['Water Condition', 'Metals', 'Product Formed', 'Observable Behaviour'],
            rows: [
              [
                'Cold Water (Violent)',
                '$\\text{K}, \\text{Na}$',
                'Metal hydroxide + $\\text{H}_2(g)$ + High Heat',
                'Exothermic enough that evolved $\\text{H}_2$ immediately catches fire.',
              ],
              [
                'Cold Water (Less Violent)',
                '$\\text{Ca}$',
                '$\\text{Ca(OH)}_2(aq) + \\text{H}_2(g)$',
                'Heat is insufficient to ignite $\\text{H}_2$; calcium starts floating.',
              ],
              [
                'Hot Water Only',
                '$\\text{Mg}$',
                '$\\text{Mg(OH)}_2(aq) + \\text{H}_2(g)$',
                'Does not react with cold water; reacts with hot water and floats.',
              ],
              [
                'Steam Only',
                '$\\text{Al}, \\text{Fe}, \\text{Zn}$',
                'Metal oxide ($\\text{Al}_2\\text{O}_3, \\text{Fe}_3\\text{O}_4, \\text{ZnO}$) + $\\text{H}_2(g)$',
                'No reaction with cold or hot water; forms oxide with steam.',
              ],
              [
                'No Reaction At All',
                '$\\text{Pb}, \\text{Cu}, \\text{Ag}, \\text{Au}$',
                'No reaction even with steam',
                'Positioned at or below hydrogen/low end of reactivity series.',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why do Calcium (in cold water) and Magnesium (in hot water) start floating during reaction?',
            points: [
              'Both calcium and magnesium react with water to evolve bubbles of hydrogen gas ($\\text{H}_2$) without igniting.',
              'The bubbles of $\\text{H}_2$ gas formed stick to the surface of the metal pieces, increasing buoyancy and making the metal float on water.',
            ],
          },
        ],
        examTraps: [
          {
            title: 'EXAM TRAP · NITRIC ACID ($\\text{HNO}_3$) EXCEPTION & AQUA REGIA',
            warning:
              'Hydrogen gas is NOT evolved when most metals react with nitric acid ($\\text{HNO}_3$) because $\\text{HNO}_3$ is a strong oxidising agent—it oxidises the $\\text{H}_2$ produced to water ($\\text{H}_2\\text{O}$) and itself gets reduced to nitrogen oxides ($\\text{N}_2\\text{O}$, $\\text{NO}$, or $\\text{NO}_2$). EXCEPTION: Magnesium ($\\text{Mg}$) and Manganese ($\\text{Mn}$) react with VERY DILUTE $\\text{HNO}_3$ to evolve $\\text{H}_2$ gas! Meanwhile, Aqua Regia ("Royal Water") is a freshly prepared $3:1$ mixture of concentrated $\\text{HCl}$ and concentrated $\\text{HNO}_3$ that can dissolve noble metals like Gold ($\\text{Au}$) and Platinum ($\\text{Pt}$).',
            equations: [
              {
                label: 'Exception with Very Dilute HNO₃',
                latex: '\\text{Mg}(s) + 2\\text{HNO}_3(\\text{very dil.}) \\longrightarrow \\text{Mg(NO}_3)_2(aq) + \\text{H}_2(g)\\uparrow',
              },
            ],
          },
        ],
      },
      {
        heading: '03. Ionic Bonding & Properties of Ionic Compounds',
        prose: [
          'Metals have 1, 2, or 3 valence electrons and achieve a stable noble-gas octet by losing electrons to form positively charged cations (e.g., $\\text{Na}^+$, $\\text{Mg}^{2+}$). Non-metals have 5, 6, or 7 valence electrons and gain electrons to form negatively charged anions (e.g., $\\text{Cl}^-$, $\\text{O}^{2-}$).',
          'The complete transfer of electrons from a metal atom to a non-metal atom creates oppositely charged ions held together in a rigid three-dimensional crystal lattice by powerful electrostatic forces of attraction.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · ELECTROVALENT BONDING',
            title: 'Ionic (Electrovalent) Compounds',
            body: 'Compounds formed by the transfer of electrons from a metal to a non-metal are known as ionic or electrovalent compounds. They do NOT exist as discrete molecules; instead, they form crystalline aggregates of oppositely charged cations and anions ($\\text{Na}^+\\text{Cl}^-$, $\\text{Mg}^{2+}\\text{O}^{2-}$).',
            equation: '\\text{Na}(2,8,1) \\longrightarrow \\text{Na}^+(2,8) + e^- \\quad ; \\quad \\text{Cl}(2,8,7) + e^- \\longrightarrow \\text{Cl}^-(2,8,8)',
          },
        ],
        miniCards: {
          heading: 'FOUR CORE PROPERTIES OF IONIC COMPOUNDS (NCERT ACTIVITY 3.13)',
          columns: 2,
          items: [
            {
              badge: '01 · PHYSICAL NATURE',
              title: 'Hard, Brittle Crystalline Solids',
              body: 'Strong inter-ionic electrostatic attraction packs ions tightly into hard solids. However, applying sharp pressure shifts ion layers so like charges face each other and repel, causing the crystal to shatter (brittle).',
              highlight: 'Hard yet brittle under impact',
            },
            {
              badge: '02 · THERMAL STABILITY',
              title: 'High Melting & Boiling Points',
              body: 'A large amount of thermal energy is required to overcome the strong electrostatic forces of attraction holding cations and anions together in the 3D crystal lattice.',
              highlight: 'NaCl MP = 1074 K  ·  MgCl₂ MP = 981 K',
            },
            {
              badge: '03 · SOLUBILITY',
              title: 'Soluble in Water, Insoluble in Kerosene',
              body: 'Polar water molecules stabilise and hydrate separated cations and anions, whereas non-polar organic solvents such as kerosene and petrol cannot weaken inter-ionic attractions.',
              highlight: 'Water: Soluble  ·  Kerosene / Petrol: Insoluble',
            },
            {
              badge: '04 · ELECTRICAL CONDUCTION',
              title: 'Conducts in Molten / Aqueous State Only',
              body: 'Conduction of electricity requires the movement of charged particles. Free mobile ions exist only when the ionic lattice breaks down upon melting or dissolving in water.',
              highlight: 'Solid: Insulator  ·  Molten / (aq): Conductor',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS · GUARANTEED QUESTION',
            question:
              'Why does solid sodium chloride ($\\text{NaCl}$) NOT conduct electricity, whereas molten $\\text{NaCl}$ or aqueous $\\text{NaCl}$ solution conducts electricity readily?',
            points: [
              'In the solid state, $\\text{Na}^+$ and $\\text{Cl}^-$ ions are tightly locked in fixed positions by strong electrostatic forces of attraction and cannot move freely—hence no electric current flows.',
              'In the molten state (heat overcomes electrostatic attraction) or aqueous solution (water separates ions), the ions become free and mobile to migrate toward opposite electrodes, conducting electricity.',
            ],
          },
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why do ionic compounds like $\\text{MgO}$ and $\\text{NaCl}$ have very high melting and boiling points?',
            points: [
              'Ionic compounds consist of oppositely charged ions held together by very strong inter-ionic electrostatic forces of attraction throughout the crystal lattice.',
              'A considerable amount of heat energy is required to break these strong electrostatic attractions, giving them high melting and boiling points.',
            ],
          },
        ],
      },
      {
        heading: '04. Occurrence of Metals & Metallurgy (Extraction)',
        prose: [
          'The Earth’s crust is the primary source of metals, while seawater supplies soluble salts like $\\text{NaCl}$ and $\\text{MgCl}_2$. Unreactive metals at the bottom of the activity series (Au, Pt, Ag, Cu) are often found in the free (native) state, whereas medium- and high-reactivity metals occur as combined oxides, sulphides, carbonates, or chlorides.',
          'Metallurgical extraction follows a strict three-tier strategy determined by the metal’s position in the reactivity series, followed by electrolytic refining to obtain $99.9\\%$ pure metal.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · METALLURGICAL VOCABULARY',
            title: 'Minerals, Ores & Gangue',
            body: 'Minerals are naturally occurring elements or compounds present in the Earth’s crust. Ores are those specific minerals that contain a very high percentage of a particular metal from which the metal can be profitably and conveniently extracted. Gangue refers to unwanted earthy impurities such as soil, sand, and rocky matter mined along with an ore—removed first during Concentration (Enrichment) of Ore.',
          },
        ],
        tables: [
          {
            title: 'ROASTING vs. CALCINATION (MEDIUM-REACTIVITY ORES)',
            columns: ['Feature', 'Roasting', 'Calcination'],
            rows: [
              ['Ore Type', 'Sulphide ores (e.g., Zinc blende $\\text{ZnS}$, Cinnabar $\\text{HgS}$)', 'Carbonate ores (e.g., Calamine $\\text{ZnCO}_3$)'],
              ['Air Supply', 'Heated strongly in the PRESENCE of excess air ($\\text{O}_2$)', 'Heated strongly in LIMITED air (or absence of air)'],
              ['Gas Evolved', 'Sulphur dioxide ($\\text{SO}_2$) — pungent smell', 'Carbon dioxide ($\\text{CO}_2$) — turns lime water milky'],
              [
                'Balanced Equation',
                '$2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{ZnO}(s) + 2\\text{SO}_2(g)$',
                '$\\text{ZnCO}_3(s) \\xrightarrow{\\Delta} \\text{ZnO}(s) + \\text{CO}_2(g)$',
              ],
            ],
          },
        ],
        formulaCards: [
          {
            heading: 'METALLURGY EXTRACTION PATHWAYS ACROSS THE REACTIVITY SERIES',
            items: [
              {
                label: 'Low Reactivity · Cinnabar (HgS) to Mercury',
                latex: '2\\text{HgS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{HgO}(s) + 2\\text{SO}_2(g) \\quad ; \\quad 2\\text{HgO}(s) \\xrightarrow{\\Delta} 2\\text{Hg}(l) + \\text{O}_2(g)',
                note: 'Heating alone reduces oxides of low-reactivity metals (Hg, Cu)',
              },
              {
                label: 'Low Reactivity · Copper Glance (Cu₂S) Auto-Reduction',
                latex: '2\\text{Cu}_2\\text{S}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{Cu}_2\\text{O}(s) + 2\\text{SO}_2(g) \\quad ; \\quad 2\\text{Cu}_2\\text{O}(s) + \\text{Cu}_2\\text{S}(s) \\xrightarrow{\\Delta} 6\\text{Cu}(s) + \\text{SO}_2(g)',
                note: 'Auto-reduction without carbon yields metallic copper',
              },
              {
                label: 'Medium Reactivity · Carbon Reduction of Zinc Oxide',
                latex: '\\text{ZnO}(s) + \\text{C}(s) \\xrightarrow{\\Delta} \\text{Zn}(s) + \\text{CO}(g)',
                note: 'Coke (carbon) reduces oxides of Zn, Fe, Pb after roasting/calcination',
              },
              {
                label: 'Thermite Reaction (Joining Cracked Railway Tracks)',
                latex: '\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
                note: 'Highly exothermic displacement by Al produces MOLTEN iron ($\\text{Fe}(l)$)',
              },
              {
                label: 'High Reactivity · Electrolysis of Molten NaCl',
                latex: '\\text{Cathode }(-):\\ \\text{Na}^+ + e^- \\longrightarrow \\text{Na}(l) \\quad ; \\quad \\text{Anode }(+):\\ 2\\text{Cl}^- \\longrightarrow \\text{Cl}_2(g) + 2e^-',
                note: 'K, Na, Ca, Mg, Al require electrolytic reduction of molten chlorides/oxides',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why are sulphide and carbonate ores converted into metal oxides prior to reduction?',
            points: [
              'Obtaining a pure metal directly from its metal oxide is thermodynamically much easier and more economical than reducing a metal sulphide or carbonate directly.',
              'Therefore, sulphide ores are first roasted and carbonate ores are first calcined into oxides, which are then reduced using carbon or a more reactive metal like aluminium.',
            ],
          },
        ],
        examTraps: [
          {
            title: 'EXAM TRAP · WHY CARBON CANNOT REDUCE Na₂O, MgO, CaO, OR Al₂O₃',
            warning:
              'Highly reactive metals (K, Na, Ca, Mg, Al) have a GREATER AFFINITY FOR OXYGEN than carbon does. Therefore, carbon cannot strip oxygen away from their oxides! They must be extracted by electrolytic reduction of their molten chlorides (for Na, Mg, Ca) or molten oxide ($\\text{Al}_2\\text{O}_3$ for Al). Never write electrolysis of aqueous $\\text{NaCl}$ for extracting sodium metal—aqueous $\\text{NaCl}$ yields $\\text{H}_2$ and $\\text{NaOH}$ instead!',
          },
        ],
      },
      {
        heading: '05. Corrosion, Prevention & Alloys',
        prose: [
          'Corrosion is the slow, gradual destruction of metal surfaces caused by chemical attack from atmospheric gases (oxygen, moisture, $\\text{CO}_2$, or $\\text{H}_2\\text{S}$). Preventing corrosion saves billions in infrastructure annually through barrier coatings, sacrificial galvanisation, and alloying.',
          'An alloy is a homogeneous mixture of two or more metals, or a metal and a non-metal, prepared by first melting the primary metal and then dissolving the other elements in definite proportions before cooling.',
        ],
        miniCards: {
          heading: 'THREE CANONICAL CBSE BOARD CORROSION EXAMPLES',
          columns: 3,
          items: [
            {
              badge: 'SILVER (Ag)',
              title: 'Black Tarnish — $\\text{Ag}_2\\text{S}$',
              body: 'Silver articles turn black after prolonged exposure to air because silver reacts with trace hydrogen sulphide ($\\text{H}_2\\text{S}$) gas in air to form a black coating of silver sulphide.',
              highlight: 'Formula: Ag₂S (Black)',
            },
            {
              badge: 'COPPER (Cu)',
              title: 'Green Patina — Basic Copper Carbonate',
              body: 'Copper reacts slowly with moist carbon dioxide ($\\text{CO}_2 + \\text{H}_2\\text{O} + \\text{O}_2$) in air, losing its shiny brown surface and acquiring a green coat of basic copper carbonate.',
              highlight: 'Formula: CuCO₃·Cu(OH)₂ (Green)',
            },
            {
              badge: 'IRON (Fe)',
              title: 'Reddish-Brown Rust — Hydrated $\\text{Fe}_2\\text{O}_3$',
              body: 'Exposed simultaneously to BOTH air ($\\text{O}_2$) and moisture ($\\text{H}_2\\text{O}$), iron develops a porous, flaky reddish-brown coating of rust ($\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$).',
              highlight: 'Requires BOTH O₂ and H₂O',
            },
          ],
        },
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why does a galvanised iron article remain protected against rusting even if its zinc coating is broken or scratched?',
            points: [
              'Galvanisation coats steel or iron with a thin protective layer of zinc ($\\text{Zn}$).',
              'Because zinc is MORE REACTIVE than iron in the reactivity series, even if the coating is scratched, zinc preferentially oxidises (corrodes sacrificially) in place of iron, protecting the underlying iron.',
            ],
          },
        ],
        tables: [
          {
            title: 'ALLOYS QUICK REFERENCE TABLE (CBSE 1-MARK & 2-MARK FAVOURITES)',
            columns: ['Alloy Name', 'Composition', 'Key Property & Board Application'],
            rows: [
              [
                'Stainless Steel',
                'Iron ($\\text{Fe}$) + Nickel ($\\text{Ni}$) + Chromium ($\\text{Cr}$) (+ trace $\\text{C}$)',
                'Hard and completely rust-resistant; surgical instruments, kitchenware, and appliances.',
              ],
              [
                'Brass',
                'Copper ($\\text{Cu}$) + Zinc ($\\text{Zn}$)',
                'Lower electrical conductivity than pure Cu; corrosion-resistant hardware & musical instruments.',
              ],
              [
                'Bronze',
                'Copper ($\\text{Cu}$) + Tin ($\\text{Sn}$)',
                'Hard, durable, and low friction; statues, coins, medals, and ship propellers.',
              ],
              [
                'Solder',
                'Lead ($\\text{Pb}$) + Tin ($\\text{Sn}$)',
                'Very low melting point; used for welding electrical wires together on circuit boards.',
              ],
              [
                'Amalgam',
                'Mercury ($\\text{Hg}$) + any other metal (e.g., $\\text{Na}$, $\\text{Ag}$)',
                'Any alloy in which one of the constituent metals is mercury (e.g., dental amalgam).',
              ],
              [
                '22-Carat Gold',
                '22 parts pure Gold ($\\text{Au}$) + 2 parts Copper ($\\text{Cu}$) or Silver ($\\text{Ag}$)',
                'Pure 24-carat gold is too soft for jewellery; alloying makes it hard and durable.',
              ],
            ],
          },
        ],
        examTraps: [
          {
            title: 'EXAM TRAP · PURE IRON & ALLOY CONDUCTIVITY',
            warning:
              'Pure iron is very soft and stretches easily when hot—mixing just $0.05\\%$ carbon makes it hard and strong! Also remember NCERT’s key alloy property: the electrical conductivity and melting point of an alloy are LESS than those of its constituent pure metals (e.g., Brass and Bronze conduct far less electricity than pure Copper).',
          },
        ],
      },
    ],
    inquiryFlipCards: [
      {
        id: 'c10-ch3-why-1',
        promptNumber: 'WHY #01',
        contextTag: 'Amphoteric Oxide & Anodising',
        question: 'Why does aluminium—despite being highly reactive—not corrode rapidly like iron in moist air?',
        answer:
          'Aluminium reacts immediately with atmospheric oxygen to form an ultra-thin, tough, non-porous, adherent film of aluminium oxide ($\\text{Al}_2\\text{O}_3$) that seals the surface and prevents further oxidation of the metal beneath.',
        cbseKeywords: 'non-porous adherent Al₂O₃ protective oxide layer',
      },
      {
        id: 'c10-ch3-why-2',
        promptNumber: 'WHY #02',
        contextTag: 'Acids & Oxidising Agent',
        question: 'Why does copper not release hydrogen gas with dilute HCl, and why does zinc fail to evolve H₂ with dilute HNO₃?',
        answer:
          'Copper lies BELOW hydrogen in the reactivity series, so it cannot displace $\\text{H}_2$ from dilute $\\text{HCl}$. With $\\text{HNO}_3$, nitric acid is a strong oxidising agent that oxidises any $\\text{H}_2$ formed immediately into $\\text{H}_2\\text{O}$ (only Mg and Mn evolve $\\text{H}_2$ with very dilute $\\text{HNO}_3$).',
        cbseKeywords: 'below hydrogen; strong oxidising agent; Mg & Mn exception',
      },
      {
        id: 'c10-ch3-why-3',
        promptNumber: 'WHY #03',
        contextTag: 'Electrolytic Reduction',
        question: 'Why is sodium extracted by electrolysing MOLTEN NaCl rather than reducing Na₂O with carbon or electrolysing aqueous NaCl?',
        answer:
          'Sodium has a higher affinity for oxygen than carbon, so carbon cannot reduce $\\text{Na}_2\\text{O}$. In aqueous $\\text{NaCl}$, water is reduced to $\\text{H}_2$ at the cathode instead of $\\text{Na}^+$; hence MOLTEN $\\text{NaCl}$ electrolysis is essential.',
        cbseKeywords: 'greater affinity for oxygen than carbon; molten chloride electrolysis',
      },
      {
        id: 'c10-ch3-why-4',
        promptNumber: 'WHY #04',
        contextTag: 'Alloying & Electrical Wires',
        question: 'Why is solder used for welding electrical wires, whereas pure copper is used for making electrical cables instead of brass or bronze?',
        answer:
          'Solder (Pb + Sn) has a very low melting point ideal for joining wires safely. Pure copper has much higher electrical conductivity than its alloys brass (Cu + Zn) and bronze (Cu + Sn), because alloying lowers electrical conductivity.',
        cbseKeywords: 'low melting point of solder; alloys have lower electrical conductivity',
      },
    ],
    contrastComparisons: [
      {
        id: 'c10-ch3-contrast-1',
        leftTitle: 'Roasting (Sulphide Ores)',
        rightTitle: 'Calcination (Carbonate Ores)',
        leftPoints: [
          'Used for sulphide ores such as Zinc blende ($\\text{ZnS}$) and Cinnabar ($\\text{HgS}$).',
          'Ore is heated strongly in the PRESENCE of excess air ($\\text{O}_2$).',
          'Releases pungent sulphur dioxide gas ($\\text{SO}_2$).',
        ],
        rightPoints: [
          'Used for carbonate ores such as Calamine ($\\text{ZnCO}_3$).',
          'Ore is heated strongly in LIMITED air (or absence of air).',
          'Releases carbon dioxide gas ($\\text{CO}_2$) that turns lime water milky.',
        ],
        examTakeaway:
          'Both convert the enriched ore into a metal oxide ($\\text{ZnO}$) so it can be reduced easily by carbon.',
      },
      {
        id: 'c10-ch3-contrast-2',
        leftTitle: 'Electrolytic Reduction',
        rightTitle: 'Electrolytic Refining',
        leftPoints: [
          'Extracts highly reactive metals (K, Na, Ca, Mg, Al) from their MOLTEN ores.',
          'Uses inert electrodes; pure molten metal deposits at cathode ($-$) and $\\text{Cl}_2$/$\\text{O}_2$ at anode ($+$).',
          'Primary extraction step for top-of-series metals.',
        ],
        rightPoints: [
          'Purifies already-extracted crude metals (Cu, Zn, Sn, Ni, Ag, Au) to $99.9\\%$ purity.',
          'Anode ($+$) = Thick impure metal; Cathode ($-$) = Thin pure metal; Electrolyte = acidified salt solution.',
          'Precious impurities (Au, Ag, Pt) settle below anode as Anode Mud.',
        ],
        examTakeaway:
          'Never confuse the two in Board answers: Reduction extracts molten Na/Al from ore; Refining purifies crude Cu/Zn.',
      },
    ],
    masteryCheck: [
      {
        id: 'c10-ch3-mc1',
        category: 'Conceptual',
        prompt: 'Which pair of oxides are both amphoteric (reacting with both dilute HCl and NaOH)?',
        options: [
          'Na₂O and K₂O',
          'Al₂O₃ and ZnO',
          'MgO and CaO',
          'CuO and Fe₂O₃',
        ],
        correctIndex: 1,
        explanation: [
          'Both $\\text{Al}_2\\text{O}_3$ and $\\text{ZnO}$ react with acids to form chloride salts and with $\\text{NaOH}$ to form sodium aluminate ($\\text{NaAlO}_2$) and sodium zincate ($\\text{Na}_2\\text{ZnO}_2$).',
        ],
        equationLatex: '\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\longrightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}',
      },
      {
        id: 'c10-ch3-mc2',
        category: 'Conceptual',
        prompt: 'Which two metals evolve hydrogen gas when treated with VERY DILUTE nitric acid (HNO₃)?',
        options: [
          'Copper (Cu) and Silver (Ag)',
          'Iron (Fe) and Zinc (Zn)',
          'Magnesium (Mg) and Manganese (Mn)',
          'Sodium (Na) and Potassium (K)',
        ],
        correctIndex: 2,
        explanation: [
          'Nitric acid is a strong oxidising agent that normally oxidises $\\text{H}_2$ to $\\text{H}_2\\text{O}$.',
          'NCERT explicitly highlights Magnesium ($\\text{Mg}$) and Manganese ($\\text{Mn}$) as the two exceptions with very dilute $\\text{HNO}_3$.',
        ],
        equationLatex: '\\text{Mn}(s) + 2\\text{HNO}_3(\\text{very dil.}) \\longrightarrow \\text{Mn(NO}_3)_2(aq) + \\text{H}_2(g)',
      },
      {
        id: 'c10-ch3-mc3',
        category: 'Assertion–Reason',
        prompt: 'Evaluate the Assertion and Reason regarding ionic compounds:',
        assertion: 'Solid sodium chloride does not conduct electricity, but molten sodium chloride conducts electricity.',
        reason: 'In the molten state, electrostatic forces between oppositely charged ions are overcome by heat, making ions free to move.',
        options: [
          'Both A and R are true, and R is the correct explanation of A',
          'Both A and R are true, but R is NOT the correct explanation of A',
          'A is true, but R is false',
          'A is false, but R is true',
        ],
        correctIndex: 0,
        explanation: [
          'Ionic solids have ions locked in a rigid crystal lattice, whereas melting frees $\\text{Na}^+$ and $\\text{Cl}^-$ ions to conduct electric current.',
        ],
      },
      {
        id: 'c10-ch3-mc4',
        category: 'Conceptual',
        prompt: 'In the electrolytic refining of crude copper (NCERT Fig. 3.12), which setup is completely correct?',
        options: [
          'Anode: Pure Cu  ·  Cathode: Impure Cu  ·  Electrolyte: CuSO₄(aq)',
          'Anode: Impure Cu  ·  Cathode: Pure Cu  ·  Electrolyte: Acidified CuSO₄(aq)',
          'Anode: Graphite  ·  Cathode: Impure Cu  ·  Electrolyte: Molten CuCl₂',
          'Anode: Impure Cu  ·  Cathode: Zinc  ·  Electrolyte: Dilute H₂SO₄',
        ],
        correctIndex: 1,
        explanation: [
          'Thick impure copper is made the Anode ($+$), thin pure copper is the Cathode ($-$), and acidified $\\text{CuSO}_4(aq)$ is the electrolyte.',
          'Pure copper dissolves from the anode and deposits on the cathode, while insoluble noble impurities collect as anode mud.',
        ],
      },
      {
        id: 'c10-ch3-mc5',
        category: 'Case-Based',
        caseContext:
          'Three corked test tubes with clean iron nails are kept for 5 days: Tube A (tap water + air), Tube B (boiled distilled water + floating oil layer), Tube C (dry air + anhydrous CaCl₂).',
        prompt: 'In which test tube(s) will reddish-brown rust appear on the iron nails?',
        options: [
          'Tube A and Tube B only',
          'Tube A and Tube C only',
          'Tube A only',
          'All three tubes A, B, and C',
        ],
        correctIndex: 2,
        explanation: [
          'Rusting requires BOTH air ($\\text{O}_2$) and moisture ($\\text{H}_2\\text{O}$) simultaneously. Tube B lacks dissolved $\\text{O}_2$ (blocked by oil), and Tube C lacks moisture (absorbed by anhydrous $\\text{CaCl}_2$).',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class X Board · Ch 3 High-Yield Revision Sheet',
      tabLabel: 'Short Notes (CBSE Board)',
      boardStyle: true,
      snapshot: [
        '7 Must-Know Exceptions: Hg (liquid metal), Br₂ (liquid non-metal), Ga/Cs (melt on palm), Li/Na/K (cut with knife), I₂ (lustrous non-metal), Diamond (hardest natural substance), Graphite (conducts electricity).',
        'Amphoteric oxides (Al₂O₃, ZnO) react with BOTH HCl and NaOH; HNO₃ oxidises H₂ to H₂O except with Mg & Mn (very dil. HNO₃); Aqua Regia = 3:1 conc. HCl : conc. HNO₃.',
        'Ionic compounds are hard, brittle solids with high MP/BP, soluble in water (not kerosene), conducting electricity ONLY in molten or aqueous states (free mobile ions).',
        'Metallurgy: Low reactivity (HgS, Cu₂S) → Heat alone; Medium (ZnS Roast / ZnCO₃ Calcine → C reduction; Thermite Fe₂O₃ + 2Al); High (K–Al) → Electrolysis of molten salts; Refining → Impure Anode (+), Pure Cathode (−).',
        'Corrosion: Silver → Ag₂S (black); Copper → CuCO₃·Cu(OH)₂ (green); Iron → Fe₂O₃·xH₂O (reddish-brown, requires BOTH O₂ & H₂O); Galvanisation protects iron sacrificially with Zn.',
      ],
      definitions: [
        {
          term: 'Amphoteric Oxide',
          text: 'Metal oxide reacting with both acids and bases to yield salt and water (Al₂O₃ and ZnO).',
          latex: '\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) \\longrightarrow 2\\text{NaAlO}_2(aq) + \\text{H}_2\\text{O}(l)',
        },
        {
          term: 'Mineral, Ore & Gangue',
          text: 'Naturally occurring compounds are minerals; minerals from which metal is profitably extracted are ores; earthy/sandy impurities mined with ore are gangue.',
        },
        {
          term: 'Roasting vs. Calcination',
          text: 'Roasting heats sulphide ores strongly in excess air (gives SO₂); calcination heats carbonate ores strongly in limited air (gives CO₂).',
        },
        {
          term: 'Thermite Reaction',
          text: 'Highly exothermic displacement of iron(III) oxide by aluminium powder producing molten iron used to join railway tracks.',
          latex: '\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
        },
        {
          term: 'Galvanisation & Alloy',
          text: 'Galvanisation coats iron with protective zinc; an alloy is a homogeneous mixture of two or more metals (or metal + non-metal).',
        },
      ],
      formulas: [
        {
          label: 'Amphoteric Al₂O₃ with HCl & NaOH',
          latex: '\\text{Al}_2\\text{O}_3(s) + 6\\text{HCl}(aq) \\longrightarrow 2\\text{AlCl}_3(aq) + 3\\text{H}_2\\text{O}(l) \\quad ; \\quad \\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) \\longrightarrow 2\\text{NaAlO}_2(aq) + \\text{H}_2\\text{O}(l)',
          observableChange: 'White Al₂O₃ dissolves in both acid and alkali to form colourless solutions',
        },
        {
          label: 'Iron with Steam (Magnetic Oxide)',
          latex: '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)',
          observableChange: 'Forms black magnetic oxide Fe₃O₄ and flammable H₂ gas',
        },
        {
          label: 'Roasting (ZnS) & Calcination (ZnCO₃)',
          latex: '2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{ZnO}(s) + 2\\text{SO}_2(g) \\quad ; \\quad \\text{ZnCO}_3(s) \\xrightarrow{\\Delta} \\text{ZnO}(s) + \\text{CO}_2(g)',
          observableChange: 'Roasting gives pungent SO₂; Calcination gives CO₂ (milky lime water)',
        },
        {
          label: 'Cinnabar Extraction (Low Reactivity)',
          latex: '2\\text{HgS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{HgO}(s) + 2\\text{SO}_2(g) \\quad ; \\quad 2\\text{HgO}(s) \\xrightarrow{\\Delta} 2\\text{Hg}(l) + \\text{O}_2(g)',
          observableChange: 'Red HgS yields silvery liquid mercury directly upon heating',
        },
        {
          label: 'Thermite Welding (Railway Tracks)',
          latex: '\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
          observableChange: 'White-hot sparks; white-hot molten liquid iron Fe(l) pours into cracks',
        },
        {
          label: 'Electrolytic Refining of Copper',
          latex: '\\text{Anode }(+):\\ \\text{Cu}(s) \\rightarrow \\text{Cu}^{2+}(aq) + 2e^- \\quad ; \\quad \\text{Cathode }(-):\\ \\text{Cu}^{2+}(aq) + 2e^- \\rightarrow \\text{Cu}(s)',
          observableChange: 'Impure anode thins; pure cathode thickens; Au/Ag/Pt settle as anode mud',
        },
      ],
      ncertActivities: [
        {
          activityNumber: 'Activity 3.10',
          title: 'Metals with Cold Water, Hot Water & Steam',
          observation: 'K/Na catch fire with cold water; Ca floats in cold water; Mg floats in hot water; Al/Fe/Zn react only with steam; Cu/Ag/Au do not react.',
          latex: '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)',
        },
        {
          activityNumber: 'Activity 3.13',
          title: 'Properties of Ionic Compounds (NaCl, KI, BaCl₂)',
          observation: 'High MP (do not melt easily on spatula), soluble in water, insoluble in kerosene/petrol, conduct electricity in aqueous solution.',
        },
        {
          activityNumber: 'Activity 3.14',
          title: 'Conditions for Rusting of Iron (3-Tube Proof)',
          observation: 'Tube A (Air + Water) rusts; Tube B (Boiled water + Oil layer) and Tube C (Dry air + Anhydrous CaCl₂) show NO rust.',
          latex: '4\\text{Fe}(s) + 3\\text{O}_2(g) + 2x\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}(s)',
        },
      ],
      comparisonTable: {
        title: 'Reactivity Tier vs. Metallurgical Extraction Route',
        columns: ['Reactivity Tier', 'Representative Metals', 'Extraction Method'],
        rows: [
          ['High Reactivity (Top)', 'K, Na, Ca, Mg, Al', 'Electrolytic reduction of molten chlorides / oxides'],
          ['Medium Reactivity (Middle)', 'Zn, Fe, Pb, Cu (sulphides/carbonates)', 'Roasting (sulphide) or Calcination (carbonate) → Reduction with C or Al'],
          ['Low Reactivity (Bottom)', 'Hg, Cu (as Cu₂S), Ag, Au', 'Heating alone in air (HgS, Cu₂S) or found in native state (Au, Pt)'],
        ],
      },
      extraTables: [
        {
          title: 'High-Frequency Board Alloys',
          columns: ['Alloy', 'Constituents', 'Primary Use'],
          rows: [
            ['Stainless Steel', 'Fe + Ni + Cr (+ trace C)', 'Rust-free utensils & surgical tools'],
            ['Brass / Bronze', 'Cu + Zn  /  Cu + Sn', 'Hardware, statues, coins & medals'],
            ['Solder', 'Pb + Sn (Low MP)', 'Welding electrical wires'],
            ['22-Carat Gold', '22 parts Au + 2 parts Cu or Ag', 'Hard, durable jewellery'],
          ],
        },
      ],
      examPointers: [
        {
          title: 'Sodium & Potassium Stored in Kerosene',
          detail: 'They react violently and exothermically with air and moisture, catching fire spontaneously; kerosene prevents contact with air and water.',
        },
        {
          title: 'Why Carbon Cannot Reduce Al₂O₃ / Na₂O',
          detail: 'Metals at the top of the reactivity series have a stronger affinity for oxygen than carbon does, so electrolytic reduction of molten ore is mandatory.',
        },
        {
          title: 'Why Copper (Not Steel) for Hot Water Tanks',
          detail: 'Copper does not react with cold water, hot water, or steam, whereas iron in steel reacts with steam to corrode the tank.',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c10-3-sol1',
        questionNumber: 'NCERT INTEXT 3.2',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why is sodium kept immersed in kerosene oil?',
        solutionSteps: [
          'Sodium ($\\text{Na}$) is an extraordinarily reactive metal positioned near the top of the reactivity series.',
          'If left exposed in the open, it reacts vigorously and exothermically with atmospheric oxygen ($\\text{O}_2$) and moisture ($\\text{H}_2\\text{O}$), generating enough heat to catch fire spontaneously.',
          'Since sodium neither reacts with nor dissolves in kerosene oil (and sinks beneath it), immersing sodium in kerosene cuts off contact with air and moisture to prevent accidental fires.',
        ],
        equation: '4\\text{Na}(s) + \\text{O}_2(g) \\longrightarrow 2\\text{Na}_2\\text{O}(s) \\quad ; \\quad 2\\text{Na}(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{NaOH}(aq) + \\text{H}_2(g) + \\text{Heat}',
      },
      {
        id: 'c10-3-sol2',
        questionNumber: 'NCERT INTEXT 3.3',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Write balanced chemical equations for the reactions of: (i) Iron with steam, (ii) Calcium and Potassium with water.',
        solutionSteps: [
          '(i) Red-hot iron reacts with steam (gaseous water) to form black magnetic iron(II,III) oxide ($\\text{Fe}_3\\text{O}_4$) and hydrogen gas: $3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)$.',
          '(ii-a) Calcium reacts moderately with cold water to form calcium hydroxide and hydrogen gas (bubbles stick to Ca, causing it to float): $\\text{Ca}(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow \\text{Ca(OH)}_2(aq) + \\text{H}_2(g)$.',
          '(ii-b) Potassium reacts violently and exothermically with cold water so the evolved $\\text{H}_2$ gas catches fire immediately: $2\\text{K}(s) + 2\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{KOH}(aq) + \\text{H}_2(g) + \\text{Heat}$.',
        ],
        equation: '3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\longrightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)',
      },
      {
        id: 'c10-3-sol3',
        questionNumber: 'NCERT INTEXT 3.5',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Show the formation of Na₂O and MgO by the transfer of electrons. Also explain why ionic compounds have high melting points.',
        solutionSteps: [
          'Formation of $\\text{Na}_2\\text{O}$: Each $\\text{Na}$ atom $(2,8,1)$ loses $1e^-$ to form $\\text{Na}^+(2,8)$. One oxygen atom $(2,6)$ gains $2e^-$ (one from each of two $\\text{Na}$ atoms) to form $\\text{O}^{2-}(2,8)$, yielding $(\\text{Na}^+)_2\\text{O}^{2-}$ ($\\text{Na}_2\\text{O}$).',
          'Formation of $\\text{MgO}$: One $\\text{Mg}$ atom $(2,8,2)$ transfers $2e^-$ directly to one oxygen atom $(2,6)$, forming $\\text{Mg}^{2+}(2,8)$ and $\\text{O}^{2-}(2,8)$, held electrostatically as $\\text{Mg}^{2+}\\text{O}^{2-}$ ($\\text{MgO}$).',
          'Why high melting points: Ionic compounds are composed of oppositely charged ions bound by very strong inter-ionic electrostatic forces of attraction. Breaking this strong 3D crystal lattice requires a large amount of heat energy.',
        ],
        equation: '2\\text{Na} + \\text{O} \\longrightarrow 2\\text{Na}^+\\ [\\text{O}]^{2-} \\quad ; \\quad \\text{Mg} + \\text{O} \\longrightarrow \\text{Mg}^{2+}[\\text{O}]^{2-}',
      },
      {
        id: 'c10-3-sol4',
        questionNumber: 'NCERT EXERCISE 3.5',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What are amphoteric oxides? Give two examples of amphoteric oxides and write balanced chemical equations for the reaction of aluminium oxide with HCl and NaOH.',
        solutionSteps: [
          'Definition: Metal oxides that show both acidic as well as basic behaviour—reacting with both acids and bases to produce salt and water—are called amphoteric oxides.',
          'Two NCERT examples: Aluminium oxide ($\\text{Al}_2\\text{O}_3$) and Zinc oxide ($\\text{ZnO}$).',
          'Reaction with acid (acting as a base): $\\text{Al}_2\\text{O}_3(s) + 6\\text{HCl}(aq) \\longrightarrow 2\\text{AlCl}_3(aq) + 3\\text{H}_2\\text{O}(l)$.',
          'Reaction with base (acting as an acid): $\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) \\longrightarrow 2\\text{NaAlO}_2(aq) + \\text{H}_2\\text{O}(l)$ (forms sodium aluminate).',
        ],
        equation: '\\text{Al}_2\\text{O}_3(s) + 2\\text{NaOH}(aq) \\longrightarrow 2\\text{NaAlO}_2(aq) + \\text{H}_2\\text{O}(l)',
      },
      {
        id: 'c10-3-sol5',
        questionNumber: 'NCERT EXERCISE 3.8',
        badgeTag: '★ CBSE Most Repeated',
        question: 'In the electrolytic refining of a metal M, what would you take as the anode, the cathode, and the electrolyte?',
        solutionSteps: [
          'Anode (Positive Electrode, $+$): A thick rod/block of the IMPURE metal $M$.',
          'Cathode (Negative Electrode, $-$): A thin strip of PURE metal $M$.',
          'Electrolyte: An aqueous acidified solution of a water-soluble salt of metal $M$ (for example, acidified $\\text{CuSO}_4(aq)$ for refining copper).',
          'Working summary: Passing DC current dissolves pure $M^{n+}$ ions from the impure anode into the electrolyte and deposits an equivalent amount of pure metal $M$ onto the cathode, while insoluble impurities collect below the anode as anode mud.',
        ],
        equation: '\\text{Anode }(+):\\ M(s) \\rightarrow M^{n+}(aq) + ne^- \\quad ; \\quad \\text{Cathode }(-):\\ M^{n+}(aq) + ne^- \\rightarrow M(s)',
      },
      {
        id: 'c10-3-sol6',
        questionNumber: 'NCERT EXERCISE 3.11',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Differentiate between Roasting and Calcination with one balanced equation each. Why are carbonate and sulphide ores usually converted into oxides during the process of extraction?',
        solutionSteps: [
          'Roasting: Heating a sulphide ore strongly in the PRESENCE of excess air to convert it into metal oxide + $\\text{SO}_2$. Example: $2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{ZnO}(s) + 2\\text{SO}_2(g)$.',
          'Calcination: Heating a carbonate ore strongly in LIMITED air (or absence of air) to convert it into metal oxide + $\\text{CO}_2$. Example: $\\text{ZnCO}_3(s) \\xrightarrow{\\Delta} \\text{ZnO}(s) + \\text{CO}_2(g)$.',
          'Why convert to oxides first: It is thermodynamically much easier and more economical to reduce a metal oxide to the free metal (using carbon or aluminium) than to reduce a metal sulphide or metal carbonate directly.',
        ],
        equation: '2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{ZnO}(s) + 2\\text{SO}_2(g) \\quad ; \\quad \\text{ZnCO}_3(s) \\xrightarrow{\\Delta} \\text{ZnO}(s) + \\text{CO}_2(g)',
      },
      {
        id: 'c10-3-sol7',
        questionNumber: 'NCERT EXERCISE 3.12',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Give reasons: (a) Platinum, gold and silver are used to make jewellery; (b) Aluminium is a highly reactive metal, yet it is used to make utensils for cooking; (c) Copper is used to make hot water tanks and not steel (an alloy of iron).',
        solutionSteps: [
          '(a) Pt, Au, and Ag are highly lustrous, malleable, ductile, and positioned at the very bottom of the reactivity series—they do not corrode easily on exposure to air or moisture, retaining their shine for decades.',
          '(b) Aluminium is a very good conductor of heat and reacts rapidly with air to form a thin, tough, non-porous, adherent protective layer of aluminium oxide ($\\text{Al}_2\\text{O}_3$) that prevents further corrosion during cooking.',
          '(c) Copper is a superior conductor of heat and does NOT react with cold water, hot water, or steam. In contrast, iron (the main component of steel) reacts with hot steam ($3\\text{Fe} + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2$) and corrodes the tank.',
        ],
      },
      {
        id: 'c10-3-sol8',
        questionNumber: 'NCERT EXERCISE 3.14',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Differentiate between metals and non-metals on the basis of their chemical properties (oxides, displacement of hydrogen, and ionic/covalent behaviour).',
        solutionSteps: [
          '1. Nature of Oxides: Metals generally form BASIC oxides (some like $\\text{Al}_2\\text{O}_3$ and $\\text{ZnO}$ are amphoteric). Non-metals form ACIDIC oxides ($\\text{CO}_2, \\text{SO}_2$) or NEUTRAL oxides ($\\text{CO}, \\text{H}_2\\text{O}, \\text{NO}$).',
          '2. Reaction with Dilute Acids (H₂ displacement): Metals above hydrogen in the reactivity series displace $\\text{H}_2$ gas from dilute acids ($\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2$). Non-metals cannot supply electrons to $\\text{H}^+$ ions, so they do NOT displace $\\text{H}_2$ from dilute acids.',
          '3. Ion Formation & Bonding Behaviour: Metals are electropositive (lose valence electrons to form cations and act as reducing agents, forming ionic chlorides/oxides). Non-metals are electronegative (gain or share electrons to form anions or covalent compounds, acting as oxidising agents).',
        ],
      },
    ],
    competencyQuestions: [
      {
        id: 'c10-3-cbq1',
        code: 'CBSE BOARD · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Hydrogen gas is NOT evolved when zinc granules are added to dilute nitric acid ($\\text{HNO}_3$). Reason (R): Nitric acid is a strong oxidising agent that oxidises the $\\text{H}_2$ produced to water and itself gets reduced to oxides of nitrogen.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Unlike dilute $\\text{HCl}$ or $\\text{H}_2\\text{SO}_4$, nitric acid ($\\text{HNO}_3$) oxidises any nascent hydrogen immediately into $\\text{H}_2\\text{O}$ while reducing itself to $\\text{N}_2\\text{O}$, $\\text{NO}$, or $\\text{NO}_2$.',
          'Thus Assertion (A) is true, Reason (R) is true, and R directly explains A. (Bonus recall: only Mg and Mn evolve $\\text{H}_2$ with very dilute $\\text{HNO}_3$.)',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c10-3-cbq2',
        code: 'CBSE BOARD · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Metals like sodium, magnesium, and aluminium cannot be obtained from their oxides by heating with carbon (coke). Reason (R): These metals have a greater affinity for oxygen than carbon does.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Metals positioned at the top of the reactivity series (K, Na, Ca, Mg, Al) bind oxygen far more strongly than carbon can.',
          'Because carbon cannot displace oxygen from $\\text{Na}_2\\text{O}$, $\\text{MgO}$, or $\\text{Al}_2\\text{O}_3$, these metals must be extracted via electrolytic reduction of their molten salts/oxides.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c10-3-cbq3',
        code: 'CBSE BOARD · Q3 · THERMITE & RAILWAY TRACKS',
        questionType: 'Thermite & Metallurgy',
        marks: 2,
        scenario:
          'During railway track maintenance, engineers ignite a mixture of reddish-brown Metal Oxide X and powdered Metal Y inside a crucible positioned directly above a cracked rail joint. White-hot molten iron flows down and fuses the crack permanently.',
        question:
          '(a) Identify X and Y and write the balanced chemical equation with physical states. (b) Name this metallurgical process and state which substance is oxidised and which is reduced.',
        stepByStepAnalysis: [
          'Metal Oxide X = Iron(III) oxide ($\\text{Fe}_2\\text{O}_3$); Powdered Metal Y = Aluminium ($\\text{Al}$).',
          'Balanced equation: $\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}$. Note the liquid state $\\text{Fe}(l)$ due to the huge enthalpy released.',
          'Process name: Thermite reaction (aluminothermic displacement). $\\text{Al}$ gains oxygen (oxidised, reducing agent); $\\text{Fe}_2\\text{O}_3$ loses oxygen (reduced, oxidising agent).',
        ],
        finalAnswer:
          'X = $\\text{Fe}_2\\text{O}_3$, Y = $\\text{Al}$; Thermite reaction; $\\text{Al}$ is oxidised and $\\text{Fe}_2\\text{O}_3$ is reduced.',
        equation: '\\text{Fe}_2\\text{O}_3(s) + 2\\text{Al}(s) \\longrightarrow 2\\text{Fe}(l) + \\text{Al}_2\\text{O}_3(s) + \\text{Heat}',
      },
      {
        id: 'c10-3-cbq4',
        code: 'CBSE BOARD · Q4 · IONIC CONDUCTIVITY REASONING',
        questionType: 'Give Reason',
        marks: 2,
        scenario:
          'A student builds a simple circuit with a 6 V battery, bulb, and two graphite electrodes dipped into a beaker containing dry crystals of sodium chloride ($\\text{NaCl}$). The bulb does not glow. When distilled water is poured in and stirred—or when the dry salt is melted in a crucible—the bulb glows brightly.',
        question:
          'Account for BOTH observations on the basis of ionic structure and ion mobility.',
        stepByStepAnalysis: [
          '1 Mark (Solid State): In solid $\\text{NaCl}$, $\\text{Na}^+$ and $\\text{Cl}^-$ ions are tightly held in fixed lattice positions by strong electrostatic forces of attraction. Because ions cannot move freely, solid $\\text{NaCl}$ does not conduct electricity and the bulb stays OFF.',
          '1 Mark (Aqueous / Molten State): Dissolving in water or heating to the molten state overcomes the electrostatic lattice forces, liberating free mobile $\\text{Na}^+$ and $\\text{Cl}^-$ ions that migrate toward opposite electrodes—completing the circuit so the bulb glows.',
        ],
        finalAnswer:
          'Solid $\\text{NaCl}$ lacks free mobile ions (rigid crystal lattice); aqueous/molten $\\text{NaCl}$ provides free mobile $\\text{Na}^+$ and $\\text{Cl}^-$ ions that carry electric current.',
      },
      {
        id: 'c10-3-cbq5',
        code: 'CBSE BOARD · Q5 · CASE-BASED QUESTION (METALLURGY)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'A metallurgical plant processes two enriched zinc ores from different mines: Ore P (zinc blende, $\\text{ZnS}$) and Ore Q (calamine, $\\text{ZnCO}_3$). Ore P is roasted in excess air, evolving a pungent gas G₁, while Ore Q is calcined in limited air, evolving a colourless gas G₂ that turns lime water milky. Both produce the same solid oxide Z, which is then reduced using coke to obtain crude zinc. Finally, crude zinc is purified electrolytically.',
        question:
          '(a) Identify gases G₁ and G₂ and solid Z. (1 mark)\n(b) Write balanced chemical equations for roasting Ore P, calcining Ore Q, and carbon reduction of Z. (2 marks)\n(c) In the electrolytic refining of crude zinc, state the anode, cathode, and electrolyte used. (1 mark)',
        stepByStepAnalysis: [
          '(a) $G_1 = \\text{SO}_2$ (sulphur dioxide from sulphide ore); $G_2 = \\text{CO}_2$ (carbon dioxide from carbonate ore); Solid $Z = \\text{ZnO}$ (zinc oxide).',
          '(b) Roasting: $2\\text{ZnS}(s) + 3\\text{O}_2(g) \\xrightarrow{\\Delta} 2\\text{ZnO}(s) + 2\\text{SO}_2(g)$. Calcination: $\\text{ZnCO}_3(s) \\xrightarrow{\\Delta} \\text{ZnO}(s) + \\text{CO}_2(g)$. Reduction: $\\text{ZnO}(s) + \\text{C}(s) \\xrightarrow{\\Delta} \\text{Zn}(s) + \\text{CO}(g)$.',
          '(c) Electrolytic Refining of Zinc: Anode ($+$) = Thick block of impure zinc; Cathode ($-$) = Thin strip of pure zinc; Electrolyte = Acidified aqueous zinc sulphate ($\\text{ZnSO}_4(aq)$).',
        ],
        finalAnswer:
          '(a) G₁ = $\\text{SO}_2$, G₂ = $\\text{CO}_2$, Z = $\\text{ZnO}$; (b) Balanced roasting, calcination & coke reduction equations; (c) Impure Zn anode ($+$), pure Zn cathode ($-$), acidified $\\text{ZnSO}_4(aq)$ electrolyte.',
        equation: '2\\text{ZnS} + 3\\text{O}_2 \\xrightarrow{\\Delta} 2\\text{ZnO} + 2\\text{SO}_2 \\quad ; \\quad \\text{ZnCO}_3 \\xrightarrow{\\Delta} \\text{ZnO} + \\text{CO}_2 \\quad ; \\quad \\text{ZnO} + \\text{C} \\xrightarrow{\\Delta} \\text{Zn} + \\text{CO}',
      },
      {
        id: 'c10-3-cbq6',
        code: 'CBSE BOARD · Q6 · REACTIVITY TABLE DEDUCTION PUZZLE',
        questionType: 'Reactivity Deduction',
        marks: 3,
        scenario:
          'Four metals A, B, C, and D were tested individually with aqueous solutions of Iron(II) sulphate, Copper(II) sulphate, Zinc sulphate, and Silver nitrate (NCERT Exercise 3.10 classic):\n• Metal A: No reaction with $\\text{FeSO}_4$, Displacement with $\\text{CuSO}_4$.\n• Metal B: Displacement with $\\text{FeSO}_4$, No reaction with $\\text{ZnSO}_4$.\n• Metal C: No reaction with $\\text{FeSO}_4$, $\\text{CuSO}_4$, or $\\text{ZnSO}_4$, Displacement with $\\text{AgNO}_3$.\n• Metal D: No reaction with any of the four salt solutions.',
        question:
          '(i) Which is the MOST reactive metal among A, B, C, and D? (1 mark)\n(ii) What would you observe if Metal B is added to aqueous Copper(II) sulphate solution? (1 mark)\n(iii) Arrange metals A, B, C, and D in DECREASING order of reactivity. (1 mark)',
        stepByStepAnalysis: [
          'Compare each metal against the standard reactivity reference ($\\text{Zn} > \\text{Fe} > \\text{Cu} > \\text{Ag}$):',
          '• Metal B displaces Fe (so $B > \\text{Fe}$) but not Zn (so $\\text{Zn} > B > \\text{Fe}$).',
          '• Metal A displaces Cu (so $A > \\text{Cu}$) but not Fe (so $\\text{Fe} > A > \\text{Cu}$).',
          '• Metal C displaces Ag (so $C > \\text{Ag}$) but not Cu (so $\\text{Cu} > C > \\text{Ag}$).',
          '• Metal D displaces none of them (so $D < \\text{Ag}$, least reactive).',
          '(ii) Since $B > \\text{Fe} > \\text{Cu}$, adding B to blue $\\text{CuSO}_4(aq)$ displaces Cu: the blue colour fades and reddish-brown copper deposits on B.',
        ],
        finalAnswer:
          '(i) Most reactive metal = B; (ii) Blue colour of $\\text{CuSO}_4$ fades & reddish-brown copper deposits on B; (iii) Decreasing reactivity order: $B > A > C > D$.',
      },
    ],
  },
  {
    id: 'c10-ch4',
    classId: '10',
    wingLabel: 'WING II · CLASS X',
    chapterNumber: 4,
    title: 'Carbon and its Compounds',
    subtitle: 'Covalent bonding, homologous series, IUPAC naming, organic conversions & soap micelles',
    accessionCode: 'ACC. X.04 · TETRAVALENT ARCHITECTURE',
    linkedSpecimenId: 'vsepr-3d',
    diagramType: 'carbon-allotropes',
    headerMeta: [
      'CBSE Board Highest-Weightage',
      '5 Core Modules',
      '2 Visual Plates',
      'IUPAC Builder, Conversion Web & Micelle Lab',
    ],
    examModeLabel: 'Exam Mode: Highlight Board Keywords',
    curatorialLead:
      'With an atomic number of mere six, carbon constructs more known compounds than all other elements combined. Its mastery flows from tetravalency and self-linking catenation—powering homologous families, functional group transformations, and the colloidal soap micelles that lift grease into water.',
    examKeywords: [
      'covalent bonds',
      'catenation',
      'tetravalency',
      'allotropes',
      'homologous series',
      '14 u',
      'structural isomers',
      'saturated hydrocarbons',
      'unsaturated hydrocarbons',
      'clean blue flame',
      'yellow sooty flame',
      'alkaline KMnO₄',
      'acidified K₂Cr₂O₇',
      'hydrogenation',
      'Ni / Pd catalyst',
      'substitution reaction',
      'dehydrating agent',
      '443 K',
      'glacial acetic acid',
      'vinegar',
      'esterification',
      'saponification',
      'brisk effervescence',
      'micelle',
      'hydrophobic',
      'hydrophilic',
      'scum',
      'detergents',
    ],
    examinerChecklist: [
      'Always draw ALL hydrogen atoms explicitly on every carbon in structural formulas so each carbon clearly shows exactly 4 covalent bonds (tetravalency).',
      'On the ethanol dehydration arrow, always write BOTH “Hot conc. $\\text{H}_2\\text{SO}_4$” AND “$443\\text{ K}$” (and state its role as a dehydrating agent).',
      'Never confuse Dehydration (Hot conc. $\\text{H}_2\\text{SO}_4$, $443\\text{ K}$ → ethene) with Oxidation (Alk. $\\text{KMnO}_4$ / Acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ → ethanoic acid).',
      'For the Board chemical distinguish test between Ethanol and Ethanoic Acid, always use $\\text{NaHCO}_3$ or $\\text{Na}_2\\text{CO}_3$ (brisk $\\text{CO}_2$ effervescence ONLY with ethanoic acid)—never use Na metal because BOTH react with Na!',
    ],
    sections: [
      {
        heading: '01. Covalent Bonding & Versatile Nature of Carbon',
        prose: [
          'Carbon has atomic number $Z = 6$ with electronic configuration $(2, 4)$, placing 4 electrons in its outermost L-shell. To achieve a stable noble-gas configuration, carbon shares its four valence electrons with other carbon atoms or atoms of hydrogen, oxygen, nitrogen, sulphur, and halogens—forming strong covalent bonds.',
          'Because covalent molecules have strong intramolecular covalent bonds but weak intermolecular forces, carbon compounds typically have low melting and boiling points and are poor conductors of electricity (no free ions).',
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS · GUARANTEED QUESTION',
            question:
              'Why does carbon form compounds mainly by covalent sharing instead of forming $\\text{C}^{4+}$ cations or $\\text{C}^{4-}$ anions?',
            points: [
              'Why NOT $\\text{C}^{4-}$ (gaining $4e^-$): Adding 4 extra electrons would make it extremely difficult for a tiny nucleus with only 6 protons to hold onto 10 electrons.',
              'Why NOT $\\text{C}^{4+}$ (losing $4e^-$): Removing 4 electrons would require an enormous amount of ionisation energy, leaving behind an unstable carbon cation with 6 protons holding just 2 electrons.',
              'Therefore, carbon overcomes this problem by sharing its 4 valence electrons with other atoms to form covalent bonds.',
            ],
          },
        ],
        miniCards: {
          heading: 'TWO PILLARS OF CARBON’S VERSATILE NATURE (NCERT INTEXT 4.2)',
          columns: 2,
          items: [
            {
              badge: 'PILLAR 01 · SELF-LINKING',
              title: 'Catenation',
              body: 'Carbon possesses the unique ability to form strong covalent bonds with other carbon atoms, giving rise to enormous molecules—straight chains, branched chains, and closed rings linked by single, double, or triple bonds.',
              highlight: 'No other element matches C—C bond strength',
            },
            {
              badge: 'PILLAR 02 · VALENCY 4 & SMALL SIZE',
              title: 'Tetravalency',
              body: 'With a valency of four, carbon can bond simultaneously with four other atoms of carbon or monovalent/divalent heteroatoms (H, O, N, S, Cl). Carbon’s small atomic radius allows its nucleus to hold shared electron pairs tightly, making bonds exceptionally stable.',
              highlight: 'Small atomic size → exceptionally strong bonds',
            },
          ],
        },
        tables: [
          {
            title: 'ELECTRON-DOT STRUCTURE REFERENCE CARD (7 CBSE BOARD FAVOURITES)',
            columns: ['Molecule', 'Formula', 'Shared Electron Pairs', 'Bonding & Structural Blueprint'],
            rows: [
              [
                'Methane',
                '$\\text{CH}_4$',
                '4 single pairs ($\\text{C—H}$)',
                'Central C shares $1e^-$ with each of 4 H atoms; 4 single covalent bonds.',
              ],
              [
                'Carbon Dioxide',
                '$\\text{CO}_2$',
                '2 double pairs ($\\text{O=C=O}$)',
                'Central C shares 2 pairs of electrons with each O; each O keeps 2 lone pairs.',
              ],
              [
                'Oxygen Gas',
                '$\\text{O}_2$',
                '1 double pair ($\\text{O=O}$)',
                'Each O $(2,6)$ shares $2e^-$ to complete its octet; double covalent bond.',
              ],
              [
                'Nitrogen Gas',
                '$\\text{N}_2$',
                '1 triple pair ($\\text{N}\\equiv\\text{N}$)',
                'Each N $(2,5)$ shares $3e^-$; strong triple covalent bond + 1 lone pair each.',
              ],
              [
                'Ethene',
                '$\\text{C}_2\\text{H}_4$',
                '1 $\\text{C=C}$ double + 4 $\\text{C—H}$ single',
                'Unsaturated alkene ($\\text{H}_2\\text{C=CH}_2$); 2 shared pairs between carbons.',
              ],
              [
                'Ethyne',
                '$\\text{C}_2\\text{H}_2$',
                '1 $\\text{C}\\equiv\\text{C}$ triple + 2 $\\text{C—H}$ single',
                'Unsaturated alkyne ($\\text{H—C}\\equiv\\text{C—H}$); 3 shared pairs between carbons.',
              ],
              [
                'Octasulphur',
                '$\\text{S}_8$',
                '8 single $\\text{S—S}$ bonds in crown ring',
                'Each S $(2,8,6)$ shares $1e^-$ with two neighbours to form a puckered 8-membered ring.',
              ],
            ],
          },
        ],
      },
      {
        heading: '02. Hydrocarbons, Homologous Series, Functional Groups & IUPAC Naming',
        prose: [
          'Compounds containing only carbon and hydrogen are called hydrocarbons. Saturated hydrocarbons (alkanes) contain exclusively carbon–carbon single bonds, whereas unsaturated hydrocarbons contain at least one double bond (alkenes) or triple bond (alkynes).',
          'Replacing one or more hydrogens in a hydrocarbon chain with a heteroatom (Cl, Br, O) introduces a functional group that determines the chemical properties of the compound regardless of carbon chain length.',
        ],
        tables: [
          {
            title: 'SATURATED vs. UNSATURATED HYDROCARBON FAMILIES',
            columns: ['Family', 'General Formula', 'Carbon–Carbon Bond', 'First Two Members'],
            rows: [
              [
                'Alkanes (Saturated)',
                '$\\text{C}_n\\text{H}_{2n+2}$',
                'All single bonds ($\\text{C—C}$)',
                'Methane ($\\text{CH}_4$), Ethane ($\\text{C}_2\\text{H}_6$)',
              ],
              [
                'Alkenes (Unsaturated)',
                '$\\text{C}_n\\text{H}_{2n}$ ($n \\ge 2$)',
                'At least one double bond ($\\text{C=C}$)',
                'Ethene ($\\text{C}_2\\text{H}_4$), Propene ($\\text{C}_3\\text{H}_6$)',
              ],
              [
                'Alkynes (Unsaturated)',
                '$\\text{C}_n\\text{H}_{2n-2}$ ($n \\ge 2$)',
                'At least one triple bond ($\\text{C}\\equiv\\text{C}$)',
                'Ethyne ($\\text{C}_2\\text{H}_2$), Propyne ($\\text{C}_3\\text{H}_4$)',
              ],
            ],
          },
          {
            title: 'MANDATORY CBSE FUNCTIONAL GROUPS & IUPAC NOMENCLATURE',
            columns: ['Functional Group', 'Formula', 'Prefix / Suffix', 'Example & Molecular Formula'],
            rows: [
              ['Halo (Chloro / Bromo)', '$-\\text{Cl},\\ -\\text{Br}$', 'Prefix: chloro- / bromo-', 'Chloropropane ($\\text{C}_3\\text{H}_7\\text{Cl}$)'],
              ['Alcohol', '$-\\text{OH}$', 'Suffix: -ol', 'Propanol ($\\text{C}_3\\text{H}_7\\text{OH}$)'],
              ['Aldehyde', '$-\\text{CHO}$', 'Suffix: -al', 'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)'],
              ['Ketone', '$>\\text{C=O}$ (internal)', 'Suffix: -one', 'Propanone ($\\text{CH}_3\\text{COCH}_3$) [min $C_3$]'],
              ['Carboxylic Acid', '$-\\text{COOH}$', 'Suffix: -oic acid', 'Ethanoic acid ($\\text{CH}_3\\text{COOH}$)'],
            ],
          },
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · HOMOLOGOUS SERIES',
            title: 'Homologous Series (Guaranteed 3-Mark Board Topic)',
            body: 'A series of organic compounds in which the same functional group substitutes for hydrogen in a carbon chain is called a homologous series. Every pair of successive members differs by a $-\\text{CH}_2-$ unit and $14\\text{ u}$ in molecular mass. All members share the same general formula and similar chemical properties, while physical properties (melting point, boiling point, solubility) show a smooth gradation as molecular mass increases.',
            equation: '\\text{CH}_3\\text{OH}\\ (32\\text{ u}) \\xrightarrow{+\\text{CH}_2\\ (+14\\text{ u})} \\text{C}_2\\text{H}_5\\text{OH}\\ (46\\text{ u}) \\xrightarrow{+\\text{CH}_2\\ (+14\\text{ u})} \\text{C}_3\\text{H}_7\\text{OH}\\ (60\\text{ u})',
          },
        ],
        examTraps: [
          {
            title: 'EXAM TRAP · COUNTING CARBONS IN ALDEHYDES, ACIDS & KETONES',
            warning:
              'Never forget to include the carbon atom of $-\\text{CHO}$ or $-\\text{COOH}$ when counting the parent chain! Thus $\\text{CH}_3\\text{CHO}$ has 2 carbons (Ethanal, NOT Methanal) and $\\text{CH}_3\\text{COOH}$ has 2 carbons (Ethanoic acid). Also remember: there is NO “Methene”, “Methyne”, “Methanone”, or “Ethanone”—alkenes/alkynes start at $C_2$ and ketones start at $C_3$ (Propanone).',
          },
        ],
      },
      {
        heading: '03. Four Core Chemical Properties of Carbon Compounds',
        prose: [
          'Carbon compounds participate in four signature CBSE Board reaction classes—Combustion, Oxidation, Addition (Hydrogenation), and Substitution. Every Board paper tests both the balanced equation AND the exact reagent/condition written above the reaction arrow.',
        ],
        formulaCards: [
          {
            heading: 'THE FOUR ESSENTIAL CHEMICAL REACTIONS OF CARBON COMPOUNDS',
            items: [
              {
                label: '01 · Combustion (Saturated → Clean Blue Flame)',
                latex: '\\text{CH}_4(g) + 2\\text{O}_2(g) \\longrightarrow \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(g) + \\text{Heat} + \\text{Light}',
                note: 'Saturated alkanes give clean blue flame; unsaturated hydrocarbons give yellow sooty flame',
              },
              {
                label: '02 · Oxidation (Alcohol → Carboxylic Acid)',
                latex: '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Alk. KMnO}_4 + \\Delta\\ \\text{or Acidified K}_2\\text{Cr}_2\\text{O}_7} \\text{CH}_3\\text{COOH}',
                note: 'Alkaline $\\text{KMnO}_4$ or acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ supplies nascent oxygen (oxidising agent)',
              },
              {
                label: '03 · Addition / Catalytic Hydrogenation (Vegetable Oil → Solid Fat)',
                latex: '\\text{R}_2\\text{C=CR}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni or Pd catalyst}} \\text{R}_2\\text{CH–CHR}_2',
                note: 'Converts liquid unsaturated vegetable oils into solid saturated fats (vanaspati ghee)',
              },
              {
                label: '04 · Substitution (Alkanes in Presence of Sunlight)',
                latex: '\\text{CH}_4(g) + \\text{Cl}_2(g) \\xrightarrow{\\text{Sunlight}} \\text{CH}_3\\text{Cl}(g) + \\text{HCl}(g)',
                note: 'Saturated alkanes are unreactive except fast chlorine substitution triggered by sunlight',
              },
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question:
              'Why do bottoms of cooking vessels sometimes get blackened from the outside, and why should unsaturated vegetable oils be preferred over saturated animal fats for cooking?',
            points: [
              'Blackened vessels: When the air holes of a gas stove are blocked, fuel receives insufficient oxygen and undergoes INCOMPLETE COMBUSTION, depositing unburnt carbon soot on the vessel bottom (yellow sooty flame).',
              'Health note (NCERT): Saturated fatty acids (animal fats / hydrogenated vanaspati) are generally harmful to cardiovascular health; oils containing unsaturated fatty acids should be chosen for cooking.',
            ],
          },
        ],
      },
      {
        heading: '04. Ethanol & Ethanoic Acid (High-Yield Board Chemistry)',
        prose: [
          'Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) is a liquid at room temperature, miscible with water in all proportions, and used as a universal solvent in tincture of iodine, cough syrups, and tonics. Industrial ethanol is often made unfit for drinking by adding poisonous methanol and blue dye—producing denatured alcohol.',
          'Ethanoic acid ($\\text{CH}_3\\text{COOH}$), commonly called acetic acid, is a weak organic acid that dissociates only partially in water (unlike mineral acids such as $\\text{HCl}$). Explore every interconversion live in the interactive Organic Conversion Web below.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · GLACIAL ACETIC ACID & VINEGAR',
            title: 'Physical Identity of Ethanoic Acid ($\\text{CH}_3\\text{COOH}$)',
            body: 'Pure ethanoic acid has a melting point of $290\\text{ K}$ ($17^\\circ\\text{C}$) and frequently freezes during winter in cold climates into glassy ice-like crystals—giving it the name Glacial Acetic Acid. A $5\\text{–}8\\%$ aqueous solution of ethanoic acid is called Vinegar and is widely used as a preservative in pickles.',
          },
        ],
        formulaCards: [
          {
            heading: 'KEY REACTIONS OF ETHANOL & ETHANOIC ACID',
            items: [
              {
                label: 'Ethanol + Sodium Metal (Evolves H₂ Pop Gas)',
                latex: '2\\text{Na}(s) + 2\\text{CH}_3\\text{CH}_2\\text{OH}(l) \\longrightarrow 2\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + \\text{H}_2(g)\\uparrow',
                note: 'Forms sodium ethoxide + hydrogen gas (burns with a pop sound)',
              },
              {
                label: 'Dehydration of Ethanol to Ethene (443 K)',
                latex: '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Hot conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2(g) + \\text{H}_2\\text{O}(l)',
                note: 'Role of excess conc. $\\text{H}_2\\text{SO}_4$: Dehydrating agent (removes water)',
              },
              {
                label: 'Esterification (Sweet-Smelling Ethyl Ethanoate)',
                latex: '\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ \\Delta} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
                note: 'Conc. $\\text{H}_2\\text{SO}_4$ acts as catalyst + dehydrating agent; fruity odour',
              },
              {
                label: 'Saponification (Alkaline Hydrolysis of Ester)',
                latex: '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}',
                note: 'Regenerates alcohol + sodium salt of carboxylic acid (used to make soap)',
              },
              {
                label: 'Ethanoic Acid + NaHCO₃ / Na₂CO₃ (Board Distinguish Test)',
                latex: '\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\longrightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow',
                note: 'Brisk effervescence of $\\text{CO}_2$ turns lime water milky; Ethanol gives NO reaction',
              },
            ],
          },
        ],
        tables: [
          {
            title: 'ESTERIFICATION vs. SAPONIFICATION (SIDE-BY-SIDE BOARD COMPARISON)',
            columns: ['Criterion', 'Esterification', 'Saponification'],
            rows: [
              [
                'Reactants',
                'Carboxylic acid ($\\text{CH}_3\\text{COOH}$) + Alcohol ($\\text{C}_2\\text{H}_5\\text{OH}$)',
                'Ester ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$) + Alkali ($\\text{NaOH}$)',
              ],
              [
                'Condition / Catalyst',
                'Warming with concentrated $\\text{H}_2\\text{SO}_4$ (catalyst & dehydrating agent)',
                'Heating with aqueous sodium hydroxide ($\\text{NaOH}$)',
              ],
              [
                'Products',
                'Sweet-smelling Ester ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$) + Water ($\\text{H}_2\\text{O}$)',
                'Sodium salt of acid ($\\text{CH}_3\\text{COONa}$) + Alcohol ($\\text{C}_2\\text{H}_5\\text{OH}$)',
              ],
              [
                'Industrial Use',
                'Manufacture of perfumes and artificial fruit flavouring agents',
                'Manufacture of soaps from long-chain fatty acid esters (oils/fats)',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "DISTINGUISH TEST" · 2 MARKS · HIGHEST PROBABILITY',
            question: 'Give ONE decisive chemical test to distinguish between Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) and Ethanoic Acid ($\\text{CH}_3\\text{COOH}$).',
            points: [
              'Sodium Hydrogencarbonate ($\\text{NaHCO}_3$) / Sodium Carbonate ($\\text{Na}_2\\text{CO}_3$) Test: Add a pinch of solid $\\text{NaHCO}_3$ to both liquids in separate test tubes.',
              'Ethanoic Acid reacts vigorously with brisk effervescence of colourless $\\text{CO}_2$ gas that turns lime water milky ($\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$).',
              'Ethanol shows NO reaction and NO effervescence. (Alternatively, ethanoic acid turns blue litmus red, whereas ethanol is neutral to litmus.)',
            ],
          },
        ],
      },
      {
        heading: '05. Soaps, Detergents & Cleansing Action (Micelles)',
        prose: [
          'Most dirt and grime on fabric is oily in nature and insoluble in pure water. Soaps are sodium or potassium salts of long-chain carboxylic acids (fatty acids) whose dual-affinity molecular structure bridges oil and water through spherical colloidal clusters called micelles.',
        ],
        definitionPlacards: [
          {
            label: 'NCERT DEFINITION PLACARD · SOAP MICELLE MECHANISM',
            title: 'Amphiphilic Structure & Spherical Micelle Formation',
            body: 'Each soap molecule ($\\text{R—COO}^-\\text{Na}^+$) has two contrasting ends: a long non-polar hydrocarbon chain that is HYDROPHOBIC (water-repelling, oil-loving) and a short ionic head ($-\\text{COO}^-\\text{Na}^+$) that is HYDROPHILIC (water-loving). In water, soap molecules cluster radially around an oily dirt droplet with hydrophobic tails buried inside the oil and hydrophilic ionic heads pointing outward into water—forming a spherical MICELLE. Like-charged ionic surfaces repel each other, preventing precipitation so the emulsified dirt rinses away easily upon agitation.',
          },
        ],
        tables: [
          {
            title: 'SOAPS vs. SYNTHETIC DETERGENTS (HARD WATER & SCUM COMPARISON)',
            columns: ['Feature', 'Soaps', 'Synthetic Detergents'],
            rows: [
              [
                'Chemical Nature',
                'Sodium or potassium salts of long-chain carboxylic acids ($\\text{R—COO}^-\\text{Na}^+$)',
                'Sodium salts of sulphonic acids ($\\text{R—SO}_3^-\\text{Na}^+$) or ammonium salts with $\\text{Cl}^-$/$\\text{Br}^-$ ions',
              ],
              [
                'Action in Hard Water',
                'Ineffective — reacts with dissolved $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ ions to form insoluble curdy white SCUM',
                'Highly effective — $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ salts of detergents remain water-soluble (NO scum)',
              ],
              [
                'Common Applications',
                'Bathing soaps and gentle washing in soft water',
                'Shampoos, laundry powders, and fabric cleaners in both soft and hard water',
              ],
              [
                'Biodegradability',
                '100% biodegradable (derived from natural oils/fats)',
                'Some branched-chain detergents biodegrade slowly and can cause water frothing',
              ],
            ],
          },
        ],
        giveReasonCallouts: [
          {
            marksLabel: 'BOARD "GIVE REASON" · 2 MARKS',
            question: 'Why does soap NOT form micelles in ethanol, and why is agitation necessary to wash clothes clean?',
            points: [
              'Why no micelle in ethanol: Unlike water, ethanol is a less polar organic solvent in which the hydrocarbon tail of soap is also soluble—so soap dissolves completely instead of clustering into micelles.',
              'Why agitation is needed: Mechanical agitation (beating, scrubbing, or washing-machine tumbling) detaches the emulsified grease-trapping micelles from the fabric fibres so rinsing water carries them away.',
            ],
          },
        ],
      },
    ],
    inquiryFlipCards: [
      {
        id: 'c10-ch4-why-1',
        promptNumber: 'WHY #01',
        contextTag: 'Covalent Octet Rule',
        question: 'Why does carbon form neither C⁴⁺ cations nor C⁴⁻ anions, choosing covalent bonding instead?',
        answer:
          'Gaining $4e^-$ to form $\\text{C}^{4-}$ is unstable because 6 protons cannot hold 10 electrons; losing $4e^-$ to form $\\text{C}^{4+}$ demands prohibitive ionisation energy. Sharing 4 valence electrons completes its octet stably.',
        cbseKeywords: '6 protons cannot hold 10 e⁻ · huge energy to lose 4 e⁻ · covalent sharing',
      },
      {
        id: 'c10-ch4-why-2',
        promptNumber: 'WHY #02',
        contextTag: 'Combustion & Flame Colour',
        question: 'Why do unsaturated hydrocarbons burn with a yellow sooty flame while saturated alkanes give a clean blue flame?',
        answer:
          'Unsaturated hydrocarbons (alkenes/alkynes) have a higher carbon-to-hydrogen ratio, leading to incomplete combustion in normal air and glowing unburnt carbon soot particles (yellow smoky flame).',
        cbseKeywords: 'higher carbon percentage · incomplete combustion · unburnt soot',
      },
      {
        id: 'c10-ch4-why-3',
        promptNumber: 'WHY #03',
        contextTag: 'Esterification Lab Safety',
        question: 'Why is the esterification test tube warmed in a water bath rather than heated directly over a Bunsen flame?',
        answer:
          'Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) has a low boiling point ($351\\text{ K}$) and is highly inflammable—heating directly on a flame risks catching fire, whereas a warm water bath gives safe, uniform heating.',
        cbseKeywords: 'ethanol is highly inflammable · water bath safety',
      },
      {
        id: 'c10-ch4-why-4',
        promptNumber: 'WHY #04',
        contextTag: 'Hard Water & Detergents',
        question: 'Why do soaps waste a large amount of soap forming curdy white scum in hard water while detergents lather cleanly?',
        answer:
          'Hard water contains dissolved calcium ($\\text{Ca}^{2+}$) and magnesium ($\\text{Mg}^{2+}$) salts that react with soap carboxylate ions to form insoluble precipitates (scum). Detergents form soluble $\\text{Ca}^{2+}$/$\\text{Mg}^{2+}$ sulphonates and produce zero scum.',
        cbseKeywords: 'Ca²⁺ & Mg²⁺ ions · insoluble scum with soap · soluble detergent salts',
      },
    ],
    contrastComparisons: [
      {
        id: 'c10-ch4-con1',
        leftTitle: 'Saturated Hydrocarbons (Alkanes)',
        rightTitle: 'Unsaturated Hydrocarbons (Alkenes / Alkynes)',
        leftPoints: [
          'Contain ONLY single $\\text{C—C}$ covalent bonds; general formula $\\text{C}_n\\text{H}_{2n+2}$.',
          'Burn with a clean blue non-sooty flame; undergo SUBSTITUTION reactions in sunlight.',
          'Do NOT decolourise reddish-brown bromine water.',
        ],
        rightPoints: [
          'Contain at least one $\\text{C=C}$ ($\\text{C}_n\\text{H}_{2n}$) or $\\text{C}\\equiv\\text{C}$ ($\\text{C}_n\\text{H}_{2n-2}$) bond.',
          'Burn with a yellow smoky/sooty flame; undergo ADDITION reactions (Ni/Pd hydrogenation).',
          'Rapidly decolourise reddish-brown bromine water (lab test for unsaturation).',
        ],
        examTakeaway:
          'Diagnostic Board lab test: Cooking oil (unsaturated) decolourises bromine water; butter (saturated) does not.',
      },
      {
        id: 'c10-ch4-con2',
        leftTitle: 'Ethanol (C₂H₅OH)',
        rightTitle: 'Ethanoic Acid (CH₃COOH)',
        leftPoints: [
          'Pleasant alcoholic smell; neutral to both blue and red litmus.',
          'NO reaction with $\\text{NaHCO}_3$ or $\\text{Na}_2\\text{CO}_3$.',
          'Oxidises to ethanoic acid with alkaline $\\text{KMnO}_4$; dehydrates to ethene at $443\\text{ K}$.',
        ],
        rightPoints: [
          'Pungent vinegar odour; freezes at $290\\text{ K}$ (glacial acetic acid); turns blue litmus red.',
          'Gives brisk effervescence of $\\text{CO}_2$ with $\\text{NaHCO}_3$/$\\text{Na}_2\\text{CO}_3$ (turns lime water milky).',
          'Reacts with ethanol + conc. $\\text{H}_2\\text{SO}_4$ to yield sweet-smelling ethyl ethanoate ester.',
        ],
        examTakeaway:
          'Always cite the $\\text{NaHCO}_3$ effervescence test in Board distinguish questions—never the Na metal test!',
      },
    ],
    masteryCheck: [
      {
        id: 'c10-ch4-mc1',
        category: 'Conceptual',
        prompt: 'How many covalent bonds are present in a single molecule of Ethane (C₂H₆)?',
        options: ['6 covalent bonds', '7 covalent bonds', '8 covalent bonds', '9 covalent bonds'],
        correctIndex: 1,
        explanation: [
          'Ethane ($\\text{H}_3\\text{C—CH}_3$) has 1 $\\text{C—C}$ single bond plus 6 $\\text{C—H}$ single bonds = 7 covalent bonds total (NCERT Ex. 4.1 classic).',
        ],
      },
      {
        id: 'c10-ch4-mc2',
        category: 'Conceptual',
        prompt: 'Butanone is a four-carbon compound containing which functional group?',
        options: ['Carboxylic acid (—COOH)', 'Aldehyde (—CHO)', 'Ketone (>C=O)', 'Alcohol (—OH)'],
        correctIndex: 2,
        explanation: [
          'The IUPAC suffix “-one” denotes a ketone ($>\\text{C=O}$) functional group: $\\text{CH}_3\\text{COCH}_2\\text{CH}_3$ (NCERT Ex. 4.2 classic).',
        ],
      },
      {
        id: 'c10-ch4-mc3',
        category: 'Formula / Numerical',
        prompt: 'Heating ethanol with excess concentrated H₂SO₄ at 443 K produces which compound, and what is the role of H₂SO₄?',
        options: [
          'Ethanoic acid; oxidising agent',
          'Ethene; dehydrating agent',
          'Ethane; hydrogenation catalyst',
          'Ethyl ethanoate; neutralising agent',
        ],
        correctIndex: 1,
        explanation: [
          'Excess hot concentrated $\\text{H}_2\\text{SO}_4$ at $443\\text{ K}$ acts as a dehydrating agent, removing $\\text{H}_2\\text{O}$ from ethanol to form unsaturated ethene ($\\text{CH}_2\\text{=CH}_2$).',
        ],
        equationLatex: '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Hot conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2 + \\text{H}_2\\text{O}',
      },
      {
        id: 'c10-ch4-mc4',
        category: 'Assertion–Reason',
        prompt: 'Evaluate the Assertion and Reason regarding ethanoic acid:',
        assertion: 'Pure ethanoic acid is often called glacial acetic acid.',
        reason: 'Pure ethanoic acid has a melting point of 290 K and freezes into ice-like crystals during cold winters.',
        options: [
          'Both A and R are true, and R is the correct explanation of A',
          'Both A and R are true, but R is NOT the correct explanation of A',
          'A is true, but R is false',
          'A is false, but R is true',
        ],
        correctIndex: 0,
        explanation: [
          'Because pure $\\text{CH}_3\\text{COOH}$ melts at $290\\text{ K}$ ($17^\\circ\\text{C}$), it solidifies into glacier-like crystals in cold weather.',
        ],
      },
      {
        id: 'c10-ch4-mc5',
        category: 'Case-Based',
        caseContext:
          'While cooking, a student notices that the bottom of the steel vessel is getting blackened on the outside.',
        prompt: 'What does this observation confirm (NCERT Ex. 4.3)?',
        options: [
          'The food is not cooked completely',
          'The fuel is not burning completely (air holes blocked → incomplete combustion)',
          'The fuel is completely saturated',
          'The fuel is burning with excess oxygen',
        ],
        correctIndex: 1,
        explanation: [
          'Blocked burner air holes starve the flame of oxygen, causing incomplete combustion and depositing black unburnt carbon soot on the vessel bottom.',
        ],
      },
    ],
    shortNotes: {
      examLabel: 'CBSE Class X Board · Ch 4 High-Yield Revision Sheet',
      tabLabel: 'Short Notes (CBSE Board)',
      boardStyle: true,
      snapshot: [
        'Carbon bonds strictly via covalent sharing (never C⁴⁺ or C⁴⁻); its versatility arises from Catenation (strong C—C chains/rings) and Tetravalency (valency 4, small atomic radius).',
        'Allotropes: Diamond (3D tetrahedral, hardest, insulator), Graphite (2D hexagonal layers, slippery, free e⁻ conductor), C₆₀ Buckminsterfullerene (soccer-ball cage).',
        'Homologous series: Same functional group & general formula; adjacent members differ by —CH₂— and 14 u; similar chemical properties, rising BP/MP with mass.',
        'Core Reactions: Combustion (blue vs. sooty flame), Oxidation (Alk. KMnO₄ → CH₃COOH), Hydrogenation (Ni/Pd → saturated fats), Substitution (CH₄ + Cl₂ + Sunlight), Dehydration (Conc. H₂SO₄, 443 K → C₂H₄), Esterification & Saponification.',
        'Soaps form spherical micelles (hydrophobic tail inside grease, hydrophilic —COO⁻Na⁺ head in water) but form insoluble scum with hard water (Ca²⁺/Mg²⁺); synthetic detergents work cleanly in hard water.',
      ],
      definitions: [
        {
          term: 'Catenation & Tetravalency',
          text: 'Catenation is carbon’s self-linking into chains/rings; tetravalency is its valency of 4 enabling strong covalent bonds with up to 4 atoms.',
        },
        {
          term: 'Homologous Series',
          text: 'Family of organic compounds with the same functional group where successive members differ by —CH₂— and 14 u.',
        },
        {
          term: 'Structural Isomers',
          text: 'Compounds having identical molecular formula but different structural arrangements (e.g., butane has 2 isomers; pentane has 3 isomers).',
        },
        {
          term: 'Esterification & Saponification',
          text: 'Esterification reacts acid + alcohol (conc. H₂SO₄) to form sweet-smelling ester + H₂O; saponification hydrolyses ester with NaOH back to alcohol + soap salt.',
          latex: '\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
        },
        {
          term: 'Soap Micelle',
          text: 'Spherical cluster of soap molecules with hydrophobic hydrocarbon tails embedded in oil/grease and hydrophilic —COO⁻Na⁺ heads pointing into water.',
        },
      ],
      formulas: [
        {
          label: 'Oxidation of Ethanol to Ethanoic Acid',
          latex: '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Alk. KMnO}_4 + \\Delta\\ \\text{or Acidified K}_2\\text{Cr}_2\\text{O}_7} \\text{CH}_3\\text{COOH}',
          observableChange: 'Purple colour of alkaline KMnO₄ disappears until all ethanol oxidises',
        },
        {
          label: 'Dehydration of Ethanol (Hot conc. H₂SO₄, 443 K)',
          latex: '\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Hot conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2(g) + \\text{H}_2\\text{O}(l)',
          observableChange: 'Yields unsaturated ethene gas; conc. H₂SO₄ acts as dehydrating agent',
        },
        {
          label: 'Catalytic Hydrogenation (Addition)',
          latex: '\\text{R}_2\\text{C=CR}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni or Pd catalyst}} \\text{R}_2\\text{CH–CHR}_2',
          observableChange: 'Liquid unsaturated vegetable oils harden into solid saturated fats',
        },
        {
          label: 'Substitution of Methane in Sunlight',
          latex: '\\text{CH}_4(g) + \\text{Cl}_2(g) \\xrightarrow{\\text{Sunlight}} \\text{CH}_3\\text{Cl}(g) + \\text{HCl}(g)',
          observableChange: 'Cl atom replaces H atom one by one in sunlight',
        },
        {
          label: 'Esterification & Saponification',
          latex: '\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\quad ; \\quad \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}',
          observableChange: 'Esterification releases sweet fruity odour; NaOH reverses it to soap salt + alcohol',
        },
        {
          label: 'Ethanol + Na & Ethanoic Acid + NaHCO₃',
          latex: '2\\text{Na} + 2\\text{C}_2\\text{H}_5\\text{OH} \\longrightarrow 2\\text{C}_2\\text{H}_5\\text{O}^-\\text{Na}^+ + \\text{H}_2(g)\\uparrow \\quad ; \\quad \\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\longrightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow',
          observableChange: 'H₂ burns with pop sound; CO₂ brisk effervescence turns lime water milky',
        },
      ],
      ncertActivities: [
        {
          activityNumber: 'Activity 4.5',
          title: 'Oxidation of Ethanol by Alkaline KMnO₄',
          observation: 'Purple KMnO₄ colour disappears initially as ethanol is oxidised to ethanoic acid, persisting once oxidation completes.',
        },
        {
          activityNumber: 'Activity 4.7 / 4.8',
          title: 'Esterification Sweet-Smell Test (Water Bath)',
          observation: 'Warming ethanol + glacial acetic acid + conc. H₂SO₄ in a water bath and pouring into water produces a sweet fruity odour of ethyl ethanoate.',
          latex: '\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}',
        },
        {
          activityNumber: 'Activity 4.10 & 4.12',
          title: 'Soap Emulsification & Hard Water Scum Comparison',
          observation: 'Soap emulsifies oil in soft water, but forms curdy white scum in hard water (Ca²⁺/Mg²⁺) where detergent lathers freely.',
        },
      ],
      comparisonTable: {
        title: 'Functional Group & IUPAC Naming Quick-Check',
        columns: ['Group', 'Formula', 'Prefix / Suffix', 'Example'],
        rows: [
          ['Halo', '—Cl, —Br', 'chloro- / bromo-', 'Bromopentane (C₅H₁₁Br)'],
          ['Alcohol', '—OH', '-ol', 'Ethanol (CH₃CH₂OH)'],
          ['Aldehyde', '—CHO', '-al', 'Hexanal (C₅H₁₁CHO)'],
          ['Ketone', '>C=O', '-one', 'Butanone (CH₃COCH₂CH₃)'],
          ['Carboxylic Acid', '—COOH', '-oic acid', 'Ethanoic acid (CH₃COOH)'],
        ],
      },
      examPointers: [
        {
          title: 'Glacial Acetic Acid & Vinegar',
          detail: 'Pure CH₃COOH freezes at 290 K (glacial acetic acid); 5–8% aqueous solution is vinegar.',
        },
        {
          title: 'Distinguish Ethanol vs. Ethanoic Acid',
          detail: 'Add NaHCO₃: ONLY Ethanoic acid gives brisk effervescence of CO₂ turning lime water milky; Ethanol shows no reaction.',
        },
        {
          title: 'Three Structural Isomers of Pentane (C₅H₁₂)',
          detail: 'n-Pentane (straight chain), Isopentane (2-methylbutane), and Neopentane (2,2-dimethylpropane).',
        },
      ],
    },
    ncertSolutions: [
      {
        id: 'c10-4-sol1',
        questionNumber: 'NCERT INTEXT 4.1',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What would be the electron-dot structure of carbon dioxide (CO₂) and a molecule of sulphur made up of eight atoms of sulphur (S₈)?',
        solutionSteps: [
          'Carbon Dioxide ($\\text{CO}_2$): Carbon $(2,4)$ needs 4 electrons and each Oxygen $(2,6)$ needs 2 electrons. Central carbon shares TWO electron pairs with each oxygen atom, forming two double covalent bonds ($\\text{O=C=O}$), while each oxygen retains two non-bonding lone pairs: $: \\ddot{\\text{O}} :: \\text{C} :: \\ddot{\\text{O}} :$.',
          'Sulphur molecule ($\\text{S}_8$): Each sulphur atom $(2,8,6)$ has 6 valence electrons and needs 2 more to complete its octet. Eight sulphur atoms link together in a puckered crown-shaped ring where each S shares 1 electron with its left neighbour and 1 electron with its right neighbour (forming 8 single $\\text{S—S}$ covalent bonds, with 2 lone pairs on every S).',
        ],
        equation: '::\\text{O}::\\text{C}::\\text{O}:: \\quad (\\text{O=C=O}) \\qquad ; \\qquad \\text{S}_8\\ (\\text{8-membered puckered crown ring})',
      },
      {
        id: 'c10-4-sol2',
        questionNumber: 'NCERT INTEXT 4.2',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What are the two properties of carbon which lead to the huge number of carbon compounds we see around us?',
        solutionSteps: [
          '1. Catenation: Carbon has the unique ability to form strong covalent bonds with other carbon atoms, producing long straight chains, branched chains, and closed rings of varying sizes with single, double, or triple bonds.',
          '2. Tetravalency: Because carbon has a valency of four, it can bond simultaneously with four other carbon atoms or atoms of monovalent/divalent elements (H, O, N, S, Cl). Carbon’s small atomic size enables its nucleus to hold shared electron pairs tightly, yielding exceptionally stable compounds.',
        ],
      },
      {
        id: 'c10-4-sol3',
        questionNumber: 'NCERT INTEXT 4.3',
        badgeTag: '★ CBSE Most Repeated',
        question: 'How many structural isomers can you draw for pentane (C₅H₁₂)? Draw and name all possible structural isomers.',
        solutionSteps: [
          'Pentane ($\\text{C}_5\\text{H}_{12}$) has exactly THREE structural isomers (same molecular formula, different carbon-chain skeletons):',
          '1. n-Pentane (Pentane — straight 5-carbon chain): $\\text{CH}_3\\text{—CH}_2\\text{—CH}_2\\text{—CH}_2\\text{—CH}_3$.',
          '2. Isopentane (2-Methylbutane — 4-carbon chain with 1 methyl branch on C-2): $\\text{CH}_3\\text{—CH(CH}_3\\text{)—CH}_2\\text{—CH}_3$.',
          '3. Neopentane (2,2-Dimethylpropane — 3-carbon chain with 2 methyl branches on central C-2): $\\text{C(CH}_3)_4$.',
        ],
        equation: '\\text{CH}_3(\\text{CH}_2)_3\\text{CH}_3 \\quad | \\quad \\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_3 \\quad | \\quad \\text{C(CH}_3)_4',
      },
      {
        id: 'c10-4-sol4',
        questionNumber: 'NCERT INTEXT 4.6',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Why is the conversion of ethanol to ethanoic acid an oxidation reaction? Write the balanced chemical equation specifying the oxidising agent.',
        solutionSteps: [
          'In converting ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) into ethanoic acid ($\\text{CH}_3\\text{COOH}$), one oxygen atom is ADDED to the molecule and two hydrogen atoms are REMOVED from it.',
          'Since oxidation is defined as the addition of oxygen and/or removal of hydrogen, this transformation is an oxidation reaction.',
          'Oxidising agent used: Alkaline potassium permanganate ($\\text{Alk. KMnO}_4 + \\text{Heat}$) OR Acidified potassium dichromate ($\\text{Acidified K}_2\\text{Cr}_2\\text{O}_7 + \\text{Heat}$).',
        ],
        equation: '\\text{CH}_3\\text{CH}_2\\text{OH} + 2[\\text{O}] \\xrightarrow{\\text{Alk. KMnO}_4 + \\Delta\\ \\text{or Acidified K}_2\\text{Cr}_2\\text{O}_7} \\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}',
      },
      {
        id: 'c10-4-sol5',
        questionNumber: 'NCERT EXERCISE 4.7',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What is a homologous series? Explain with an example and state any three characteristics.',
        solutionSteps: [
          'Definition: A homologous series is a family of organic compounds having the same functional group and similar chemical properties in which any two consecutive members differ by a $-\\text{CH}_2-$ unit ($14\\text{ u}$ molecular mass).',
          'Example (Alcohol Series): Methanol ($\\text{CH}_3\\text{OH}$), Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$), Propanol ($\\text{C}_3\\text{H}_7\\text{OH}$), Butanol ($\\text{C}_4\\text{H}_9\\text{OH}$).',
          'Three Characteristics: (1) All members are represented by the same general formula (e.g., $\\text{C}_n\\text{H}_{2n+1}\\text{OH}$); (2) Successive members differ by $-\\text{CH}_2-$ and $14\\text{ u}$; (3) Chemical properties are similar (same functional group), while physical properties such as boiling point and melting point increase gradually with rising molecular mass.',
        ],
      },
      {
        id: 'c10-4-sol6',
        questionNumber: 'NCERT EXERCISE 4.8',
        badgeTag: '★ CBSE Most Repeated',
        question: 'How can ethanol and ethanoic acid be differentiated on the basis of their physical and chemical properties?',
        solutionSteps: [
          'Physical Properties: (1) Odour — Ethanol has a pleasant alcoholic smell; Ethanoic acid has a sharp, pungent vinegar smell. (2) Melting Point — Pure ethanoic acid freezes easily at $290\\text{ K}$ ($17^\\circ\\text{C}$, glacial acetic acid), whereas ethanol melts at a much lower $156\\text{ K}$ (remains liquid in winter).',
          'Chemical Property 1 (Litmus Test): Ethanoic acid turns blue litmus paper red (acidic), whereas ethanol has no effect on litmus (neutral).',
          'Chemical Property 2 ($\\text{NaHCO}_3$ / $\\text{Na}_2\\text{CO}_3$ Test): Adding $\\text{NaHCO}_3$ to ethanoic acid produces brisk effervescence of $\\text{CO}_2$ gas (turns lime water milky), whereas ethanol shows NO reaction.',
        ],
        equation: '\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\longrightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2(g)\\uparrow',
      },
      {
        id: 'c10-4-sol7',
        questionNumber: 'NCERT EXERCISE 4.10 & 4.15',
        badgeTag: '★ CBSE Most Repeated',
        question: 'Explain the mechanism of the cleansing action of soaps (micelle formation) AND explain why scum is formed when hard water is treated with soap.',
        solutionSteps: [
          'Dual Nature of Soap: A soap molecule ($\\text{R—COO}^-\\text{Na}^+$) has a non-polar hydrophobic hydrocarbon tail (dissolves in oil/grease) and a polar hydrophilic ionic head ($-\\text{COO}^-\\text{Na}^+$, dissolves in water).',
          'Micelle Formation: In water, soap molecules surround an oily dirt droplet with hydrophobic tails pointing inward into the grease and hydrophilic ionic heads facing outward into water, forming a spherical MICELLE.',
          'Emulsification & Rinsing: Ion–ion repulsion between negatively charged micelle exteriors prevents clumping; mechanical agitation lifts the oil-trapping micelles into water so dirt washes away cleanly.',
          'Why Scum Forms in Hard Water: Hard water contains dissolved calcium ($\\text{Ca}^{2+}$) and magnesium ($\\text{Mg}^{2+}$) ions. These ions react with soap molecules to form an insoluble curdy white precipitate called SCUM, reducing lather until excess soap is wasted.',
        ],
      },
      {
        id: 'c10-4-sol8',
        questionNumber: 'NCERT EXERCISE 4.12',
        badgeTag: '★ CBSE Most Repeated',
        question: 'What is hydrogenation? What is its industrial application? Write the balanced chemical equation.',
        solutionSteps: [
          'Definition: Hydrogenation is an addition reaction in which hydrogen ($\\text{H}_2$) is added across the double or triple bonds of unsaturated hydrocarbons in the presence of a Nickel ($\\text{Ni}$) or Palladium ($\\text{Pd}$) catalyst to produce saturated hydrocarbons.',
          'Industrial Application: Used commercially to convert liquid unsaturated vegetable oils (containing long unsaturated carbon chains) into semi-solid saturated fats (vegetable ghee / vanaspati).',
        ],
        equation: '\\text{R}_2\\text{C=CR}_2\\ (\\text{Liquid vegetable oil}) + \\text{H}_2 \\xrightarrow{\\text{Ni or Pd catalyst}} \\text{R}_2\\text{CH–CHR}_2\\ (\\text{Solid saturated fat})',
      },
    ],
    competencyQuestions: [
      {
        id: 'c10-4-cbq1',
        code: 'CBSE BOARD · Q1 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Carbon forms covalent bonds by sharing its four valence electrons rather than forming $\\text{C}^{4+}$ or $\\text{C}^{4-}$ ions. Reason (R): It is difficult for 6 protons in a carbon nucleus to hold 10 electrons ($\\text{C}^{4-}$), and losing 4 electrons ($\\text{C}^{4+}$) requires an enormous amount of energy.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Both energetic/electrostatic constraints (6 protons unable to hold 10 electrons, and huge ionisation energy to remove 4 electrons) directly force carbon to share electrons covalently.',
          'Hence Assertion (A) is true, Reason (R) is true, and R is the exact explanation of A.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c10-4-cbq2',
        code: 'CBSE BOARD · Q2 · ASSERTION–REASON',
        questionType: 'Assertion–Reason',
        marks: 1,
        scenario:
          'Assertion (A): Successive members of the alcohol homologous series ($\\text{CH}_3\\text{OH}$, $\\text{C}_2\\text{H}_5\\text{OH}$, $\\text{C}_3\\text{H}_7\\text{OH}$) show similar chemical properties but increasing boiling points. Reason (R): All members share the same $-\\text{OH}$ functional group while molecular mass increases by $14\\text{ u}$ ($-\\text{CH}_2-$) at each step.',
        question:
          'Choose the correct option: (a) Both A and R are true and R is the correct explanation of A; (b) Both A and R are true but R is not the correct explanation of A; (c) A is true but R is false; (d) A is false but R is true.',
        stepByStepAnalysis: [
          'Chemical properties depend on the functional group ($-\\text{OH}$), which is identical across the homologous series.',
          'Physical properties like boiling point depend on molecular mass, which rises steadily by $14\\text{ u}$ per $-\\text{CH}_2-$ increment.',
        ],
        finalAnswer: '(a) Both A and R are true, and R is the correct explanation of A.',
      },
      {
        id: 'c10-4-cbq3',
        code: 'CBSE BOARD · Q3 · IUPAC NAMING & STRUCTURAL FORMULAS',
        questionType: 'IUPAC & Structure',
        marks: 2,
        scenario:
          'CBSE frequently tests rapid structural-formula writing for NCERT Exercise 4.5 functional-group compounds.',
        question:
          'Write the condensed structural formula and identify the functional group for each of the following four compounds: (i) Ethanoic acid, (ii) Bromopentane, (iii) Butanone, (iv) Hexanal.',
        stepByStepAnalysis: [
          '(i) Ethanoic acid ($2\\text{ C}$, carboxylic acid $-\\text{COOH}$): $\\text{CH}_3\\text{—COOH}$.',
          '(ii) Bromopentane ($5\\text{ C}$, halo $-\\text{Br}$): $\\text{CH}_3\\text{—CH}_2\\text{—CH}_2\\text{—CH}_2\\text{—CH}_2\\text{—Br}$ (1-bromopentane; structural isomers exist by moving $-\\text{Br}$ to C-2 or C-3).',
          '(iii) Butanone ($4\\text{ C}$, ketone $>\\text{C=O}$): $\\text{CH}_3\\text{—CO—CH}_2\\text{—CH}_3$.',
          '(iv) Hexanal ($6\\text{ C}$, aldehyde $-\\text{CHO}$): $\\text{CH}_3\\text{—CH}_2\\text{—CH}_2\\text{—CH}_2\\text{—CH}_2\\text{—CHO}$.',
        ],
        finalAnswer:
          '(i) $\\text{CH}_3\\text{COOH}$ ($-\\text{COOH}$); (ii) $\\text{C}_5\\text{H}_{11}\\text{Br}$ ($-\\text{Br}$); (iii) $\\text{CH}_3\\text{COCH}_2\\text{CH}_3$ ($>\\text{C=O}$); (iv) $\\text{C}_5\\text{H}_{11}\\text{CHO}$ ($-\\text{CHO}$).',
      },
      {
        id: 'c10-4-cbq4',
        code: 'CBSE BOARD · Q4 · ESTERIFICATION vs. SAPONIFICATION',
        questionType: 'Give Reason',
        marks: 3,
        scenario:
          'A student prepares a sweet-smelling organic liquid X by warming ethanoic acid with ethanol in the presence of a few drops of concentrated $\\text{H}_2\\text{SO}_4$. Later, liquid X is boiled with aqueous sodium hydroxide ($\\text{NaOH}$) to regenerate ethanol.',
        question:
          '(a) Identify X and write the balanced chemical equation for its formation. (1 mark)\n(b) State the dual role of concentrated $\\text{H}_2\\text{SO}_4$. (0.5 mark)\n(c) Name the second reaction with $\\text{NaOH}$, write its balanced equation, and state one industrial use of both reactions. (1.5 marks)',
        stepByStepAnalysis: [
          '(a) X = Ethyl ethanoate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$). Esterification: $\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$.',
          '(b) Conc. $\\text{H}_2\\text{SO}_4$ acts as both an acid CATALYST and a DEHYDRATING AGENT (removes water).',
          '(c) Second reaction = Saponification: $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}$. Uses: Esterification makes perfumes/flavourings; Saponification manufactures soaps.',
        ],
        finalAnswer:
          'X = Ethyl ethanoate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$); conc. $\\text{H}_2\\text{SO}_4$ = catalyst & dehydrating agent; $\\text{NaOH}$ hydrolysis = Saponification (soap making).',
        equation:
          '\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\quad ; \\quad \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}',
      },
      {
        id: 'c10-4-cbq5',
        code: 'CBSE BOARD · Q5 · CLASSIC 5-MARK ORGANIC IDENTIFICATION PUZZLE',
        questionType: 'Organic Identification',
        marks: 5,
        scenario:
          'An organic compound A (molecular formula $\\text{C}_2\\text{H}_6\\text{O}$) is an active ingredient of all alcoholic drinks and a good solvent. When A is heated with excess concentrated $\\text{H}_2\\text{SO}_4$ at $443\\text{ K}$, it yields an unsaturated hydrocarbon B ($\\text{C}_2\\text{H}_4$). Compound B adds one molecule of hydrogen in the presence of Nickel catalyst to form a saturated hydrocarbon C ($\\text{C}_2\\text{H}_6$). On combustion, 1 mole of C produces 2 moles of $\\text{CO}_2$ and 3 moles of $\\text{H}_2\\text{O}$. Meanwhile, warming A with alkaline $\\text{KMnO}_4$ oxidises it to compound D ($\\text{C}_2\\text{H}_4\\text{O}_2$), which gives brisk effervescence with $\\text{NaHCO}_3$.',
        question:
          '(a) Identify compounds A, B, C, and D with their IUPAC names and formulas. (2 marks)\n(b) Write balanced chemical equations for: (i) A $\\rightarrow$ B, (ii) B $\\rightarrow$ C, (iii) A $\\rightarrow$ D. (2 marks)\n(c) State the exact chemical role of conc. $\\text{H}_2\\text{SO}_4$ in A $\\rightarrow$ B and what happens when A and D are warmed together with conc. $\\text{H}_2\\text{SO}_4$. (1 mark)',
        stepByStepAnalysis: [
          '(a) Identifications: A = Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$); B = Ethene ($\\text{CH}_2\\text{=CH}_2$); C = Ethane ($\\text{CH}_3\\text{—CH}_3$); D = Ethanoic acid ($\\text{CH}_3\\text{COOH}$).',
          '(b-i) Dehydration (A $\\rightarrow$ B): $\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Hot conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{CH}_2\\text{=CH}_2 + \\text{H}_2\\text{O}$.',
          '(b-ii) Hydrogenation (B $\\rightarrow$ C): $\\text{CH}_2\\text{=CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3\\text{—CH}_3$.',
          '(b-iii) Oxidation (A $\\rightarrow$ D): $\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Alk. KMnO}_4 + \\Delta} \\text{CH}_3\\text{COOH}$.',
          '(c) Conc. $\\text{H}_2\\text{SO}_4$ acts as a DEHYDRATING AGENT in A $\\rightarrow$ B. Warming A (ethanol) + D (ethanoic acid) + conc. $\\text{H}_2\\text{SO}_4$ produces sweet-smelling Ethyl ethanoate ester ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$) + $\\text{H}_2\\text{O}$.',
        ],
        finalAnswer:
          'A = Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$), B = Ethene ($\\text{C}_2\\text{H}_4$), C = Ethane ($\\text{C}_2\\text{H}_6$), D = Ethanoic acid ($\\text{CH}_3\\text{COOH}$); Conc. $\\text{H}_2\\text{SO}_4$ = dehydrating agent; A + D gives sweet-smelling ethyl ethanoate ester.',
        equation:
          '\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ 443\\text{ K}} \\text{C}_2\\text{H}_4 \\xrightarrow{\\text{H}_2,\\ \\text{Ni}} \\text{C}_2\\text{H}_6 \\quad ; \\quad \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Alk. KMnO}_4} \\text{CH}_3\\text{COOH}',
      },
      {
        id: 'c10-4-cbq6',
        code: 'CBSE BOARD · Q6 · CASE-BASED QUESTION (SOAPS, MICELLES & HARD WATER)',
        questionType: 'Case-Based',
        marks: 4,
        scenario:
          'A student takes two test tubes X and Y containing $10\\text{ mL}$ of rainwater (soft water) and $10\\text{ mL}$ of borewell water rich in $\\text{CaCl}_2$ and $\\text{MgSO}_4$ (hard water) respectively. Five drops of soap solution are added to each and shaken vigorously. Tube X produces rich persistent foam, whereas Tube Y forms minimal foam and a curdy white deposit. Repeating Tube Y with a synthetic detergent produces rich foam with zero white deposit.',
        question:
          '(a) Name the curdy white deposit formed in Tube Y and identify the exact ions responsible for it. (1 mark)\n(b) Explain how soap removes oily grease from fabric in Tube X using the terms hydrophobic tail, hydrophilic head, and micelle. (2 marks)\n(c) Why did the synthetic detergent succeed in Tube Y where soap failed? (1 mark)',
        stepByStepAnalysis: [
          '(a) The curdy white insoluble deposit is SCUM, formed when soap reacts with dissolved calcium ($\\text{Ca}^{2+}$) and magnesium ($\\text{Mg}^{2+}$) ions present in hard water.',
          '(b) Soap molecules have a hydrophobic hydrocarbon tail (dissolves in oil/grease) and a hydrophilic $-\\text{COO}^-\\text{Na}^+$ ionic head (dissolves in water). They arrange radially around oil droplets with tails inward and ionic heads outward to form spherical MICELLES, emulsifying grease into water so agitation rinses it off.',
          '(c) Detergents are sodium salts of sulphonic acids (or ammonium salts) whose charged ends do NOT form insoluble precipitates with $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ ions—so they clean effectively even in hard water without forming scum.',
        ],
        finalAnswer:
          '(a) Scum caused by $\\text{Ca}^{2+}$ & $\\text{Mg}^{2+}$ ions; (b) Spherical micelle with hydrophobic tails inside grease & hydrophilic $-\\text{COO}^-\\text{Na}^+$ heads facing water; (c) Detergents do not precipitate insoluble salts with $\\text{Ca}^{2+}$/$\\text{Mg}^{2+}$.',
      },
    ],
  },
];
