export type KineticsGraphKind =
  | 'q1-zero-rt'
  | 'q2-first-lnr'
  | 'q3-first-log-ratio'
  | 'q4-half-life-first'
  | 'q5-half-life-zero'
  | 'q6-rate-vs-r-zero'
  | 'q7-arrhenius-ln'
  | 'q8-arrhenius-log'
  | 'q9-energy-profile'
  | 'q10-catalyst-trap'
  | 'q11-maxwell-boltzmann'
  | 'q12-instantaneous-rate';

export type QuestionInputMode = 'mcq' | 'numeric';

export interface McqOption {
  id: string;
  label: string;
}

export interface KineticsGraphQuestion {
  id: number;
  code: string; // e.g. "Q01"
  tag: string; // e.g. "Zero Order · [R] vs. t"
  difficulty: 'Board Core' | 'NCERT PYQ' | 'Exam Trap';
  graphKind: KineticsGraphKind;
  prompt: string;
  inputMode: QuestionInputMode;
  // For MCQ mode
  options?: McqOption[];
  correctOptionId?: string;
  // For numeric mode (primary numeric value with tolerance)
  numericLabel?: string;
  numericUnit?: string;
  numericPlaceholder?: string;
  correctValue?: number;
  tolerance?: number; // absolute tolerance
  secondaryOrderPrompt?: boolean; // Optional order selector paired with numeric input
  correctOrder?: 0 | 1;
  // Rich solution details
  keyReadout: string;
  formulaSteps: string[];
  examTakeaway: string;
}

