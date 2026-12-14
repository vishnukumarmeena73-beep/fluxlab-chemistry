import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VisualStory } from '../types/chemistry';
import { MathTex } from './MathTex';

interface StoryReaderModalProps {
  story: VisualStory | null;
  onClose: () => void;
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({ story, onClose }) => {
  const [slideIdx, setSlideIdx] = useState<number>(0);

  if (!story) return null;

  const currentSlide = story.slides[Math.min(slideIdx, story.slides.length - 1)];

  const renderSlideIllustration = (diagramKey: string) => {
    switch (diagramKey) {
      case 'ouroboros-hex':
      case 'pi-torus':
      case 'resonance-ladder':
        return (
          <svg viewBox="0 0 320 210" className="w-full h-auto">
            {/* Planar Benzene Ring & Pi Cloud */}
            <polygon
              points="160,30 225,68 225,142 160,180 95,142 95,68"
              fill="rgba(29, 78, 216, 0.08)"
              stroke="#1A1918"
              strokeWidth="2.5"
            />
            <circle
              cx="160"
              cy="105"
              r="38"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            <text x="160" y="109" textAnchor="middle" className="fill-[#1D4ED8] font-mono text-xs font-bold">
              6π (139 pm)
            </text>
            <text x="160" y="200" textAnchor="middle" className="fill-stone-500 font-mono text-[10px]">
              ΔH<tspan dy="2" fontSize="7.5">resonance</tspan><tspan dy="-2"> = 150 kJ/mol · Hückel (4n + 2) = 6π</tspan>
            </text>
          </svg>
        );
      case 'mendeleev-grid':
      case 'gallium-match':
      case 'moseley-line':
        return (
          <svg viewBox="0 0 320 210" className="w-full h-auto">
            {/* Moseley √ν vs Z linear plot & Eka-Aluminium card */}
            <line x1="45" y1="25" x2="45" y2="175" stroke="#78716C" strokeWidth="1.5" />
            <line x1="45" y1="175" x2="285" y2="175" stroke="#78716C" strokeWidth="1.5" />
            <line x1="55" y1="165" x2="265" y2="35" stroke="#C2410C" strokeWidth="2.5" />
            <circle cx="125" cy="122" r="4.5" fill="#1D4ED8" />
            <circle cx="175" cy="91" r="4.5" fill="#1D4ED8" />
            <circle cx="225" cy="60" r="4.5" fill="#1D4ED8" />
            <rect x="155" y="110" width="118" height="52" fill="#FBF9F6" stroke="#C2410C" strokeWidth="1.2" />
            <text x="163" y="128" className="fill-[#C2410C] font-mono text-[10px] font-bold">
              Eka-Al → Ga (Z=31)
            </text>
            <text x="163" y="143" className="fill-stone-600 font-mono text-[9px]">
              Pred: 68 u · 5.9 g/cm³
            </text>
            <text x="163" y="155" className="fill-stone-600 font-mono text-[9px]">
              Expt: 69.7 u · 5.96 g/cm³
            </text>
          </svg>
        );
      case 'hbond-tetrahedron':
      case 'density-curve':
        return (
          <svg viewBox="0 0 320 210" className="w-full h-auto">
            {/* Tetrahedral Hydrogen Bonding Network in Ice */}
            <line x1="160" y1="105" x2="160" y2="35" stroke="#0284C7" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="160" y1="105" x2="90" y2="155" stroke="#0284C7" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="160" y1="105" x2="230" y2="155" stroke="#0284C7" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="160" y1="105" x2="235" y2="70" stroke="#0284C7" strokeDasharray="4 3" strokeWidth="2" />
            <circle cx="160" cy="105" r="18" fill="#DC2626" />
            <text x="160" y="109" textAnchor="middle" className="fill-white font-mono text-xs font-bold">
              H₂O
            </text>
            <circle cx="160" cy="35" r="13" fill="#0284C7" />
            <circle cx="90" cy="155" r="13" fill="#0284C7" />
            <circle cx="230" cy="155" r="13" fill="#0284C7" />
            <circle cx="235" cy="70" r="13" fill="#0284C7" />
            <text x="160" y="196" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
              Open Hexagonal H-Bond Cage (d<tspan dy="2" fontSize="7.5">ice</tspan><tspan dy="-2"> = 0.917 g/cm³)</tspan>
            </text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 320 210" className="w-full h-auto">
            {/* Lithium-ion Intercalation Schematic */}
            <rect x="45" y="45" width="75" height="115" fill="rgba(30, 41, 59, 0.14)" stroke="#1E293B" strokeWidth="1.8" />
            <text x="82" y="36" textAnchor="middle" className="fill-stone-700 font-mono text-[10px] font-bold">
              Anode (LiC₆)
            </text>
            <rect x="200" y="45" width="75" height="115" fill="rgba(4, 120, 87, 0.14)" stroke="#047857" strokeWidth="1.8" />
            <text x="237" y="36" textAnchor="middle" className="fill-[#047857] font-mono text-[10px] font-bold">
              Cathode (LiCoO₂)
            </text>
            <line x1="125" y1="102" x2="192" y2="102" stroke="#1D4ED8" strokeWidth="2.2" />
            <circle cx="160" cy="102" r="11" fill="#1D4ED8" />
            <text x="160" y="106" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
              Li⁺
            </text>
            <text x="160" y="190" textAnchor="middle" className="fill-stone-600 font-mono text-[10px]">
              E°(Li⁺/Li) = −3.05 V · Cell Voltage ≈ 3.70 V
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl bg-[#FBF9F6] dark:bg-[#121316] border border-[#E7E4DF] dark:border-[#2A2D34] shadow-2xl overflow-hidden my-auto">
        {/* Story Top Header */}
        <div className="px-6 py-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border-b border-[#E7E4DF] dark:border-[#2A2D34] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400">
              <span>CURATORIAL VISUAL STORY</span>
              <span className="mx-2">·</span>
              <span>{story.tag}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-semibold text-[#1A1918] dark:text-[#F5F3EF] mt-0.5">
              {story.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#E7E4DF] dark:border-[#2E323B] text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
            aria-label="Close Story Reader"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-stone-200 dark:bg-stone-800">
          <div
            className="h-full bg-[#1D4ED8] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${(slideIdx + 1) / story.slides.length})` }}
          />
        </div>

        {/* Slide Content Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <div className="text-xs font-mono uppercase tracking-widest text-[#C2410C] dark:text-amber-400">
              PLATE 0{currentSlide.slideNumber} OF 0{story.slides.length} · {currentSlide.yearOrEra}
            </div>
            <h3 className="text-2xl font-display font-semibold mt-1.5 text-[#1A1918] dark:text-[#F5F3EF]">
              {currentSlide.heading}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed">
              {currentSlide.narrative}
            </p>

            {currentSlide.equationLatex && (
              <div className="mt-5 p-3.5 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B]">
                <MathTex tex={currentSlide.equationLatex} block />
              </div>
            )}
          </div>

          <div className="md:col-span-6 bg-[#FFFFFF] dark:bg-[#1B1D22] border border-[#E7E4DF] dark:border-[#2E323B] p-5">
            {renderSlideIllustration(currentSlide.diagramKey)}
            <p className="mt-3 pt-2 border-t border-[#E7E4DF] dark:border-[#2E323B] text-xs font-serif italic text-stone-500 dark:text-stone-400">
              {currentSlide.caption}
            </p>
          </div>
        </div>

        {/* Slide Navigation Footer */}
        <div className="px-6 py-4 bg-[#FFFFFF] dark:bg-[#1B1D22] border-t border-[#E7E4DF] dark:border-[#2A2D34] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {story.slides.map((s, idx) => (
              <button
                key={s.slideNumber}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`px-2.5 py-1 text-xs font-mono ${
                  idx === slideIdx
                    ? 'bg-[#1A1918] text-white dark:bg-white dark:text-[#121316]'
                    : 'text-stone-500 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                0{s.slideNumber}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 text-xs font-mono border border-[#E7E4DF] dark:border-[#2E323B] disabled:opacity-40 flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Previous Plate
            </button>
            <button
              type="button"
              disabled={slideIdx === story.slides.length - 1}
              onClick={() => setSlideIdx((i) => Math.min(story.slides.length - 1, i + 1))}
              className="px-3 py-1.5 text-xs font-mono bg-[#1A1918] text-white dark:bg-white dark:text-[#121316] disabled:opacity-40 flex items-center gap-1"
            >
              Next Plate <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
