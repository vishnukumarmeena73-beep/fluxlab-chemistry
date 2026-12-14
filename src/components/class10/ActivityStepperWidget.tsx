import React, { useState } from 'react';
import { FlaskConical, ChevronLeft, ChevronRight } from 'lucide-react';
import { MathTex } from '../MathTex';
import { ExamKeywordText } from '../class9/ExamKeywordText';

interface ActivityStep {
  stepNumber: number;
  label: string;
  headline: string;
  description: string;
  boardTakeaway: string;
  equationLatex?: string;
}

interface NcertActivityModule {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  steps: ActivityStep[];
}

const CH2_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'act-2-3',
    badge: 'NCERT ACTIVITY 2.3',
    title: 'Zinc Granules + Dilute H₂SO₄ (Soap-Bubble Pop Test)',
    subtitle: 'Proving that reactive metals displace hydrogen gas from dilute mineral acids',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Assemble Delivery Tube & Soap-Solution Trough',
        description:
          'Place about 5 mL of dilute sulphuric acid ($\\text{H}_2\\text{SO}_4$) in a clamped boiling tube and add a few zinc granules ($\\text{Zn}$). Fit a one-holed cork carrying a bent glass delivery tube dipping into a trough of soap solution.',
        boardTakeaway:
          'Use dilute $\\text{H}_2\\text{SO}_4$ or $\\text{HCl}$ — never $\\text{HNO}_3$ (a strong oxidising agent that oxidises $\\text{H}_2$ to $\\text{H}_2\\text{O}$).',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Reaction',
        headline: 'Effervescence & Rising Hydrogen-Filled Soap Bubbles',
        description:
          'Brisk bubbles immediately form on the surface of the zinc granules as zinc displaces hydrogen. The colourless, odourless gas travels through the delivery tube and inflates lightweight soap bubbles that float upward because $\\text{H}_2$ is lighter than air.',
        boardTakeaway:
          'Reaction is exothermic (the test tube becomes slightly warm) and forms soluble colourless zinc sulphate ($\\text{ZnSO}_4$).',
        equationLatex: '\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\longrightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\uparrow',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Observation & Board Takeaway',
        headline: 'Burning Candle Ignites Bubble with a Sharp Pop Sound',
        description:
          'Bring a burning candle close to a gas-filled soap bubble rising from the trough. The gas ignites instantaneously with a characteristic “pop” sound, confirming hydrogen gas ($\\text{H}_2$).',
        boardTakeaway:
          'Board keyword: “Burns with a pop sound” confirms $\\text{H}_2(g)$. General rule: $\\text{Acid} + \\text{Metal} \\rightarrow \\text{Salt} + \\text{H}_2(g)$.',
        equationLatex: '2\\text{H}_2(g) + \\text{O}_2(g) \\xrightarrow{\\text{spark}} 2\\text{H}_2\\text{O}(g)\\text{ (pop sound)}',
      },
    ],
  },
  {
    id: 'act-2-9',
    badge: 'NCERT ACTIVITY 2.9',
    title: 'Dry HCl Gas vs. Wet Blue Litmus Paper',
    subtitle: 'Proving acids show acidic behaviour only in the presence of water (H₃O⁺ ions)',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Generate HCl Gas & Pass Through Calcium Chloride Guard Tube',
        description:
          'Take about 1 g solid $\\text{NaCl}$ in a clean, dry test tube and carefully add concentrated $\\text{H}_2\\text{SO}_4$. On humid days, pass the evolved $\\text{HCl}$ gas through a guard tube packed with anhydrous calcium chloride ($\\text{CaCl}_2$) to absorb moisture.',
        boardTakeaway:
          'CBSE frequently asks: “Why is a guard tube containing anhydrous $\\text{CaCl}_2$ used on humid days?” Answer: To dry the $\\text{HCl}$ gas by absorbing atmospheric moisture.',
        equationLatex: '\\text{NaCl}(s) + \\text{H}_2\\text{SO}_4(\\text{conc.}) \\longrightarrow \\text{NaHSO}_4(s) + \\text{HCl}(g)\\uparrow',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Reaction (Dry Test)',
        headline: 'Test Dry HCl Gas with Dry Blue Litmus Paper',
        description:
          'Hold a strip of completely DRY blue litmus paper at the mouth of the delivery tube. Observe carefully: NO colour change occurs — the dry blue litmus paper remains blue.',
        boardTakeaway:
          'In the absence of water, covalent $\\text{HCl}$ molecules do not dissociate to release $\\text{H}^+$ / $\\text{H}_3\\text{O}^+$ ions, so dry $\\text{HCl}$ gas is non-acidic.',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Observation & Board Takeaway',
        headline: 'Moist Blue Litmus Turns Red Immediately',
        description:
          'Now hold a WET (moist) blue litmus paper at the delivery tube mouth. It immediately turns red because $\\text{HCl}$ gas dissolves in the thin film of water on the paper and ionises into hydronium ions ($\\text{H}_3\\text{O}^+$).',
        boardTakeaway:
          'Hydrogen ions cannot exist alone; they combine with water to form hydronium ions ($\\text{H}_3\\text{O}^+$). Acidic character requires aqueous ionisation.',
        equationLatex: '\\text{HCl}(g) + \\text{H}_2\\text{O}(l) \\longrightarrow \\text{H}_3\\text{O}^+(aq) + \\text{Cl}^-(aq)',
      },
    ],
  },
];

const CH1_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'act-1-5',
    badge: 'NCERT ACTIVITY 1.5',
    title: 'Heating Green Ferrous Sulphate Crystals (FeSO₄·7H₂O)',
    subtitle: 'Dehydration followed by thermal decomposition with burning-sulphur odour',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Take Pale-Green FeSO₄·7H₂O in a Dry Boiling Tube',
        description:
          'Place 2 g of pale-green hydrated ferrous sulphate crystals ($\\text{FeSO}_4\\cdot 7\\text{H}_2\\text{O}$) in a clean, dry boiling tube held with tongs, pointing the mouth away from yourself and classmates.',
        boardTakeaway:
          'Never sniff gases directly — waft the fumes gently toward your nose as shown in NCERT Fig. 1.4.',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Reaction',
        headline: 'Gentle Heating Turns Green Crystals Dirty White',
        description:
          'On initial heating, the 7 molecules of water of crystallisation escape as steam, converting pale-green $\\text{FeSO}_4\\cdot 7\\text{H}_2\\text{O}$ into anhydrous white $\\text{FeSO}_4$.',
        boardTakeaway:
          'Always mention BOTH colour transitions in 3-mark answers: pale green $\\rightarrow$ white (anhydrous) $\\rightarrow$ reddish-brown residue.',
        equationLatex: '\\text{FeSO}_4\\cdot 7\\text{H}_2\\text{O}(s) \\xrightarrow{\\Delta} \\text{FeSO}_4(s) + 7\\text{H}_2\\text{O}(g)',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Observation & Board Takeaway',
        headline: 'Strong Heating Leaves Reddish-Brown Fe₂O₃ & Pungent SO₂/SO₃',
        description:
          'Continued strong heating decomposes anhydrous $\\text{FeSO}_4$ into reddish-brown solid ferric oxide ($\\text{Fe}_2\\text{O}_3$) and two acidic gases ($\\text{SO}_2$ and $\\text{SO}_3$) with the characteristic smell of burning sulphur.',
        boardTakeaway:
          'A single reactant breaks into three products — classic thermal decomposition (endothermic) reaction.',
        equationLatex: '2\\text{FeSO}_4(s) \\xrightarrow{\\Delta} \\text{Fe}_2\\text{O}_3(s) + \\text{SO}_2(g) + \\text{SO}_3(g)',
      },
    ],
  },
];

