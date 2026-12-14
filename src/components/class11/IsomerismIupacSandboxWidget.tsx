import React, { useState } from 'react';
import { MathTex } from '../MathTex';

interface IsomerPairItem {
  id: string;
  category: 'Chain' | 'Position' | 'Functional' | 'Metamerism' | 'Geometrical';
  formulaTex: string;
  leftName: string;
  leftStructTex: string;
  rightName: string;
  rightStructTex: string;
  diagnosticRule: string;
  examNote: string;
}

const ISOMER_PAIRS: IsomerPairItem[] = [
  {
    id: 'chain-c5h12',
    category: 'Chain',
    formulaTex: '\\text{C}_5\\text{H}_{12}',
    leftName: 'Pentane (n-Pentane)',
    leftStructTex: '\\text{CH}_3\\text{–CH}_2\\text{–CH}_2\\text{–CH}_2\\text{–CH}_3',
    rightName: '2-Methylbutane (Isopentane)',
    rightStructTex: '\\text{CH}_3\\text{–CH(CH}_3\\text{)–CH}_2\\text{–CH}_3',
    diagnosticRule: 'Same molecular formula and functional class, but DIFFERENT length / branching of the parent carbon chain (5C vs 4C).',
    examNote: 'C₅H₁₂ has 3 chain isomers total: pentane, 2-methylbutane, and 2,2-dimethylpropane (neopentane).',
  },
  {
    id: 'position-c3h8o',
    category: 'Position',
    formulaTex: '\\text{C}_3\\text{H}_8\\text{O}',
    leftName: 'Propan-1-ol',
    leftStructTex: '\\text{CH}_3\\text{–CH}_2\\text{–CH}_2\\text{–OH}',
    rightName: 'Propan-2-ol',
    rightStructTex: '\\text{CH}_3\\text{–CH(OH)–CH}_3',
    diagnosticRule: 'Identical 3-carbon skeleton and same –OH functional group, but DIFFERENT locant position (C-1 vs C-2).',
    examNote: 'Never confuse with chain isomerism — the longest carbon chain stays 3 carbons in both.',
  },
  {
    id: 'functional-c3h6o',
    category: 'Functional',
    formulaTex: '\\text{C}_3\\text{H}_6\\text{O}',
    leftName: 'Propanal (Aldehyde)',
    leftStructTex: '\\text{CH}_3\\text{–CH}_2\\text{–CHO}',
    rightName: 'Propanone (Ketone)',
    rightStructTex: '\\text{CH}_3\\text{–CO–CH}_3',
    diagnosticRule: 'Same molecular formula, but DIFFERENT functional groups (–CHO aldehyde vs >C=O ketone), giving totally distinct chemical tests.',
    examNote: 'Other classic NCERT functional pairs: Alcohols vs Ethers (C₂H₆O) and Carboxylic acids vs Esters (C₃H₆O₂).',
  },
  {
    id: 'metamer-c4h10o',
    category: 'Metamerism',
    formulaTex: '\\text{C}_4\\text{H}_{10}\\text{O}',
    leftName: 'Ethoxyethane',
    leftStructTex: '\\text{CH}_3\\text{CH}_2\\text{–O–CH}_2\\text{CH}_3',
    rightName: '1-Methoxypropane',
    rightStructTex: '\\text{CH}_3\\text{–O–CH}_2\\text{CH}_2\\text{CH}_3',
    diagnosticRule: 'Unequal alkyl chain lengths on either side of a divalent functional group (2C + 2C vs 1C + 3C across –O–).',
    examNote: 'Metamerism occurs ONLY in compounds with polyvalent bridging groups: ethers (–O–), ketones (–CO–), esters (–COO–), and 2° amines (–NH–).',
  },
  {
    id: 'geo-but2ene',
    category: 'Geometrical',
    formulaTex: '\\text{C}_4\\text{H}_8',
    leftName: 'cis-But-2-ene',
    leftStructTex: '\\text{Both –CH}_3\\text{ on SAME side of C=C}',
    rightName: 'trans-But-2-ene',
    rightStructTex: '\\text{–CH}_3\\text{ groups on OPPOSITE sides of C=C}',
    diagnosticRule: 'Identical atom connectivity (Stereoisomerism), caused by restricted rotation around the C=C π-bond.',
    examNote: 'Condition: Each doubly bonded carbon must carry two different groups (a ≠ b on C-2 and C-3).',
  },
];

interface PriorityGroup {
  id: string;
  rank: number;
  label: string;
  formulaTex: string;
  prefix: string;
  suffix: string;
  chainCarbonIncluded: boolean;
}

