import React from 'react';
import { YTChannel } from '../types';

interface ChannelCardProps {
  channel: YTChannel;
  onFindSimilar?: (channelName: string) => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onFindSimilar }) => {
  return (
    <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-red-500/50 hover:bg-slate-800/40 group">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-full bg-slate-700 flex-shrink-0 overflow-hidden border-2 border-slate-600 group-hover:border-red-500 transition-colors">
          <img src={channel.avatar} alt={channel.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate transition-colors">
            {/* --- UPDATED: Clickable Link --- */}
            <a 
              href={channel.channelUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-red-400 hover:underline decoration-red-400/50 flex items-center gap-2"
              title="Open Channel in YouTube"
            >
              <span className="truncate">{channel.name}</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity"></i>
            </a>
            {/* ------------------------------- */}
          </h3>
          <p className="text-slate-500 text-sm truncate">{channel.handle}</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">
            +{channel.growthRate}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-700/50">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Subscribers</p>
          <p className="text-base font-bold text-white">{channel.subscribers}</p>
        </div>
        <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-700/50">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Monthly Views</p>
          <p className="text-base font-bold text-white">{channel.monthlyViews}</p>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Avg. Views</span>
          <span className="text-slate-300 font-medium">{channel.AvgShortViews}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Avg. Duration</span>
          <span className="text-slate-300 font-medium">{channel.avgShortDuration}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Est. Monthly</span>
          <span className="text-emerald-400 font-bold">{channel.estimatedEarnings}</span>
        </div>
      </div>
    </div>
  );
};

export default ChannelCard;