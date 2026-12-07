import React from 'react';
import { X, BookOpen, Calculator, Zap, Info } from 'lucide-react';
import type { MathConceptExplanation } from '../types';
import { KaTeXFormula } from './KaTeXFormula';

interface MathModalProps {
  isOpen: boolean;
  onClose: () => void;
  concept?: MathConceptExplanation;
  liveValue?: string | number;
}

export const MathModal: React.FC<MathModalProps> = ({ isOpen, onClose, concept, liveValue }) => {
  if (!isOpen || !concept) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/80 border-b border-slate-700/60">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">{concept.title}</h3>
              <p className="text-xs text-slate-400">Probabilistic Mathematics &amp; Renewable Energy Concept</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Definition */}
          <div>
            <h4 className="flex items-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              <Info className="w-3.5 h-3.5 mr-1.5 text-sky-400" /> Definition
            </h4>
            <p className="text-slate-300 bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/40 leading-relaxed">
              {concept.definition}
            </p>
          </div>

          {/* Mathematical Formula */}
          <div>
            <h4 className="flex items-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              <Calculator className="w-3.5 h-3.5 mr-1.5 text-amber-400" /> Mathematical Formula
            </h4>
            <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 text-center overflow-x-auto my-2">
              <KaTeXFormula formula={concept.formula} displayMode={true} />
            </div>
          </div>

          {/* Live Calculated Dataset Value */}
          {liveValue !== undefined && (
            <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/40 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-400 font-medium uppercase tracking-wider">Calculated Value (Current Dataset)</span>
                <p className="text-xl font-extrabold text-white mt-0.5">{liveValue}</p>
              </div>
              <div className="p-2.5 bg-emerald-500/20 text-emerald-300 rounded-xl">
                <Zap className="w-6 h-6" />
              </div>
            </div>
          )}

          {/* Explanation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Mathematical Explanation
            </h4>
            <p className="text-slate-300 leading-relaxed">{concept.explanation}</p>
          </div>

          {/* Renewable Application */}
          <div className="border-t border-slate-800 pt-4">
            <h4 className="flex items-center text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
              <Zap className="w-3.5 h-3.5 mr-1.5" /> Renewable Energy Application
            </h4>
            <p className="text-slate-300 leading-relaxed bg-emerald-950/20 p-3 rounded-xl border border-emerald-900/40">
              {concept.renewableApplication}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-800/60 border-t border-slate-700/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs rounded-xl transition-colors shadow-lg shadow-emerald-900/30"
          >
            Close Explanation
          </button>
        </div>
      </div>
    </div>
  );
};
