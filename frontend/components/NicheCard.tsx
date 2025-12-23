
import React from 'react';
import { NicheSuggestion } from '../types';

interface NicheCardProps {
  niche: NicheSuggestion;
  onSave?: (niche: NicheSuggestion) => void;
  onGenerate?: (nicheName: string) => void;
}

const NicheCard: React.FC<NicheCardProps> = ({ niche, onSave, onGenerate }) => {
  const getSaturationColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-400 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'High': return 'text-red-400 bg-red-400/10';
      default: return 'text-slate-400 bg-slate-400/10';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-slate-500/50 hover:translate-y-[-4px]">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 mb-1 block">
            {niche.category}
          </span>
          <h3 className="text-xl font-bold text-white">{niche.name}</h3>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${getSaturationColor(niche.saturation)}`}>
          {niche.saturation} Saturation
        </div>
      </div>

      <p className="text-slate-400 text-sm mb-6 line-clamp-2">
        {niche.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-3">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Potential</p>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">{niche.growthPotential}%</span>
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: `${niche.growthPotential}%` }}></div>
            </div>
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-3">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Monetization</p>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">{niche.monetizationRating}%</span>
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${niche.monetizationRating}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs font-bold text-slate-500 uppercase mb-2">Example Hook</p>
        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-3 italic text-sm text-slate-300">
          "{niche.exampleHook}"
        </div>
      </div>

      <div className="flex gap-3">
        {onGenerate && (
          <button 
            onClick={() => onGenerate(niche.name)}
            className="flex-1 py-2.5 bg-slate-100 hover:bg-white text-slate-900 font-bold rounded-xl transition-colors text-sm"
          >
            Generate Ideas
          </button>
        )}
        {onSave && (
          <button 
            onClick={() => onSave(niche)}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors"
          >
            <i className="fa-regular fa-bookmark"></i>
          </button>
        )}
      </div>
    </div>
  );
};

export default NicheCard;