const CH3_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'act-3-14',
    badge: 'NCERT ACTIVITY 3.14',
    title: 'Conditions Necessary for Rusting of Iron (3-Tube Proof)',
    subtitle: 'Proving that BOTH air (O₂) and moisture (H₂O) are required simultaneously for iron to rust',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Prepare Three Corked Test Tubes (A, B, and C) with Clean Iron Nails',
        description:
          'Place clean, shiny iron nails in three test tubes A, B, and C. Add ordinary tap water to Tube A (air + water present). Pour freshly boiled distilled water into Tube B (dissolved air expelled) and float 1 mL of oil on top to seal out atmospheric oxygen. Put anhydrous calcium chloride ($\\text{CaCl}_2$) pellets in Tube C to absorb all moisture, leaving only dry air.',
        boardTakeaway:
          'Each control tube isolates one essential factor: Tube A = air + water; Tube B = water only (oil blocks $\\text{O}_2$); Tube C = dry air only (anhydrous $\\text{CaCl}_2$ absorbs moisture).',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Exposure',
        headline: 'Cork Tightly & Leave All Three Tubes Undisturbed for a Few Days',
        description:
          'Close all three test tubes with airtight rubber corks and leave them undisturbed for several days. In Tube A, oxygen from air and water molecules attack the exposed iron surface. In Tube B, the floating oil barrier stops atmospheric $\\text{O}_2$ from dissolving into the boiled water. In Tube C, anhydrous $\\text{CaCl}_2$ keeps the enclosed air completely dry.',
        boardTakeaway:
          'CBSE frequently asks: “Why is boiled distilled water covered with oil in Tube B?” Answer: Boiling removes dissolved $\\text{O}_2$, and the oil layer prevents atmospheric oxygen from entering the water.',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Observation & Board Takeaway',
        headline: 'Reddish-Brown Rust Appears ONLY in Tube A; Nails in B & C Remain Shiny',
        description:
          'After a few days, iron nails in Tube A develop a flaky reddish-brown coating of rust (hydrated iron(III) oxide, $\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$). Nails in Tube B (water without air) and Tube C (dry air without moisture) show NO rusting at all.',
        boardTakeaway:
          'Board conclusion: Both air ($\\text{O}_2$) AND moisture ($\\text{H}_2\\text{O}$) are simultaneously necessary for iron to rust. Cutting off either agent (painting, oiling, greasing, galvanising, or alloying) stops corrosion.',
        equationLatex: '4\\text{Fe}(s) + 3\\text{O}_2(g) + 2x\\text{H}_2\\text{O}(l) \\longrightarrow 2\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}(s)\\text{ (reddish-brown rust)}',
      },
    ],
  },
];

const CH4_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'act-4-7',
    badge: 'NCERT ACTIVITY 4.7 · ESTERIFICATION',
    title: 'Esterification Sweet-Smell Test (Warm Water Bath)',
    subtitle: 'Synthesising sweet-smelling ethyl ethanoate ester from ethanol and glacial ethanoic acid',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Mix Ethanol, Glacial Ethanoic Acid & Conc. H₂SO₄ in a Test Tube',
        description:
          'Take $1\\text{ mL}$ of absolute ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and $1\\text{ mL}$ of glacial acetic acid ($\\text{CH}_3\\text{COOH}$) in a clean test tube. Carefully add a few drops of concentrated sulphuric acid ($\\text{H}_2\\text{SO}_4$) along the wall of the test tube.',
        boardTakeaway:
          'Dual role of concentrated $\\text{H}_2\\text{SO}_4$: acts as an acid CATALYST and a DEHYDRATING AGENT (removes water to push ester formation forward).',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Reaction',
        headline: 'Warm Gently in a Water Bath (Never Direct Flame!) for 5 Minutes',
        description:
          'Place the test tube inside a beaker containing warm water (a water bath) and heat gently for at least 5 minutes. Direct heating over a Bunsen flame is avoided because ethanol is highly inflammable.',
        boardTakeaway:
          'CBSE frequently asks: “Why is the reaction mixture heated in a water bath instead of directly on a flame?” Answer: Ethanol has a low boiling point and is highly flammable.',
        equationLatex:
          '\\text{CH}_3\\text{COOH}(l) + \\text{CH}_3\\text{CH}_2\\text{OH}(l) \\xrightarrow{\\text{Conc. H}_2\\text{SO}_4,\\ \\Delta} \\text{CH}_3\\text{COOC}_2\\text{H}_5(l) + \\text{H}_2\\text{O}(l)',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Observation & Board Takeaway',
        headline: 'Pour into Beaker of Water → Unmistakable Sweet Fruity Aroma',
        description:
          'Pour the warmed contents carefully into a beaker containing $20\\text{–}50\\text{ mL}$ of water and gently waft the vapours toward your nose. An unmistakable, pleasant sweet fruity odour of ethyl ethanoate ester emerges while unreacted acid and alcohol dissolve in water.',
        boardTakeaway:
          'Esters are sweet-smelling substances used in perfumes and flavouring agents. Treating the ester back with $\\text{NaOH}$ reverses the process (Saponification).',
        equationLatex:
          '\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{\\Delta} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}\\text{ (Saponification)}',
      },
    ],
  },
];

const C9_CH5_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'exp-9-1',
    badge: 'PRESCRIBED EXPERIMENT 1 · EXPLORATION CH. 5',
    title: 'Preparing & Distinguishing True Solution, Colloid, and Suspension',
    subtitle: 'Testing transparency, stability on standing, filterability, and the Tyndall beam across three prepared beakers',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Prepare',
        headline: 'Prepare Beakers A (Common Salt), B (Starch / Dilute Milk) & C (Chalk Powder)',
        description:
          'Take three clean 100 mL beakers half-filled with distilled water. Stir one spatula of common salt ($\\text{NaCl}$) into Beaker A until crystal clear, a few drops of milk (or boiled starch paste) into Beaker B to form a translucent sol, and finely powdered chalk ($\\text{CaCO}_3$) into Beaker C.',
        boardTakeaway:
          'Record initial appearance immediately: Beaker A is crystal clear and transparent, Beaker B is faintly translucent/uniform, and Beaker C is cloudy/opaque with visible white grains.',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Stability & Filtration',
        headline: 'Leave Undisturbed for 10 Minutes, Then Pour Through Ordinary Filter Paper',
        description:
          'Keep all three beakers undisturbed on the bench for 10 minutes: Beakers A and B remain stable with NO settling, while coarse chalk grains in Beaker C settle to the floor. When poured through ordinary filter paper, BOTH Beaker A (true solution) and Beaker B (colloid) pass completely into the filtrate with zero residue, whereas Beaker C leaves a white chalk residue on the filter cone.',
        boardTakeaway:
          'Exam favourite: Ordinary filter paper CANNOT separate a colloid from a true solution because colloidal particles ($1\\text{–}1000\\text{ nm}$) are still smaller than filter paper pores—use centrifugation or Tyndall beam instead.',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Tyndall Beam & Verdict',
        headline: 'Pass a Narrow Torch / Laser Beam in a Darkened Corner to Confirm Colloid',
        description:
          'Direct a narrow torch or laser beam horizontally through all three beakers in a dimly lit room. The light path stays completely INVISIBLE inside Beaker A ($< 1\\text{ nm}$ ions), lights up as a vivid glowing TYNDALL CONE inside Beaker B ($1\\text{–}1000\\text{ nm}$ droplets), and gets blocked or irregularly scattered by stirred particles in Beaker C ($> 1000\\text{ nm}$).',
        boardTakeaway:
          'Three-test diagnostic verdict: Transparency + Zero Residue + No Tyndall = True Solution; Translucent + Zero Residue + Vivid Tyndall = Colloid; Settles + Filter Residue = Suspension.',
        equationLatex:
          '\\text{Particle Diameter:}\\quad \\text{True Solution } (< 1\\text{ nm}) \\; < \\; \\text{Colloid } (1\\text{–}1000\\text{ nm}) \\; < \\; \\text{Suspension } (> 1000\\text{ nm})',
      },
    ],
  },
];