const PRIORITY_GROUPS: PriorityGroup[] = [
  { id: 'cooh', rank: 1, label: 'Carboxylic Acid', formulaTex: '\\text{–COOH}', prefix: 'carboxy-', suffix: '-oic acid', chainCarbonIncluded: true },
  { id: 'cn', rank: 6, label: 'Nitrile', formulaTex: '\\text{–C}\\equiv\\text{N}', prefix: 'cyano-', suffix: '-nitrile', chainCarbonIncluded: true },
  { id: 'cho', rank: 7, label: 'Aldehyde', formulaTex: '\\text{–CHO}', prefix: 'formyl- / oxo-', suffix: '-al', chainCarbonIncluded: true },
  { id: 'ketone', rank: 8, label: 'Ketone', formulaTex: '>\\text{C=O}', prefix: 'oxo-', suffix: '-one', chainCarbonIncluded: true },
  { id: 'oh', rank: 9, label: 'Alcohol', formulaTex: '\\text{–OH}', prefix: 'hydroxy-', suffix: '-ol', chainCarbonIncluded: false },
  { id: 'nh2', rank: 10, label: 'Amine', formulaTex: '\\text{–NH}_2', prefix: 'amino-', suffix: '-amine', chainCarbonIncluded: false },
  { id: 'ene', rank: 11, label: 'Alkene', formulaTex: '\\text{C=C}', prefix: '(primary suffix -en-)', suffix: '-ene', chainCarbonIncluded: true },
];

const WORKED_PAIR_EXAMPLES: Record<string, { structTex: string; iupac: string; rationale: string }> = {
  'cooh+ketone': {
    structTex: '\\text{CH}_3\\text{–CO–CH}_2\\text{–CH}_2\\text{–COOH}',
    iupac: '4-Oxopentanoic acid',
    rationale: '–COOH (Rank 1) receives C-1 and suffix "-oic acid"; ketone at C-4 becomes prefix "4-oxo-".',
  },
  'cooh+oh': {
    structTex: '\\text{CH}_3\\text{–CH(OH)–CH}_2\\text{–COOH}',
    iupac: '3-Hydroxybutanoic acid',
    rationale: '–COOH (Rank 1) beats –OH (Rank 9), so –OH is named as prefix "3-hydroxy-".',
  },
  'cooh+nh2': {
    structTex: '\\text{H}_2\\text{N–CH}_2\\text{–COOH}',
    iupac: '2-Aminoethanoic acid (Glycine)',
    rationale: '–COOH takes C-1 and suffix "-oic acid"; –NH₂ takes prefix "2-amino-".',
  },
  'cooh+ene': {
    structTex: '\\text{CH}_3\\text{–CH=CH–CH}_2\\text{–COOH}',
    iupac: 'Pent-3-enoic acid',
    rationale: 'Numbering starts at –COOH (C-1), placing the double bond at C-3.',
  },
  'cooh+cho': {
    structTex: '\\text{OHC–CH}_2\\text{–CH}_2\\text{–COOH}',
    iupac: '4-Oxobutanoic acid',
    rationale: '–COOH takes C-1; when the aldehyde carbon is inside the main chain it uses prefix "4-oxo-".',
  },
  'cooh+cn': {
    structTex: '\\text{NC–CH}_2\\text{–CH}_2\\text{–COOH}',
    iupac: '3-Cyanopropanoic acid',
    rationale: '–COOH (Rank 1) beats –CN (Rank 6), so –CN is prefixed as "3-cyano-".',
  },
  'cho+oh': {
    structTex: '\\text{HO–CH}_2\\text{–CH}_2\\text{–CHO}',
    iupac: '3-Hydroxypropanal',
    rationale: '–CHO (Rank 7) beats –OH (Rank 9), getting C-1 and suffix "-al".',
  },
  'cho+ketone': {
    structTex: '\\text{CH}_3\\text{–CO–CH}_2\\text{–CHO}',
    iupac: '3-Oxobutanal',
    rationale: '–CHO (Rank 7) beats ketone (Rank 8), so C-1 is the aldehyde and C-3 is "3-oxo-".',
  },
  'ketone+oh': {
    structTex: '\\text{CH}_3\\text{–CH(OH)–CH}_2\\text{–CO–CH}_3',
    iupac: '4-Hydroxypentan-2-one',
    rationale: 'Ketone (Rank 8) beats –OH (Rank 9); number from right so >C=O gets C-2 and –OH gets C-4.',
  },
  'oh+ene': {
    structTex: '\\text{CH}_2\\text{=CH–CH}_2\\text{–CH(OH)–CH}_3',
    iupac: 'Pent-4-en-2-ol',
    rationale: '–OH (Rank 9) outranks C=C (Rank 11), so number from right to give –OH locant 2.',
  },
  'oh+nh2': {
    structTex: '\\text{H}_2\\text{N–CH}_2\\text{–CH}_2\\text{–OH}',
    iupac: '2-Aminoethan-1-ol',
    rationale: '–OH (Rank 9) beats –NH₂ (Rank 10); C-1 bears –OH and C-2 bears "2-amino-".',
  },
  'cn+ene': {
    structTex: '\\text{CH}_2\\text{=CH–CN}',
    iupac: 'Prop-2-enenitrile',
    rationale: '–CN (Rank 6) beats C=C (Rank 11); nitrile carbon is C-1.',
  },
};

