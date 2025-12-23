
import React from 'react';
import { ContentIdea } from '../types';

interface IdeaCardProps {
  idea: ContentIdea;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  return (
    <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-red-500">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-white">{idea.title}</h3>
        <span className="text-xs font-bold px-2 py-1 bg-slate-800 rounded text-slate-400">
          {idea.estimatedDuration}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold text-red-500 uppercase mb-1">The Hook (0-3s)</h4>
          <p className="text-slate-200 text-sm font-medium bg-red-500/5 p-3 rounded-lg border border-red-500/10">
            {idea.hook}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Script Breakdown</h4>
          <ul className="space-y-2">
            {idea.scriptOutline.map((step, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-400">
                <span className="text-slate-600 font-bold">{idx + 1}.</span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
          <div className="flex flex-wrap gap-2">
            {idea.tags.map((tag, idx) => (
              <span key={idx} className="text-[10px] text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded uppercase font-bold">
                #{tag}
              </span>
            ))}
          </div>
          <button className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-regular fa-copy"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;