const C9_CH8_ACTIVITIES: NcertActivityModule[] = [
  {
    id: 'disc-9-8',
    badge: 'NCERT DISCOVERY STEPPER · RUTHERFORD (1911)',
    title: 'Rutherford’s Gold Foil α-Particle Scattering Discovery',
    subtitle: 'Walking step-by-step from the 1000-atom-thick gold foil setup to scattering observations and the nuclear atom breakthrough',
    steps: [
      {
        stepNumber: 1,
        label: 'Step 1 · Setup',
        headline: 'Aim Fast-Moving Doubly Charged α-Particles at Ultra-Thin Gold Foil',
        description:
          'Ernest Rutherford directed a narrow beam of fast-moving, positively charged $\\alpha$-particles ($\\text{He}^{2+}$ nuclei, mass $4\\text{ u}$) through a lead slit onto an ultra-thin gold foil—only about $1000$ atoms thick—surrounded by a circular zinc sulphide ($\\text{ZnS}$) fluorescent detector screen.',
        boardTakeaway:
          'Why gold foil? Gold has the highest malleability among metals, allowing it to be hammered into an extraordinarily thin sheet ($\\approx 1000$ atoms thick) so $\\alpha$-particles interact with minimal layers.',
      },
      {
        stepNumber: 2,
        label: 'Step 2 · Observations',
        headline: 'Most Pass Straight Through; Few Deflect; 1 in 12,000 Rebounds 180°',
        description:
          'Rutherford expected only tiny deflections from Thomson’s “Plum Pudding” sphere. Instead: (1) Most fast $\\alpha$-particles passed straight through undeflected; (2) a small fraction deflected by small angles; and (3) astonishingly, about $1$ out of every $12,000$ $\\alpha$-particles rebounded straight back ($180^\\circ$).',
        boardTakeaway:
          'Rutherford compared the $180^\\circ$ rebound to firing a 15-inch artillery shell at tissue paper and seeing it bounce back—proving Thomson’s spread-out positive sphere model was impossible.',
      },
      {
        stepNumber: 3,
        label: 'Step 3 · Nuclear Breakthrough',
        headline: 'Tiny Dense Positive Nucleus Surrounded by Vast Empty Space',
        description:
          'From the three observations, Rutherford established the Nuclear Model: (1) Most space inside an atom is EMPTY; (2) all positive charge and almost all atomic mass are concentrated in a tiny central NUCLEUS (radius $\\approx 10^{-5}$ times the atomic radius); (3) electrons revolve around the nucleus in circular paths.',
        boardTakeaway:
          'Drawback solved by Niels Bohr (1913): Accelerating revolving electrons should radiate energy and spiral into the nucleus—Bohr restricted electrons to non-radiating discrete stationary shells ($K, L, M, N$).',
        equationLatex:
          'r_{\\text{nucleus}} \\approx 10^{-5}\\, r_{\\text{atom}} \\qquad ; \\qquad N_{\\max}(n) = 2n^2',
      },
    ],
  },
];

interface ActivityStepperWidgetProps {
  chapterId: 'c9-ch5' | 'c9-ch8' | 'c10-ch1' | 'c10-ch2' | 'c10-ch3' | 'c10-ch4';
}