export const IsomerismIupacSandboxWidget: React.FC = () => {
  const [tab, setTab] = useState<'isomers' | 'iupac'>('isomers');
  const [selectedIsomerId, setSelectedIsomerId] = useState<string>(ISOMER_PAIRS[0].id);
  const [quizHideCategory, setQuizHideCategory] = useState<boolean>(false);
  const [revealedQuiz, setRevealedQuiz] = useState<boolean>(false);

  const [groupAId, setGroupAId] = useState<string>('cooh');
  const [groupBId, setGroupBId] = useState<string>('ketone');

  const activeIsomer = ISOMER_PAIRS.find((p) => p.id === selectedIsomerId) || ISOMER_PAIRS[0];
  const groupA = PRIORITY_GROUPS.find((g) => g.id === groupAId) || PRIORITY_GROUPS[0];
  const groupB = PRIORITY_GROUPS.find((g) => g.id === groupBId) || PRIORITY_GROUPS[3];

  const sameGroup = groupA.id === groupB.id;
  const principal = groupA.rank <= groupB.rank ? groupA : groupB;
  const subordinate = groupA.rank <= groupB.rank ? groupB : groupA;

  const pairKey1 = `${principal.id}+${subordinate.id}`;
  const workedExample = WORKED_PAIR_EXAMPLES[pairKey1] || {
    structTex: `${subordinate.formulaTex}\\text{–(CH}_2\\text{)}_2\\text{–}${principal.formulaTex}`,
    iupac: `${subordinate.prefix.replace(/-$/, '')}…${principal.suffix}`,
    rationale: `${principal.label} (NCERT Rank ${principal.rank}) outranks ${subordinate.label} (Rank ${subordinate.rank}), so ${principal.label} dictates numbering and receives suffix "${principal.suffix}", while ${subordinate.label} is written as prefix "${subordinate.prefix}".`,
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-4 sm:p-5 space-y-4">
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7E4DF] dark:border-[#2E323B]">
        <div className="inline-flex border border-[#E7E4DF] dark:border-[#2E323B] bg-[#FBF9F6] dark:bg-[#121316]">
          <button
            type="button"
            onClick={() => setTab('isomers')}
            className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
              tab === 'isomers'
                ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] font-semibold'
                : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/40'
            }`}
          >
            1. Structural &amp; Geo Isomerism Explorer
          </button>
          <button
            type="button"
            onClick={() => setTab('iupac')}
            className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
              tab === 'iupac'
                ? 'bg-[#1A1918] text-white dark:bg-[#F5F3EF] dark:text-[#121316] font-semibold'
                : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/40'
            }`}
          >
            2. Polyfunctional IUPAC Priority Duel
          </button>
        </div>

        {tab === 'isomers' && (
          <button
            type="button"
            onClick={() => {
              setQuizHideCategory((prev) => !prev);
              setRevealedQuiz(false);
            }}
            className={`px-2.5 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
              quizHideCategory
                ? 'bg-[#C2410C] text-white border-[#C2410C]'
                : 'border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:border-[#C2410C]/60'
            }`}
          >
            {quizHideCategory ? 'Self-Quiz Active (Labels Hidden)' : 'Self-Quiz: Hide Isomer Type'}
          </button>
        )}
      </div>

      {/* TAB 1: ISOMERISM EXPLORER */}
      {tab === 'isomers' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {ISOMER_PAIRS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIsomerId(item.id);
                  setRevealedQuiz(false);
                }}
                className={`px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                  activeIsomer.id === item.id
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                    : 'bg-[#FBF9F6] dark:bg-[#121316] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300 hover:border-[#1D4ED8]/50'
                }`}
              >
                {quizHideCategory ? `Pair #${idx + 1}` : `${item.category}`}
              </button>
            ))}
          </div>

          <div className="p-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-stone-500 dark:text-stone-400">
                SHARED MOLECULAR FORMULA:{' '}
                <span className="text-sm font-bold text-[#1A1918] dark:text-[#F5F3EF] ml-1">
                  <MathTex tex={activeIsomer.formulaTex} />
                </span>
              </div>
              {quizHideCategory && !revealedQuiz ? (
                <button
                  type="button"
                  onClick={() => setRevealedQuiz(true)}
                  className="px-2.5 py-1 text-[11px] font-mono bg-[#047857] text-white cursor-pointer"
                >
                  Reveal Isomerism Type
                </button>
              ) : (
                <span className="px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#1D4ED8]/10 text-[#1D4ED8] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA] border border-[#1D4ED8]/30">
                  {activeIsomer.category} Isomerism
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                  Isomer A
                </div>
                <div className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  {activeIsomer.leftName}
                </div>
                <div className="pt-1 overflow-x-auto">
                  <MathTex tex={activeIsomer.leftStructTex} />
                </div>
              </div>
              <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                  Isomer B
                </div>
                <div className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                  {activeIsomer.rightName}
                </div>
                <div className="pt-1 overflow-x-auto">
                  <MathTex tex={activeIsomer.rightStructTex} />
                </div>
              </div>
            </div>

            {(!quizHideCategory || revealedQuiz) && (
              <div className="pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5 text-xs sm:text-sm">
                <p className="text-stone-700 dark:text-stone-300">
                  <strong className="text-[#1A1918] dark:text-[#F5F3EF]">Diagnostic Rule: </strong>
                  {activeIsomer.diagnosticRule}
                </p>
                <p className="text-xs font-mono text-[#047857] dark:text-emerald-400">
                  CBSE Note: {activeIsomer.examNote}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* TAB 2: POLYFUNCTIONAL IUPAC PRIORITY DUEL */
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
            Select any two functional groups present in the same molecule to see which becomes the{' '}
            <strong className="text-[#1A1918] dark:text-[#F5F3EF]">Principal Group (Suffix)</strong>{' '}
            and which is demoted to a{' '}
            <strong className="text-[#1A1918] dark:text-[#F5F3EF]">Substituent (Prefix)</strong> under NCERT IUPAC rules.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                Functional Group A
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRIORITY_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroupAId(g.id)}
                    className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                      groupAId === g.id
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#121316]'
                        : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-stone-500">
                Functional Group B
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRIORITY_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroupBId(g.id)}
                    className={`px-2.5 py-1 text-xs font-mono border transition-colors cursor-pointer ${
                      groupBId === g.id
                        ? 'bg-[#C2410C] text-white border-[#C2410C]'
                        : 'bg-white dark:bg-[#1B1D22] border-[#E7E4DF] dark:border-[#2E323B] text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {sameGroup ? (
            <div className="p-4 bg-[#FDF5F0] dark:bg-[#231915] border border-[#E8C5B5] dark:border-[#5C3322] text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              Both slots hold <strong className="text-[#C2410C] dark:text-amber-400">{groupA.label}</strong>! When two identical principal groups occur in one chain, use multiplying suffix <code className="font-mono font-semibold">di-</code> (e.g., ethane-1,2-diol or butanedioic acid). Pick two different groups to test a priority duel.
            </div>
          ) : (
            <div className="p-4 bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2E323B] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-white dark:bg-[#1B1D22] border-l-[3px] border-[#047857] border-y border-r border-y-[#E7E4DF] border-r-[#E7E4DF] dark:border-y-[#2E323B] dark:border-r-[#2E323B]">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#047857] dark:text-emerald-400 font-bold">
                    PRINCIPAL GROUP · WINS LOWEST LOCANT
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {principal.label} (<MathTex tex={principal.formulaTex} />)
                    </span>
                    <span className="text-xs font-mono font-bold text-[#047857] dark:text-emerald-400">
                      Suffix: {principal.suffix}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white dark:bg-[#1B1D22] border-l-[3px] border-[#C2410C] border-y border-r border-y-[#E7E4DF] border-r-[#E7E4DF] dark:border-y-[#2E323B] dark:border-r-[#2E323B]">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#C2410C] dark:text-amber-400 font-bold">
                    SUBORDINATE GROUP · NAMED AS PREFIX
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF]">
                      {subordinate.label} (<MathTex tex={subordinate.formulaTex} />)
                    </span>
                    <span className="text-xs font-mono font-bold text-[#C2410C] dark:text-amber-400">
                      Prefix: {subordinate.prefix}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-white dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] space-y-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                  WORKED NCERT POLYFUNCTIONAL EXAMPLE
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="overflow-x-auto">
                    <MathTex tex={workedExample.structTex} />
                  </div>
                  <div className="text-sm font-display font-bold text-[#1A1918] dark:text-[#F5F3EF]">
                    → {workedExample.iupac}
                  </div>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 pt-1">
                  {workedExample.rationale}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