export const KINETICS_GRAPH_QUESTIONS: KineticsGraphQuestion[] = [
  {
    id: 1,
    code: 'Q01',
    tag: 'Zero Order · [R] vs. t',
    difficulty: 'Board Core',
    graphKind: 'q1-zero-rt',
    prompt:
      'The concentration [R] vs. time t graph for a reaction is a straight line with y-intercept 0.80 mol L⁻¹ and hits the time axis at t = 40 s. Identify the reaction order and calculate the rate constant k (in mol L⁻¹ s⁻¹).',
    inputMode: 'numeric',
    secondaryOrderPrompt: true,
    correctOrder: 0,
    numericLabel: 'Rate constant k',
    numericUnit: 'mol L⁻¹ s⁻¹',
    numericPlaceholder: 'e.g. 0.020',
    correctValue: 0.02,
    tolerance: 0.001,
    keyReadout: 'Order = 0  ·  k = 0.020 mol L⁻¹ s⁻¹',
    formulaSteps: [
      'A straight line on [R] vs. t with negative slope obeys [R] = −kt + [R]₀, which is uniquely a zero-order reaction (n = 0).',
      'Slope = (0 − 0.80 mol L⁻¹) / (40 s − 0 s) = −0.020 mol L⁻¹ s⁻¹.',
      'Since slope = −k, we get k = 0.020 mol L⁻¹ s⁻¹.',
    ],
    examTakeaway:
      'For a zero-order reaction, [R] reaches zero at the finite completion time t₁₀₀% = [R]₀ / k = 40 s.',
  },
  {
    id: 2,
    code: 'Q02',
    tag: 'First Order · ln[R] vs. t',
    difficulty: 'Board Core',
    graphKind: 'q2-first-lnr',
    prompt:
      'A plot of ln[R] versus t (in min) yields a straight line passing through (0, 0) and (20 min, −1.386) with slope −0.0693 min⁻¹. Determine the reaction order and half-life t₁/₂ (in min).',
    inputMode: 'numeric',
    secondaryOrderPrompt: true,
    correctOrder: 1,
    numericLabel: 'Half-life t₁/₂',
    numericUnit: 'min',
    numericPlaceholder: 'e.g. 10.0',
    correctValue: 10,
    tolerance: 0.25,
    keyReadout: 'Order = 1  ·  k = 0.0693 min⁻¹  ·  t₁/₂ = 10.0 min',
    formulaSteps: [
      'A linear ln[R] vs. t plot obeys ln[R] = −kt + ln[R]₀, confirming a first-order reaction (n = 1).',
      'Rate constant k = −slope = 0.0693 min⁻¹.',
      'Half-life t₁/₂ = 0.693 / k = 0.693 / 0.0693 = 10.0 min.',
    ],
    examTakeaway:
      'Keep units consistent! Because time is in minutes, k is in min⁻¹ and t₁/₂ is in min.',
  },
  {
    id: 3,
    code: 'Q03',
    tag: 'First Order · log₁₀([R]₀/[R]) vs. t',
    difficulty: 'NCERT PYQ',
    graphKind: 'q3-first-log-ratio',
    prompt:
      'A straight line passing through the origin is obtained when log₁₀([R]₀ / [R]) is plotted against time t (in s), with slope = 0.020 s⁻¹. Predict the reaction order and calculate the rate constant k (in s⁻¹).',
    inputMode: 'numeric',
    secondaryOrderPrompt: true,
    correctOrder: 1,
    numericLabel: 'Rate constant k',
    numericUnit: 's⁻¹',
    numericPlaceholder: 'e.g. 0.0461',
    correctValue: 0.0461,
    tolerance: 0.0012,
    keyReadout: 'Order = 1  ·  k = 0.0461 s⁻¹  ·  t₁/₂ = 15.0 s',
    formulaSteps: [
      'The integrated first-order form log₁₀([R]₀ / [R]) = (k / 2.303) · t gives a straight line through the origin with positive slope.',
      'Given slope = k / 2.303 = 0.020 s⁻¹.',
      'Therefore k = 2.303 × 0.020 = 0.0461 s⁻¹ (and t₁/₂ = 0.693 / 0.0461 = 15.0 s).',
    ],
    examTakeaway:
      'Board Trap: Never forget the 2.303 factor when converting between a log₁₀ slope and k!',
  },
  {
    id: 4,
    code: 'Q04',
    tag: 'Half-Life · First Order',
    difficulty: 'Board Core',
    graphKind: 'q4-half-life-first',
    prompt:
      'The half-life t₁/₂ plotted against initial concentration [R]₀ produces a flat horizontal line at t₁/₂ = 23.1 s. Identify the order and calculate the rate constant k (in s⁻¹).',
    inputMode: 'numeric',
    secondaryOrderPrompt: true,
    correctOrder: 1,
    numericLabel: 'Rate constant k',
    numericUnit: 's⁻¹',
    numericPlaceholder: 'e.g. 0.030',
    correctValue: 0.03,
    tolerance: 0.0015,
    keyReadout: 'Order = 1  ·  k = 0.030 s⁻¹',
    formulaSteps: [
      'Because t₁/₂ is completely independent of [R]₀, the reaction is first order (n = 1).',
      'For first-order kinetics, t₁/₂ = 0.693 / k.',
      'Rearranging gives k = 0.693 / 23.1 s = 0.030 s⁻¹.',
    ],
    examTakeaway:
      'All radioactive decays follow first-order kinetics and have constant half-lives independent of sample mass.',
  },
  {
    id: 5,
    code: 'Q05',
    tag: 'Half-Life · Zero Order',
    difficulty: 'Board Core',
    graphKind: 'q5-half-life-zero',
    prompt:
      'A plot of half-life t₁/₂ versus initial concentration [R]₀ is a straight line passing through the origin and through (0.40 mol L⁻¹, 10 s). Identify the order and calculate k (in mol L⁻¹ s⁻¹).',
    inputMode: 'numeric',
    secondaryOrderPrompt: true,
    correctOrder: 0,
    numericLabel: 'Rate constant k',
    numericUnit: 'mol L⁻¹ s⁻¹',
    numericPlaceholder: 'e.g. 0.020',
    correctValue: 0.02,
    tolerance: 0.001,
    keyReadout: 'Order = 0  ·  k = 0.020 mol L⁻¹ s⁻¹',
    formulaSteps: [
      'Since t₁/₂ is directly proportional to [R]₀, the reaction is zero order (n = 0).',
      'The zero-order half-life formula is t₁/₂ = [R]₀ / (2k), so slope = 1 / (2k).',
      'Slope = 10 s / 0.40 mol L⁻¹ = 25 s L mol⁻¹ → k = 1 / (2 × 25) = 0.020 mol L⁻¹ s⁻¹.',
    ],
    examTakeaway:
      'Board Trap: The slope of t₁/₂ vs. [R]₀ for zero order is 1/(2k), NOT 1/k!',
  },
  {
    id: 6,
    code: 'Q06',
    tag: 'Rate Law · Rate vs. [R]',
    difficulty: 'Board Core',
    graphKind: 'q6-rate-vs-r-zero',
    prompt:
      'When reaction rate is plotted against reactant concentration [R], a horizontal line is observed at Rate = 0.015 mol L⁻¹ s⁻¹. Which option gives the exact order and rate constant k?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Zero order (n = 0),  k = 0.015 mol L⁻¹ s⁻¹' },
      { id: 'b', label: 'First order (n = 1),  k = 0.015 s⁻¹' },
      { id: 'c', label: 'Zero order (n = 0),  k = 0.030 mol L⁻¹ s⁻¹' },
      { id: 'd', label: 'Second order (n = 2),  k = 0.015 L mol⁻¹ s⁻¹' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Order = 0  ·  k = 0.015 mol L⁻¹ s⁻¹',
    formulaSteps: [
      'The rate law is Rate = k[R]ⁿ. Because the rate stays constant as [R] changes, the exponent must be n = 0.',
      'Substituting n = 0 gives Rate = k[R]⁰ = k.',
      'Therefore k = 0.015 mol L⁻¹ s⁻¹ (same SI units as reaction rate).',
    ],
    examTakeaway:
      'Only for a zero-order reaction do the rate constant k and reaction rate share identical units: mol L⁻¹ s⁻¹.',
  },
  {
    id: 7,
    code: 'Q07',
    tag: 'Arrhenius · ln k vs. 1/T',
    difficulty: 'NCERT PYQ',
    graphKind: 'q7-arrhenius-ln',
    prompt:
      'An Arrhenius plot of ln k against 1/T (in K⁻¹) yields a straight line with slope = −4250 K. Calculate the activation energy Eₐ in kJ mol⁻¹ (use R = 8.314 J K⁻¹ mol⁻¹).',
    inputMode: 'numeric',
    numericLabel: 'Activation energy Eₐ',
    numericUnit: 'kJ mol⁻¹',
    numericPlaceholder: 'e.g. 35.33',
    correctValue: 35.33,
    tolerance: 0.35,
    keyReadout: 'Eₐ = 35.33 kJ mol⁻¹',
    formulaSteps: [
      'The linear Arrhenius form is ln k = ln A − (Eₐ / R) · (1 / T).',
      'Comparing with y = c + mx gives slope = −Eₐ / R = −4250 K.',
      'Eₐ = 4250 × 8.314 J mol⁻¹ = 35,334.5 J mol⁻¹ ≈ 35.33 kJ mol⁻¹.',
    ],
    examTakeaway:
      'Divide J mol⁻¹ by 1000 to report Eₐ in kJ mol⁻¹, and note the axis scale (×10⁻³ K⁻¹) carefully in graph questions.',
  },
  {
    id: 8,
    code: 'Q08',
    tag: 'Arrhenius · log₁₀ k vs. 1/T',
    difficulty: 'NCERT PYQ',
    graphKind: 'q8-arrhenius-log',
    prompt:
      'When log₁₀ k is plotted against 1/T (in K⁻¹), a straight line of slope −2000 K is obtained. Calculate the activation energy Eₐ in kJ mol⁻¹ (R = 8.314 J K⁻¹ mol⁻¹).',
    inputMode: 'numeric',
    numericLabel: 'Activation energy Eₐ',
    numericUnit: 'kJ mol⁻¹',
    numericPlaceholder: 'e.g. 38.29',
    correctValue: 38.29,
    tolerance: 0.4,
    keyReadout: 'Eₐ = 38.29 kJ mol⁻¹',
    formulaSteps: [
      'Taking base-10 log of the Arrhenius equation gives log₁₀ k = log₁₀ A − (Eₐ / 2.303R) · (1 / T).',
      'Slope = −Eₐ / (2.303R) = −2000 K.',
      'Eₐ = 2.303 × 8.314 × 2000 = 38,294 J mol⁻¹ ≈ 38.29 kJ mol⁻¹.',
    ],
    examTakeaway:
      'Compare Q07 vs. Q08: ln k uses slope = −Eₐ / R, while log₁₀ k uses slope = −Eₐ / (2.303R).',
  },
  {
    id: 9,
    code: 'Q09',
    tag: 'Energy Profile · Reverse Eₐ',
    difficulty: 'Board Core',
    graphKind: 'q9-energy-profile',
    prompt:
      'From the exothermic potential energy profile shown (Reactants = 40 kJ mol⁻¹, Activated Complex peak = 110 kJ mol⁻¹, Products = 15 kJ mol⁻¹), calculate the backward activation energy Eₐ(b) in kJ mol⁻¹.',
    inputMode: 'numeric',
    numericLabel: 'Backward Eₐ(b)',
    numericUnit: 'kJ mol⁻¹',
    numericPlaceholder: 'e.g. 95',
    correctValue: 95,
    tolerance: 1,
    keyReadout: 'Eₐ(f) = 70 kJ mol⁻¹  ·  Eₐ(b) = 95 kJ mol⁻¹  ·  ΔH = −25 kJ mol⁻¹',
    formulaSteps: [
      'Forward activation energy: Eₐ(f) = E(peak) − E(reactants) = 110 − 40 = 70 kJ mol⁻¹.',
      'Backward activation energy: Eₐ(b) = E(peak) − E(products) = 110 − 15 = 95 kJ mol⁻¹.',
      'Enthalpy change: ΔH = E(products) − E(reactants) = 15 − 40 = −25 kJ mol⁻¹ (exothermic).',
    ],
    examTakeaway:
      'Quick identity check: ΔH = Eₐ(f) − Eₐ(b) = 70 − 95 = −25 kJ mol⁻¹.',
  },
  {
    id: 10,
    code: 'Q10',
    tag: 'Catalyst Trap · MCQ',
    difficulty: 'Exam Trap',
    graphKind: 'q10-catalyst-trap',
    prompt:
      'In the graph, the solid curve shows an uncatalysed reaction and the dashed curve shows the same reaction with a positive catalyst. Which set of quantities changes vs. remains strictly unchanged?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Changes: Eₐ(f), Eₐ(b), rate  |  Unchanged: ΔH, Kₑq, ΔG' },
      { id: 'b', label: 'Changes: Eₐ(f), ΔH, rate  |  Unchanged: Eₐ(b), Kₑq' },
      { id: 'c', label: 'Changes: Eₐ(f), Kₑq, rate  |  Unchanged: ΔH, ΔG' },
      { id: 'd', label: 'Changes: Eₐ(f) only  |  Unchanged: Eₐ(b), ΔH, Kₑq' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Catalyst lowers BOTH Eₐ(f) & Eₐ(b) equally; ΔH, Kₑq, ΔG stay unchanged',
    formulaSteps: [
      'A catalyst provides an alternative pathway with a lower activated-complex peak, lowering Eₐ(f) and Eₐ(b) by the exact same amount.',
      'Hence both forward and backward reaction rates increase equally — equilibrium is attained faster, NOT shifted.',
      'Reactant and product energies never move, so ΔH, ΔG, and equilibrium constant Kₑq remain strictly unchanged.',
    ],
    examTakeaway:
      'CBSE Favorite 1-Mark Question: “Does a catalyst change the equilibrium constant or ΔH?” Answer: NEVER.',
  },
  {
    id: 11,
    code: 'Q11',
    tag: 'Maxwell–Boltzmann · T₂ > T₁',
    difficulty: 'Exam Trap',
    graphKind: 'q11-maxwell-boltzmann',
    prompt:
      'Two normalized Maxwell–Boltzmann curves (Curve A and Curve B) are plotted for the same gas at two different temperatures. Which statement correctly identifies the higher temperature curve and explains the faster rate?',
    inputMode: 'mcq',
    options: [
      { id: 'a', label: 'Curve B is higher T (lower, right-shifted peak); larger shaded area beyond Eₐ' },
      { id: 'b', label: 'Curve A is higher T (taller, narrower peak); more molecules sit at average energy' },
      { id: 'c', label: 'Curve B is higher T because the catalyst shifts Eₐ threshold leftward' },
      { id: 'd', label: 'Both curves have identical shaded areas beyond Eₐ since total area = 1' },
    ],
    correctOptionId: 'a',
    keyReadout: 'Curve B = T₂ > T₁ (peak lowers, broadens & shifts right; tail beyond Eₐ expands)',
    formulaSteps: [
      'Because total area under every normalized Maxwell–Boltzmann curve equals 1.00, raising temperature spreads molecules across higher kinetic energies.',
      'Therefore the peak becomes lower, broader, and shifts rightward (higher most-probable energy) — matching Curve B.',
      'Even though Eₐ stays fixed, the fraction of molecules with energy ≥ Eₐ (shaded tail area) increases sharply, roughly doubling for every 10 K rise.',
    ],
    examTakeaway:
      'Temperature moves the CURVE (rightward/broader). A catalyst moves the vertical Eₐ LINE (leftward).',
  },
  {
    id: 12,
    code: 'Q12',
    tag: 'Instantaneous Rate · Tangent',
    difficulty: 'NCERT PYQ',
    graphKind: 'q12-instantaneous-rate',
    prompt:
      'A tangent line is drawn to the curved [R] vs. t decay plot at t = 20 s. The tangent intercepts the y-axis at (0, 0.70 mol L⁻¹) and the time axis at (70 s, 0). Calculate the instantaneous rate at t = 20 s (in mol L⁻¹ s⁻¹).',
    inputMode: 'numeric',
    numericLabel: 'Instantaneous rate',
    numericUnit: 'mol L⁻¹ s⁻¹',
    numericPlaceholder: 'e.g. 0.010',
    correctValue: 0.01,
    tolerance: 0.0008,
    keyReadout: 'Instantaneous Rate = −slope = 0.010 mol L⁻¹ s⁻¹',
    formulaSteps: [
      'The instantaneous rate at t = 20 s equals the negative slope of the tangent line drawn at that point: rᵢₙₛₜ = −d[R]/dt.',
      'Using the two clear intercepts (0 s, 0.70 mol L⁻¹) and (70 s, 0 mol L⁻¹): slope = (0 − 0.70) / (70 − 0) = −0.010 mol L⁻¹ s⁻¹.',
      'Therefore, rᵢₙₛₜ = −(−0.010) = 0.010 mol L⁻¹ s⁻¹ (rate is always a positive quantity).',
    ],
    examTakeaway:
      'Average rate uses the secant chord across a finite window Δt; instantaneous rate uses the tangent slope at a single instant t.',
  },
];