const ActivityApparatusSVG: React.FC<{ activityId: string; stepIndex: number }> = ({
  activityId,
  stepIndex,
}) => {
  if (activityId === 'disc-9-8') {
    const showRays = stepIndex >= 1;
    const showBreakthrough = stepIndex === 2;
    return (
      <svg
        viewBox="0 0 640 220"
        className="w-full h-auto"
        role="img"
        aria-label="Rutherford gold foil alpha particle scattering experiment apparatus showing alpha source, gold foil, circular ZnS screen, undeflected rays, small deflections, and rare 180 degree rebound"
      >
        <defs>
          <marker id="ruthAlphaArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#C2410C" />
          </marker>
          <marker id="ruthRebArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1D4ED8" />
          </marker>
        </defs>

        <text x="320" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
          {stepIndex === 0
            ? 'STAGE 1: α-SOURCE (He²⁺) + LEAD SLIT + 1000-ATOM GOLD FOIL + ZnS SCREEN'
            : stepIndex === 1
              ? 'STAGE 2: MOST PASS STRAIGHT · FEW DEFLECT · 1 IN 12,000 REBOUNDS 180°'
              : 'STAGE 3: NUCLEAR ATOM — DENSE POSITIVE NUCLEUS + VAST EMPTY SPACE'}
        </text>

        {/* Left: Lead Block α-Source */}
        <g transform="translate(22, 92)">
          <rect x="0" y="0" width="66" height="40" rx="4" className="fill-stone-700 dark:fill-stone-600" />
          <circle cx="30" cy="20" r="8" fill="#C2410C" />
          <text x="30" y="23" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[8px] font-bold">
            α
          </text>
          <rect x="66" y="14" width="10" height="12" className="fill-stone-500" />
          <text x="33" y="54" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px] font-semibold">
            α-Source (Pb)
          </text>
        </g>

        {/* Circular ZnS Detector Screen */}
        <path
          d="M 164 68 A 82 82 0 1 1 164 156"
          fill="none"
          stroke="#047857"
          strokeWidth="3.2"
          strokeDasharray={stepIndex === 0 ? '4 2' : undefined}
        />
        <text x="234" y="42" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8px] font-bold">
          Circular ZnS Fluorescent Screen
        </text>

        {/* Ultra-thin Gold Foil Sheet at Center */}
        <rect x="228" y="64" width="5" height="96" fill="#D97706" rx="1" />
        <text x="230" y="176" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[8px] font-bold">
          Gold Foil (~1000 atoms)
        </text>

        {/* Primary Incident Beam */}
        <line x1="98" y1="112" x2="224" y2="112" stroke="#C2410C" strokeWidth="2.4" markerEnd="url(#ruthAlphaArr)" />

        {/* Scattering Rays (Stages 2 & 3) */}
        {showRays && (
          <g>
            {/* Most pass straight through */}
            <line x1="233" y1="104" x2="310" y2="104" stroke="#C2410C" strokeWidth="2" markerEnd="url(#ruthAlphaArr)" />
            <line x1="233" y1="112" x2="312" y2="112" stroke="#C2410C" strokeWidth="2.4" markerEnd="url(#ruthAlphaArr)" />
            <line x1="233" y1="120" x2="310" y2="120" stroke="#C2410C" strokeWidth="2" markerEnd="url(#ruthAlphaArr)" />
            {/* Small-angle deflections */}
            <line x1="233" y1="106" x2="296" y2="66" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#ruthAlphaArr)" />
            <line x1="233" y1="118" x2="296" y2="158" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#ruthAlphaArr)" />
            {/* Rare 1-in-12,000 180-degree rebound */}
            <path d="M 227 110 Q 198 98 168 82" fill="none" stroke="#1D4ED8" strokeWidth="1.7" strokeDasharray="3 2" markerEnd="url(#ruthRebArr)" />
            <text x="148" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7.5px] font-bold">
              1 in 12,000
            </text>
            <text x="148" y="86" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[7px]">
              180° Rebound
            </text>
          </g>
        )}

        {/* Right Zoomed Atomic Interpretation Box */}
        <g transform="translate(366, 36)">
          <rect
            x="0"
            y="0"
            width="254"
            height="164"
            rx="6"
            className="fill-[#FFFFFF] dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
            strokeWidth="1.1"
          />
          <text x="127" y="20" textAnchor="middle" className="fill-[#1A1918] dark:fill-[#F5F3EF] font-mono text-[8.5px] font-bold">
            {showBreakthrough ? 'ATOMIC SCALE VERDICT (1911)' : 'MAGNIFIED GOLD ATOM LAYER'}
          </text>

          {/* Two gold atoms stacked */}
          {[66, 124].map((cy, idx) => (
            <g key={idx}>
              <circle cx="127" cy={cy} r="25" fill="#1D4ED8" fillOpacity="0.06" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="1" strokeDasharray="3 2" />
              {/* Tiny dense terracotta nucleus */}
              <circle cx="127" cy={cy} r="5.5" fill="#C2410C" />
              <text x="127" y={cy + 2.5} textAnchor="middle" fill="#FFFFFF" className="font-mono text-[7px] font-bold">
                +
              </text>
            </g>
          ))}

          {/* Magnified α-trajectories */}
          <line x1="22" y1="48" x2="232" y2="48" stroke="#C2410C" strokeWidth="1.5" markerEnd="url(#ruthAlphaArr)" />
          <path d="M 22 66 L 116 66 Q 112 58 68 58" fill="none" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#ruthRebArr)" />
          <path d="M 22 108 L 116 108 Q 134 108 158 92 L 232 76" fill="none" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#ruthAlphaArr)" />
          <line x1="22" y1="142" x2="232" y2="142" stroke="#C2410C" strokeWidth="1.5" markerEnd="url(#ruthAlphaArr)" />

          <text x="127" y="156" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.5px] font-semibold">
            {showBreakthrough ? 'Empty space (> 99.9%) + Tiny +ve Nucleus' : 'Gold nuclei repel close α-particles'}
          </text>
        </g>
      </svg>
    );
  }

  if (activityId === 'exp-9-1') {
    const isFilterStage = stepIndex === 1;
    const isTyndallStage = stepIndex === 2;
    return (
      <svg
        viewBox="0 0 640 220"
        className="w-full h-auto"
        role="img"
        aria-label="Prescribed Experiment 1 apparatus comparing True Solution Beaker A, Colloid Beaker B, and Suspension Beaker C across preparation, filtration, and Tyndall beam tests"
      >
        <defs>
          <linearGradient id="exp91Tyndall" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#FDE047" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        <text x="320" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
          {stepIndex === 0
            ? 'STAGE 1: PREPARE BEAKERS A (SALT), B (STARCH / MILK) & C (CHALK POWDER)'
            : isFilterStage
              ? 'STAGE 2: STABILITY & ORDINARY FILTER PAPER TEST (ONLY C LEAVES RESIDUE)'
              : 'STAGE 3: TYNDALL BEAM CONFIRMATION — VIVID CONE IN COLLOID BEAKER B'}
        </text>

        {/* Left Torch Source in Stage 3 */}
        {isTyndallStage && (
          <g transform="translate(14, 108)">
            <rect x="0" y="0" width="46" height="24" rx="3" className="fill-[#1A1918] dark:fill-stone-600" />
            <rect x="46" y="5" width="7" height="14" rx="1" fill="#EA580C" />
            <text x="23" y="15" textAnchor="middle" fill="#F5F3EF" className="font-mono text-[7.5px] font-bold">
              BEAM
            </text>
          </g>
        )}

        {/* BEAKER A: True Solution */}
        <g transform="translate(88, 38)">
          <rect x="10" y="34" width="114" height="92" fill="#1D4ED8" fillOpacity="0.08" />
          <line x1="10" y1="34" x2="124" y2="34" stroke="#1D4ED8" strokeWidth="1.2" opacity="0.5" />
          <path
            d="M 6 16 L 10 16 L 10 124 Q 10 128 14 128 L 120 128 Q 124 128 124 124 L 124 16 L 128 16"
            fill="none"
            className="stroke-stone-600 dark:stroke-stone-400"
            strokeWidth="1.8"
          />
          {stepIndex === 0 && (
            <line x1="66" y1="4" x2="78" y2="112" className="stroke-stone-400 dark:stroke-stone-500" strokeWidth="2.2" />
          )}
          {isFilterStage && (
            <g transform="translate(45, 2)">
              <polygon points="0,0 44,0 22,28" fill="#FAF8F6" className="dark:fill-[#242830] stroke-stone-500" strokeWidth="1.2" />
              <text x="22" y="13" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7px] font-bold">
                CLEAN
              </text>
            </g>
          )}
          {isTyndallStage && (
            <>
              <line x1="10" y1="82" x2="124" y2="82" stroke="#EA580C" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.28" />
              <text x="67" y="72" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px] font-semibold">
                NO PATH
              </text>
            </>
          )}
          <text x="67" y="148" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
            Beaker A · True Solution
          </text>
          <text x="67" y="162" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
            {isFilterStage ? 'Zero residue · Clear filtrate' : 'NaCl + H₂O (< 1 nm)'}
          </text>
        </g>

        {/* BEAKER B: Colloid */}
        <g transform="translate(262, 38)">
          <rect x="10" y="34" width="114" height="92" fill="#E7E4DF" fillOpacity="0.6" className="dark:fill-stone-400/20" />
          <line x1="10" y1="34" x2="124" y2="34" stroke="#94A3B8" strokeWidth="1.2" />
          {[
            [26, 50],
            [54, 58],
            [92, 52],
            [108, 66],
            [32, 98],
            [68, 108],
            [102, 100],
          ].map(([cx, cy], i) => (
            <circle key={`eb-${i}`} cx={cx} cy={cy} r="2.2" fill="#78716C" opacity="0.45" />
          ))}
          {isFilterStage && (
            <g transform="translate(45, 2)">
              <polygon points="0,0 44,0 22,28" fill="#FAF8F6" className="dark:fill-[#242830] stroke-stone-500" strokeWidth="1.2" />
              <text x="22" y="13" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7px] font-bold">
                PASSES
              </text>
            </g>
          )}
          {isTyndallStage && (
            <>
              <polygon points="10,74 124,68 124,96 10,90" fill="url(#exp91Tyndall)" />
              <line x1="10" y1="82" x2="124" y2="82" stroke="#FEF9C3" strokeWidth="2.8" />
              <text x="67" y="62" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-300 font-mono text-[8px] font-bold">
                TYNDALL CONE!
              </text>
            </>
          )}
          <path
            d="M 6 16 L 10 16 L 10 124 Q 10 128 14 128 L 120 128 Q 124 128 124 124 L 124 16 L 128 16"
            fill="none"
            className="stroke-stone-600 dark:stroke-stone-400"
            strokeWidth="1.8"
          />
          <text x="67" y="148" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
            Beaker B · Colloid
          </text>
          <text x="67" y="162" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
            {isFilterStage ? 'Passes filter · Does not settle' : 'Milk / Starch (1–1000 nm)'}
          </text>
        </g>

        {/* BEAKER C: Suspension */}
        <g transform="translate(436, 38)">
          <rect x="10" y="34" width="114" height="92" fill="#94A3B8" fillOpacity="0.18" />
          <line x1="10" y1="34" x2="124" y2="34" stroke="#64748B" strokeWidth="1.2" />
          {/* Coarse particles — settled in Stage 2 & 3 */}
          {stepIndex === 0 ? (
            [
              [28, 54],
              [56, 68],
              [92, 58],
              [40, 92],
              [78, 86],
              [104, 102],
              [62, 114],
            ].map(([cx, cy], i) => (
              <circle key={`ec0-${i}`} cx={cx} cy={cy} r="3.6" fill="#64748B" opacity="0.75" />
            ))
          ) : (
            <path d="M 11 116 Q 42 108 67 113 Q 96 109 123 116 L 123 127 L 11 127 Z" fill="#475569" opacity="0.9" />
          )}
          {isFilterStage && (
            <g transform="translate(45, 2)">
              <polygon points="0,0 44,0 22,28" fill="#FAF8F6" className="dark:fill-[#242830] stroke-stone-500" strokeWidth="1.2" />
              <polygon points="10,12 34,12 22,26" fill="#64748B" opacity="0.85" />
              <text x="22" y="9" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[7px] font-bold">
                RESIDUE!
              </text>
            </g>
          )}
          {isTyndallStage && (
            <text x="67" y="72" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.5px] font-semibold">
              SETTLED / OPAQUE
            </text>
          )}
          <path
            d="M 6 16 L 10 16 L 10 124 Q 10 128 14 128 L 120 128 Q 124 128 124 124 L 124 16 L 128 16"
            fill="none"
            className="stroke-stone-600 dark:stroke-stone-400"
            strokeWidth="1.8"
          />
          <text x="67" y="148" textAnchor="middle" className="fill-stone-700 dark:fill-stone-200 font-mono text-[9.5px] font-bold">
            Beaker C · Suspension
          </text>
          <text x="67" y="162" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
            {isFilterStage ? 'Settles · Trapped on filter' : 'Chalk + H₂O (> 1000 nm)'}
          </text>
        </g>

        {/* Continuous Connecting Beam in Stage 3 */}
        {isTyndallStage && (
          <>
            <line x1="67" y1="120" x2="98" y2="120" stroke="#EA580C" strokeWidth="2.5" />
            <line x1="212" y1="120" x2="272" y2="120" stroke="#EA580C" strokeWidth="2.5" />
            <line x1="386" y1="120" x2="446" y2="120" stroke="#EA580C" strokeWidth="2" opacity="0.7" />
          </>
        )}
      </svg>
    );
  }

  if (activityId === 'act-4-7') {
    const isWarming = stepIndex === 1;
    const isPoured = stepIndex === 2;
    return (
      <svg
        viewBox="0 0 640 220"
        className="w-full h-auto"
        role="img"
        aria-label="NCERT Activity 4.7 esterification apparatus showing ethanol and glacial ethanoic acid with conc. H2SO4 warmed in a water bath and poured into water to release a sweet fruity aroma"
      >
        <text x="320" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
          {stepIndex === 0
            ? 'STAGE 1: ETHANOL + GLACIAL ACETIC ACID + DROPS OF CONC. H₂SO₄'
            : stepIndex === 1
              ? 'STAGE 2: GENTLE WARMING IN WATER BATH (SAFE FOR FLAMMABLE ETHANOL)'
              : 'STAGE 3: POURED INTO WATER — SWEET FRUITY ESTER AROMA DETECTED'}
        </text>

        {/* Left Apparatus: Water Bath Beaker + Clamped Test Tube */}
        <g transform="translate(52, 26)">
          {/* Tripod & Wire Gauze */}
          <line x1="36" y1="154" x2="184" y2="154" className="stroke-stone-600 dark:stroke-stone-400" strokeWidth="3" />
          <line x1="52" y1="154" x2="42" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.5" />
          <line x1="168" y1="154" x2="178" y2="184" className="stroke-stone-500 dark:stroke-stone-400" strokeWidth="2.5" />
          {/* Burner Flame in Stage 2 */}
          {isWarming && (
            <g>
              <rect x="98" y="172" width="24" height="12" rx="2" className="fill-stone-600 dark:fill-stone-500" />
              <path d="M 110 155 Q 119 164 110 172 Q 101 164 110 155 Z" fill="#EA580C" />
              <path d="M 110 160 Q 114 166 110 170 Q 106 166 110 160 Z" fill="#FDE047" />
            </g>
          )}
          {/* Water Bath Beaker */}
          <path
            d="M 56 64 L 56 150 L 164 150 L 164 64"
            fill="none"
            className="stroke-stone-700 dark:stroke-stone-300"
            strokeWidth="2.2"
          />
          <rect
            x="58"
            y="84"
            width="104"
            height="64"
            fill={isWarming ? 'rgba(234, 88, 12, 0.14)' : 'rgba(29, 78, 216, 0.12)'}
          />
          <text x="110" y="142" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[7.8px] font-semibold">
            {isWarming ? 'Warm Water Bath (5 min)' : 'Water Bath Beaker'}
          </text>

          {/* Inner Test Tube with Reaction Mixture */}
          <path
            d="M 94 26 L 94 116 Q 94 130 110 130 Q 126 130 126 116 L 126 26"
            fill="none"
            className="stroke-stone-800 dark:stroke-stone-200"
            strokeWidth="2"
          />
          <path
            d="M 96 86 L 124 86 L 124 116 Q 124 128 110 128 Q 96 128 96 116 Z"
            fill={isWarming ? 'rgba(124, 58, 237, 0.25)' : 'rgba(4, 120, 87, 0.18)'}
          />
          {/* Dropper adding conc. H2SO4 in Stage 1 */}
          {stepIndex === 0 && (
            <g>
              <line x1="110" y1="8" x2="110" y2="38" stroke="#C2410C" strokeWidth="2.2" />
              <circle cx="110" cy="48" r="2.6" fill="#C2410C" />
              <circle cx="110" cy="60" r="2.6" fill="#C2410C" />
              <text x="164" y="24" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8px] font-bold">
                + Drops of conc. H₂SO₄
              </text>
            </g>
          )}
          {/* Warm convection ripples in Stage 2 */}
          {isWarming && (
            <g stroke="#7C3AED" strokeWidth="1.4" fill="none" strokeDasharray="3 3">
              <path d="M 102 68 Q 110 60 118 68" />
              <path d="M 102 52 Q 110 44 118 52" />
            </g>
          )}
        </g>

        {/* Right Panel: Beaker of Water & Fruity Ester Aroma (Stage 3) or Reagent Checklist */}
        {!isPoured ? (
          <g transform="translate(300, 44)">
            <rect
              x="0"
              y="0"
              width="304"
              height="146"
              rx="6"
              className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]"
              strokeWidth="1.2"
            />
            <text x="152" y="24" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              {stepIndex === 0 ? 'REACTION MIXTURE COMPONENTS' : 'WATER BATH SAFETY & CHEMISTRY'}
            </text>
            <text x="18" y="52" className="fill-stone-700 dark:text-stone-300 font-mono text-[8.8px]">
              • 1 mL Absolute Ethanol (CH₃CH₂OH)
            </text>
            <text x="18" y="74" className="fill-stone-700 dark:text-stone-300 font-mono text-[8.8px]">
              • 1 mL Glacial Ethanoic Acid (CH₃COOH)
            </text>
            <text x="18" y="96" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.8px] font-semibold">
              • Few drops conc. H₂SO₄ (Catalyst + Dehydrating)
            </text>
            <text x="18" y="124" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[8.3px] font-semibold">
              {stepIndex === 0
                ? '→ Advance to Step 2 to warm in water bath'
                : '→ Advance to Step 3 to pour into water & test odour'}
            </text>
          </g>
        ) : (
          <g transform="translate(306, 34)">
            {/* Pouring arrow */}
            <path d="M -42 64 Q -16 40 16 64" fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4 3" />
            {/* Beaker of Water */}
            <path
              d="M 28 74 L 28 152 L 136 152 L 136 74"
              fill="none"
              className="stroke-stone-700 dark:stroke-stone-300"
              strokeWidth="2.2"
            />
            <rect x="30" y="98" width="104" height="52" fill="rgba(14, 165, 233, 0.14)" />
            {/* Thin Ester Film floating on top */}
            <rect x="30" y="90" width="104" height="8" fill="rgba(124, 58, 237, 0.45)" />
            {/* Wavy Aroma Lines */}
            <g stroke="#7C3AED" strokeWidth="1.6" fill="none">
              <path d="M 54 82 Q 48 66 56 50" />
              <path d="M 82 82 Q 76 64 84 46" />
              <path d="M 110 82 Q 104 66 112 50" />
            </g>
            <text x="82" y="168" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-semibold">
              20–50 mL Water + Ester
            </text>

            {/* Sweet Fruity Smell Callout */}
            <rect x="156" y="48" width="152" height="94" rx="6" fill="rgba(124, 58, 237, 0.10)" stroke="#7C3AED" strokeWidth="1.4" />
            <text x="232" y="72" textAnchor="middle" className="fill-[#7C3AED] dark:fill-violet-400 font-mono text-[9.5px] font-bold">
              SWEET FRUITY SMELL!
            </text>
            <text x="232" y="92" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[8.8px] font-semibold">
              Ethyl Ethanoate
            </text>
            <text x="232" y="108" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              CH₃COOC₂H₅ + H₂O
            </text>
            <text x="232" y="128" textAnchor="middle" className="fill-[#047857] dark:fill-emerald-400 font-mono text-[7.8px] font-semibold">
              Used in perfumes &amp; flavours
            </text>
          </g>
        )}
      </svg>
    );
  }
  if (activityId === 'act-3-14') {
    const isFinal = stepIndex === 2;
    const isExposing = stepIndex === 1;
    return (
      <svg
        viewBox="0 0 640 225"
        className="w-full h-auto"
        role="img"
        aria-label="NCERT Activity 3.14 three-test-tube rusting experiment showing rust only in Tube A with air and water, and no rust in Tube B with boiled water plus oil or Tube C with anhydrous calcium chloride"
      >
        {/* Top stage banner */}
        <text x="320" y="18" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
          {stepIndex === 0
            ? 'STAGE 1: ISOLATING AIR & MOISTURE ACROSS 3 CORKED TEST TUBES'
            : stepIndex === 1
              ? 'STAGE 2: SEALED & LEFT UNDISTURBED FOR SEVERAL DAYS'
              : 'STAGE 3: FINAL OBSERVATION — RUSTING OCCURS ONLY IN TUBE A'}
        </text>

        {/* === TUBE A: Air + Water === */}
        <g transform="translate(65, 32)">
          <text x="55" y="12" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[10px] font-bold">
            TUBE A
          </text>
          {/* Cork */}
          <rect x="33" y="20" width="44" height="12" rx="2" fill="#A16207" fillOpacity="0.72" />
          {/* Glass Tube */}
          <path
            d="M 35 30 L 35 128 Q 35 148 55 148 Q 75 148 75 128 L 75 30"
            fill="none"
            className="stroke-stone-700 dark:stroke-stone-300"
            strokeWidth="2"
          />
          {/* Water */}
          <path
            d="M 37 86 L 73 86 L 73 128 Q 73 146 55 146 Q 37 146 37 128 Z"
            fill="rgba(29, 78, 216, 0.16)"
          />
          {/* Air label */}
          <text x="55" y="64" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
            Air (O₂)
          </text>
          {/* Iron Nail */}
          <line
            x1="48"
            y1="72"
            x2="62"
            y2="136"
            stroke={isFinal ? '#B45309' : isExposing ? '#92400E' : '#64748B'}
            strokeWidth={isFinal ? '5' : '3.8'}
            strokeLinecap="round"
          />
          {/* Rust Flakes in Stage 2 & 3 */}
          {isExposing && (
            <g fill="#C2410C" fillOpacity="0.7">
              <circle cx="51" cy="92" r="2.2" />
              <circle cx="57" cy="112" r="2.2" />
            </g>
          )}
          {isFinal && (
            <g fill="#C2410C">
              <circle cx="49" cy="84" r="3" />
              <circle cx="56" cy="96" r="3.4" />
              <circle cx="52" cy="108" r="3.2" />
              <circle cx="59" cy="120" r="3.5" />
              <circle cx="56" cy="130" r="3" />
            </g>
          )}
          {/* Status badge */}
          <rect
            x="6"
            y="156"
            width="98"
            height="28"
            rx="4"
            fill={isFinal ? 'rgba(194, 65, 12, 0.14)' : 'rgba(29, 78, 216, 0.08)'}
            stroke={isFinal ? '#C2410C' : '#94A3B8'}
            strokeWidth="1.2"
          />
          <text
            x="55"
            y="168"
            textAnchor="middle"
            className={
              isFinal
                ? 'fill-[#C2410C] dark:fill-amber-400 font-mono text-[8.5px] font-bold'
                : 'fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-semibold'
            }
          >
            {isFinal ? 'RUSTS HEAVILY!' : 'Air + Tap Water'}
          </text>
          <text x="55" y="179" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            {isFinal ? 'Both O₂ & H₂O present' : 'Control with both'}
          </text>
        </g>

        {/* === TUBE B: Boiled Water + Oil Layer === */}
        <g transform="translate(265, 32)">
          <text x="55" y="12" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[10px] font-bold">
            TUBE B
          </text>
          <rect x="33" y="20" width="44" height="12" rx="2" fill="#A16207" fillOpacity="0.72" />
          <path
            d="M 35 30 L 35 128 Q 35 148 55 148 Q 75 148 75 128 L 75 30"
            fill="none"
            className="stroke-stone-700 dark:stroke-stone-300"
            strokeWidth="2"
          />
          {/* Boiled Water */}
          <path
            d="M 37 84 L 73 84 L 73 128 Q 73 146 55 146 Q 37 146 37 128 Z"
            fill="rgba(14, 165, 233, 0.14)"
          />
          {/* Oil Layer */}
          <rect x="37" y="72" width="36" height="12" fill="#F59E0B" fillOpacity="0.58" />
          <text x="55" y="65" textAnchor="middle" className="fill-[#B45309] dark:fill-amber-400 font-mono text-[7.8px] font-bold">
            Oil Layer (Blocks O₂)
          </text>
          {/* Shiny Iron Nail submerged */}
          <line x1="48" y1="90" x2="62" y2="138" stroke="#64748B" strokeWidth="3.8" strokeLinecap="round" />
          {/* Status badge */}
          <rect
            x="2"
            y="156"
            width="106"
            height="28"
            rx="4"
            fill={isFinal ? 'rgba(4, 120, 87, 0.12)' : 'rgba(148, 163, 184, 0.10)'}
            stroke={isFinal ? '#047857' : '#94A3B8'}
            strokeWidth="1.2"
          />
          <text
            x="55"
            y="168"
            textAnchor="middle"
            className={
              isFinal
                ? 'fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold'
                : 'fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-semibold'
            }
          >
            {isFinal ? 'NO RUST (SHINY)' : 'Boiled Water + Oil'}
          </text>
          <text x="55" y="179" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Water only (No O₂)
          </text>
        </g>

        {/* === TUBE C: Dry Air + Anhydrous CaCl2 === */}
        <g transform="translate(465, 32)">
          <text x="55" y="12" textAnchor="middle" className="fill-stone-800 dark:fill-stone-200 font-mono text-[10px] font-bold">
            TUBE C
          </text>
          <rect x="33" y="20" width="44" height="12" rx="2" fill="#A16207" fillOpacity="0.72" />
          <path
            d="M 35 30 L 35 128 Q 35 148 55 148 Q 75 148 75 128 L 75 30"
            fill="none"
            className="stroke-stone-700 dark:stroke-stone-300"
            strokeWidth="2"
          />
          {/* Dry Air Label */}
          <text x="55" y="64" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
            Dry Air
          </text>
          {/* Anhydrous CaCl2 Pellets */}
          {[43, 52, 62, 47, 58, 66].map((cx, i) => (
            <circle
              key={i}
              cx={cx}
              cy={i < 3 ? 137 : 130}
              r="3.6"
              fill="#CBD5E1"
              stroke="#64748B"
              strokeWidth="0.9"
            />
          ))}
          {/* Shiny Iron Nail */}
          <line x1="48" y1="74" x2="62" y2="124" stroke="#64748B" strokeWidth="3.8" strokeLinecap="round" />
          {/* Status badge */}
          <rect
            x="0"
            y="156"
            width="110"
            height="28"
            rx="4"
            fill={isFinal ? 'rgba(4, 120, 87, 0.12)' : 'rgba(148, 163, 184, 0.10)'}
            stroke={isFinal ? '#047857' : '#94A3B8'}
            strokeWidth="1.2"
          />
          <text
            x="55"
            y="168"
            textAnchor="middle"
            className={
              isFinal
                ? 'fill-[#047857] dark:fill-emerald-400 font-mono text-[8.5px] font-bold'
                : 'fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px] font-semibold'
            }
          >
            {isFinal ? 'NO RUST (SHINY)' : 'Anhydrous CaCl₂'}
          </text>
          <text x="55" y="179" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[7.5px]">
            Dry air only (No H₂O)
          </text>
        </g>
      </svg>
    );
  }
  if (activityId === 'act-2-3') {
    return (
      <svg
        viewBox="0 0 640 215"
        className="w-full h-auto"
        role="img"
        aria-label="NCERT Activity 2.3 apparatus showing zinc granules in dilute sulphuric acid delivering hydrogen gas bubbles into soap solution tested with a burning candle"
      >
        {/* Stand & Clamp */}
        <rect x="34" y="182" width="90" height="8" rx="2" className="fill-stone-600 dark:fill-stone-500" />
        <rect x="52" y="28" width="6" height="154" className="fill-stone-500 dark:fill-stone-400" />
        <rect x="58" y="64" width="62" height="6" rx="2" className="fill-stone-500 dark:fill-stone-400" />

        {/* Boiling Tube */}
        <path
          d="M 118 42 L 118 156 Q 118 174 136 174 Q 154 174 154 156 L 154 42"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="2"
        />
        {/* Dilute H2SO4 */}
        <path
          d="M 120 112 L 152 112 L 152 156 Q 152 172 136 172 Q 120 172 120 156 Z"
          fill="rgba(29, 78, 216, 0.14)"
        />
        {/* Zinc Granules */}
        <circle cx="130" cy="162" r="4.5" className="fill-stone-500 dark:fill-stone-400" />
        <circle cx="141" cy="164" r="5" className="fill-stone-600 dark:fill-stone-300" />
        <circle cx="136" cy="154" r="4" className="fill-stone-500 dark:fill-stone-400" />

        {/* Rising H2 Bubbles inside tube (Step 2 & 3) */}
        {stepIndex >= 1 && (
          <g fill="none" stroke="#1D4ED8" strokeWidth="1.3">
            <circle cx="131" cy="140" r="2.5" />
            <circle cx="140" cy="128" r="3" />
            <circle cx="135" cy="118" r="2.5" />
            <circle cx="136" cy="94" r="2.5" strokeDasharray="2 2" />
          </g>
        )}

        {/* Cork & Delivery Tube */}
        <rect x="116" y="34" width="40" height="14" rx="2" fill="#A16207" fillOpacity="0.7" />
        <path
          d="M 136 34 L 136 22 L 320 22 L 320 152 L 348 152"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M 136 34 L 136 22 L 320 22 L 320 152 L 348 152"
          fill="none"
          stroke={stepIndex >= 1 ? '#60A5FA' : '#E7E4DF'}
          strokeWidth="1.5"
          strokeDasharray={stepIndex >= 1 ? '5 4' : undefined}
        />

        {/* Soap Solution Trough */}
        <path
          d="M 288 124 L 288 182 L 474 182 L 474 124"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="2"
        />
        <rect x="290" y="138" width="182" height="42" fill="rgba(14, 165, 233, 0.16)" />

        {/* Floating Soap Bubbles (Step 2 & 3) */}
        {stepIndex >= 1 && (
          <g>
            <circle cx="364" cy="144" r="6" fill="rgba(14,165,233,0.18)" stroke="#0284C7" strokeWidth="1.4" />
            <circle cx="384" cy="118" r="9" fill="rgba(14,165,233,0.18)" stroke="#0284C7" strokeWidth="1.4" />
            <circle cx="404" cy="86" r="11" fill="rgba(14,165,233,0.18)" stroke="#0284C7" strokeWidth="1.5" />
            <text x="404" y="89" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[8px] font-bold">
              H₂
            </text>
          </g>
        )}

        {/* Burning Candle & Pop Burst (Step 3) */}
        {stepIndex === 2 && (
          <g>
            {/* Candle body */}
            <rect x="466" y="76" width="14" height="58" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
            <line x1="473" y1="76" x2="473" y2="69" stroke="#1A1918" strokeWidth="1.3" />
            {/* Flame */}
            <path d="M 473 50 Q 482 62 473 70 Q 464 62 473 50 Z" fill="#EA580C" />
            <path d="M 473 56 Q 478 63 473 68 Q 468 63 473 56 Z" fill="#FDE047" />
            {/* Pop starburst */}
            <g stroke="#C2410C" strokeWidth="1.6">
              <line x1="428" y1="68" x2="444" y2="64" />
              <line x1="432" y1="54" x2="446" y2="58" />
              <line x1="432" y1="80" x2="446" y2="74" />
            </g>
            <rect x="504" y="42" width="118" height="44" rx="4" fill="rgba(194, 65, 12, 0.12)" stroke="#C2410C" strokeWidth="1.2" />
            <text x="563" y="60" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[10px] font-bold">
              “POP” SOUND!
            </text>
            <text x="563" y="75" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8.5px]">
              H₂ gas confirmed
            </text>
          </g>
        )}

        {/* Clean Unicode Labels */}
        <text x="136" y="198" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
          Zn + dil. H₂SO₄
        </text>
        <text x="235" y="16" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-semibold">
          Delivery tube (H₂ gas)
        </text>
        <text x="381" y="198" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
          Soap Solution Trough
        </text>
      </svg>
    );
  }

  if (activityId === 'act-2-9') {
    return (
      <svg
        viewBox="0 0 640 215"
        className="w-full h-auto"
        role="img"
        aria-label="NCERT Activity 2.9 apparatus showing generation of dry HCl gas through a calcium chloride guard tube tested against dry versus moist blue litmus paper"
      >
        {/* Test Tube */}
        <path
          d="M 68 50 L 68 158 Q 68 176 86 176 Q 104 176 104 158 L 104 50"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="2"
        />
        {/* Solid NaCl + Conc H2SO4 */}
        <path
          d="M 70 130 L 102 130 L 102 158 Q 102 174 86 174 Q 70 174 70 158 Z"
          fill="rgba(217, 119, 6, 0.16)"
        />
        <circle cx="80" cy="162" r="3" className="fill-stone-300 dark:fill-stone-500" />
        <circle cx="90" cy="164" r="3.5" className="fill-stone-300 dark:fill-stone-500" />
        <circle cx="85" cy="156" r="3" className="fill-stone-300 dark:fill-stone-500" />

        {/* Cork & Tube */}
        <rect x="66" y="42" width="40" height="12" rx="2" fill="#A16207" fillOpacity="0.7" />
        <path
          d="M 86 42 L 86 28 L 220 28 L 220 82 L 244 82"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Guard Tube with Anhydrous CaCl2 */}
        <rect
          x="244"
          y="64"
          width="116"
          height="36"
          rx="8"
          fill="rgba(29, 78, 216, 0.08)"
          stroke="#1D4ED8"
          strokeWidth="1.6"
        />
        {[262, 276, 290, 304, 318, 332, 344].map((cx, i) => (
          <circle key={i} cx={cx} cy={i % 2 === 0 ? 78 : 86} r="3.2" fill="#94A3B8" />
        ))}
        <text x="302" y="55" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9px] font-semibold">
          Guard Tube (Anhydrous CaCl₂)
        </text>
        <text x="302" y="114" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
          Absorbs moisture → Dry HCl(g)
        </text>

        {/* Outlet nozzle */}
        <line x1="360" y1="82" x2="412" y2="82" className="stroke-stone-700 dark:stroke-stone-300" strokeWidth="3" />
        <line x1="414" y1="82" x2="452" y2="82" stroke="#047857" strokeWidth="1.6" strokeDasharray="4 3" />

        {/* Litmus Comparison Stage */}
        {stepIndex === 0 && (
          <g>
            <rect x="462" y="48" width="152" height="72" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
            <text x="538" y="76" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9.5px] font-semibold">
              Ready for Litmus Test
            </text>
            <text x="538" y="96" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8.5px]">
              Advance to Step 2 →
            </text>
          </g>
        )}

        {stepIndex === 1 && (
          <g>
            <rect x="466" y="44" width="144" height="82" rx="4" fill="rgba(29, 78, 216, 0.08)" stroke="#1D4ED8" strokeWidth="1.4" />
            {/* Dry Blue Litmus Strip */}
            <rect x="486" y="64" width="22" height="44" rx="2" fill="#2563EB" />
            <text x="556" y="76" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
              DRY BLUE LITMUS
            </text>
            <text x="556" y="92" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[8.5px]">
              No colour change!
            </text>
            <text x="556" y="106" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
              (No H₃O⁺ ions formed)
            </text>
          </g>
        )}

        {stepIndex === 2 && (
          <g>
            <rect x="466" y="44" width="144" height="82" rx="4" fill="rgba(194, 65, 12, 0.10)" stroke="#C2410C" strokeWidth="1.5" />
            {/* Wet Blue Litmus Turning Red */}
            <rect x="486" y="62" width="22" height="20" rx="2" fill="#2563EB" />
            <rect x="486" y="82" width="22" height="26" rx="2" fill="#DC2626" />
            <text x="558" y="76" textAnchor="middle" className="fill-[#C2410C] dark:fill-amber-400 font-mono text-[9.5px] font-bold">
              WET BLUE LITMUS
            </text>
            <text x="558" y="92" textAnchor="middle" className="fill-[#DC2626] dark:fill-red-400 font-mono text-[8.5px] font-semibold">
              Turns RED instantly!
            </text>
            <text x="558" y="106" textAnchor="middle" className="fill-stone-600 dark:fill-stone-300 font-mono text-[8px]">
              HCl + H₂O → H₃O⁺ + Cl⁻
            </text>
          </g>
        )}

        <text x="86" y="198" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9px] font-semibold">
          NaCl(s) + conc. H₂SO₄
        </text>
      </svg>
    );
  }

  // Activity 1.5 SVG (Heating FeSO4·7H2O)
  return (
    <svg
      viewBox="0 0 640 205"
      className="w-full h-auto"
      role="img"
      aria-label="NCERT Activity 1.5 heating pale green ferrous sulphate crystals in a dry boiling tube to form reddish brown ferric oxide and sulphur dioxide fumes"
    >
      {/* Burner */}
      <rect x="242" y="168" width="52" height="10" rx="2" className="fill-stone-600 dark:fill-stone-500" />
      <rect x="262" y="132" width="12" height="36" className="fill-stone-500 dark:fill-stone-400" />
      {stepIndex >= 1 && (
        <path d="M 268 100 Q 280 116 268 132 Q 256 116 268 100 Z" fill="#EA580C" fillOpacity="0.85" />
      )}

      {/* Tilted Boiling Tube */}
      <g transform="rotate(-24 270 105)">
        <rect
          x="220"
          y="74"
          width="156"
          height="28"
          rx="14"
          fill="none"
          className="stroke-stone-700 dark:stroke-stone-300"
          strokeWidth="2"
        />
        <rect
          x="224"
          y="80"
          width="42"
          height="16"
          rx="6"
          fill={stepIndex === 0 ? '#86EFAC' : stepIndex === 1 ? '#E5E7EB' : '#9A3412'}
        />
      </g>

      {/* Fumes */}
      {stepIndex === 2 && (
        <g stroke="#C2410C" strokeWidth="1.5" fill="none" strokeDasharray="3 3">
          <path d="M 380 46 Q 405 32 428 42" />
          <path d="M 386 60 Q 412 50 434 58" />
        </g>
      )}

      {/* Status Box */}
      <rect x="448" y="42" width="170" height="84" rx="4" className="fill-white dark:fill-[#1B1D22] stroke-[#E7E4DF] dark:stroke-[#2E323B]" />
      <text x="533" y="64" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#60A5FA] font-mono text-[9.5px] font-bold">
        {stepIndex === 0
          ? 'PALE GREEN CRYSTALS'
          : stepIndex === 1
            ? 'ANHYDROUS WHITE'
            : 'REDDISH-BROWN RESIDUE'}
      </text>
      <text x="533" y="84" textAnchor="middle" className="fill-stone-700 dark:fill-stone-300 font-mono text-[9px]">
        {stepIndex === 0
          ? 'FeSO₄·7H₂O(s)'
          : stepIndex === 1
            ? 'FeSO₄(s) + 7H₂O(g)'
            : 'Fe₂O₃(s) + SO₂(g) + SO₃(g)'}
      </text>
      <text x="533" y="106" textAnchor="middle" className="fill-stone-500 dark:fill-stone-400 font-mono text-[8px]">
        {stepIndex === 2 ? 'Smell of burning sulphur' : 'Dry boiling tube heating'}
      </text>
    </svg>
  );
};

export const ActivityStepperWidget: React.FC<ActivityStepperWidgetProps> = ({ chapterId }) => {
  const activities =
    chapterId === 'c9-ch8'
      ? C9_CH8_ACTIVITIES
      : chapterId === 'c9-ch5'
        ? C9_CH5_ACTIVITIES
        : chapterId === 'c10-ch4'
          ? CH4_ACTIVITIES
          : chapterId === 'c10-ch3'
            ? CH3_ACTIVITIES
            : chapterId === 'c10-ch2'
              ? CH2_ACTIVITIES
              : CH1_ACTIVITIES;
  const [selectedActIdx, setSelectedActIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const activeActivity = activities[selectedActIdx] || activities[0];
  const currentStep = activeActivity.steps[stepIdx] || activeActivity.steps[0];

  const handleSelectActivity = (idx: number) => {
    setSelectedActIdx(idx);
    setStepIdx(0);
  };

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2A2D34] p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>NCERT BLUE-BOX ACTIVITY STEPPER · 3-STAGE LAB WALKTHROUGH</span>
          </div>
          <h4 className="mt-1 text-lg sm:text-xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
            {activeActivity.title}
          </h4>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {activeActivity.subtitle}
          </p>
        </div>

        {activities.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {activities.map((act, idx) => (
              <button
                key={act.id}
                type="button"
                onClick={() => handleSelectActivity(idx)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                  idx === selectedActIdx
                    ? 'bg-[#1D4ED8] text-white dark:bg-[#60A5FA] dark:text-[#121316] font-semibold'
                    : 'bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-stone-400'
                }`}
              >
                {act.badge}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3-Step Navigation Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {activeActivity.steps.map((st, idx) => (
          <button
            key={st.stepNumber}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`px-3 py-2.5 text-left border transition-colors cursor-pointer ${
              idx === stepIdx
                ? 'bg-[#1A1918] text-white border-[#1A1918] dark:bg-[#F5F3EF] dark:text-[#121316] dark:border-[#F5F3EF]'
                : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-stone-400'
            }`}
          >
            <div className="text-[10px] font-mono uppercase tracking-wider opacity-80">
              {st.label}
            </div>
          </button>
        ))}
      </div>

      {/* Apparatus Plate */}
      <div className="bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] p-4">
        <ActivityApparatusSVG activityId={activeActivity.id} stepIndex={stepIdx} />
      </div>

      {/* Step Details */}
      <div className="space-y-3">
        <h5 className="text-base font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
          {currentStep.headline}
        </h5>
        <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          <ExamKeywordText text={currentStep.description} active={false} />
        </p>

        {currentStep.equationLatex && (
          <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] overflow-x-auto">
            <MathTex tex={currentStep.equationLatex} block />
          </div>
        )}

        <div className="p-3.5 bg-[#F5FAF7] dark:bg-[#111C18] border border-[#D4E8DD] dark:border-[#223B31] border-l-[3px] border-l-[#047857] dark:border-l-emerald-400 text-xs sm:text-sm text-stone-700 dark:text-stone-200">
          <span className="font-mono uppercase tracking-wider text-[10px] text-[#047857] dark:text-emerald-400 font-semibold block mb-1">
            CBSE BOARD TAKEAWAY
          </span>
          <ExamKeywordText text={currentStep.boardTakeaway} active={false} />
        </div>

        {/* Stepper Footer Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous Stage</span>
          </button>

          <span className="text-[11px] font-mono text-stone-500 tabular-nums">
            Stage {stepIdx + 1} of {activeActivity.steps.length}
          </span>

          <button
            type="button"
            disabled={stepIdx === activeActivity.steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(activeActivity.steps.length - 1, s + 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next Stage</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
