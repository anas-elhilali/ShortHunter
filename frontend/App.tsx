
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import ChannelCard from './components/ChannelCard';
import { TabType, YTChannel, ShortsBlueprint } from './types';
import { geminiService } from './services/geminiService';
import { fetchTopChannels } from './services/apiService';

const MOCK_CHANNELS: YTChannel[] = [
  {
    id: '1',
    name: 'TechBites Shorts',
    handle: '@techbites',
    category: 'Technology',
    subscribers: '1.2M',
    monthlyViews: '45M',
    growthRate: 12,
    topShortViews: '15M',
    avgShortDuration: '45s',
    estimatedEarnings: '$5.2k - $12k',
    description: 'Daily tech hacks and gadget reviews.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tech'
  },
  {
    id: '2',
    name: 'Mindset Mastery',
    handle: '@mindsetmastery',
    category: 'Motivation',
    subscribers: '850K',
    monthlyViews: '32M',
    growthRate: 25,
    topShortViews: '8.4M',
    avgShortDuration: '52s',
    estimatedEarnings: '$3.1k - $8k',
    description: 'Success habits and motivational quotes.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mindset'
  },
  {
    id: '3',
    name: 'Chef Quickies',
    handle: '@chefquick',
    category: 'Cooking',
    subscribers: '2.4M',
    monthlyViews: '88M',
    growthRate: 8,
    topShortViews: '22M',
    avgShortDuration: '58s',
    estimatedEarnings: '$12k - $30k',
    description: '60-second gourmet recipes.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chef'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.EXPLORER);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterGrowth, setFilterGrowth] = useState('All');
  const [sourceChannelForSimilarity, setSourceChannelForSimilarity] = useState('');
  const [similarChannels, setSimilarChannels] = useState<YTChannel[]>([]);

  // Live channels (populated from backend)
  const [channels, setChannels] = useState<YTChannel[]>(MOCK_CHANNELS);
  
  // Shorts Explorer states
  const [shortsSearch, setShortsSearch] = useState('');
  const [shortsBlueprints, setShortsBlueprints] = useState<ShortsBlueprint[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = useMemo(() => ['All', ...new Set(channels.map(c => c.category || 'General'))], [channels]);

  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      const catMatch = filterCategory === 'All' || channel.category === filterCategory;
      const growthMatch = filterGrowth === 'All' || 
                         (filterGrowth === 'High' && channel.growthRate >= 20) ||
                         (filterGrowth === 'Medium' && channel.growthRate < 20 && channel.growthRate >= 10) ||
                         (filterGrowth === 'Stable' && channel.growthRate < 10);
      return catMatch && growthMatch;
    });
  }, [channels, filterCategory, filterGrowth]);

  const handleFindSimilar = async (channelName: string) => {
    setLoading(true);
    setError(null);
    setActiveTab(TabType.SIMILAR);
    setSourceChannelForSimilarity(channelName);
    try {
      const results = await geminiService.findSimilarChannels(channelName);
      setSimilarChannels(results);
    } catch (err: any) {
      setError(err?.message || "Failed to find similar channels.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchTrends = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!shortsSearch.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const results = await geminiService.exploreShortsTrends(shortsSearch);
      setShortsBlueprints(results);
    } catch (err: any) {
      setError(err?.message || "Failed to fetch trends. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchChannels = async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchTopChannels();
      // Map backend rows to YTChannel shape (best-effort)
      
      const mapped = results.map((r: any) => ({
        id: r.channel_id || r.channelId || String(Math.random()),
        name: r.channel_name || r.name || 'Unknown Channel',
        AvgShortViews: r.weighted_rank || '—',
        channelUrl: `https://www.youtube.com/channel/${r.channel_id}`,
        subscribers: r.subscriber_count || 'N/A'
        // handle: r.channel_id ? `@${r.channel_id}` : (r.handle || '@unknown'),
        // category: r.category || 'General',
        // monthlyViews: r.actual_avg ? `${Math.round(r.actual_avg).toLocaleString()} avg` : (r.monthlyViews || 'N/A'),
        // growthRate: r.growthRate ? Math.round(r.growthRate) : 0,
        // topShortViews: r.topShortViews || '—',
        // avgShortDuration: r.avgShortDuration || '—',
        // estimatedEarnings: r.estimatedEarnings || '—',
        // description: r.description || '',
        // avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(r.channel_name || r.name || 'seed')}`
      }));

      setChannels(mapped);
    } catch (err: any) {
      setError(err?.message || 'Failed to load channels from backend');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch when user navigates to Explorer
  React.useEffect(() => {
    if (activeTab === TabType.EXPLORER) {
      fetchChannels();
    }
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case TabType.DASHBOARD:
        return (
          <div className="space-y-8 animate-fadeIn">
            <header className="mb-10">
              <h2 className="text-3xl font-bold mb-2">shortsHunter <span className="text-red-500">Dashboard</span></h2>
              <p className="text-slate-400">Your mission control for YouTube Shorts growth.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Hot Niches', val: '12', icon: 'fa-fire', color: 'text-orange-500' },
                { label: 'Top Performers', val: '450+', icon: 'fa-trophy', color: 'text-yellow-500' },
                { label: 'Market Gaps', val: '8', icon: 'fa-puzzle-piece', color: 'text-blue-500' },
                { label: 'Viral Prob.', val: '88%', icon: 'fa-chart-simple', color: 'text-green-500' }
              ].map((stat, i) => (
                <div key={i} className="glass-panel p-6 rounded-2xl border-slate-700/50">
                  <div className={`${stat.color} mb-3`}><i className={`fa-solid ${stat.icon} text-2xl`}></i></div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  <h4 className="text-3xl font-black text-white">{stat.val}</h4>
                </div>
              ))}
            </div>

            <section className="glass-panel p-8 rounded-3xl border-slate-700/50">
              <h3 className="text-xl font-bold mb-4">Why use shortsHunter?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <i className="fa-solid fa-check text-red-500"></i> Data-Driven Explorer
                  </h4>
                  <p className="text-sm text-slate-400">See what's actually working in the Shorts landscape before you film a single frame.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <i className="fa-solid fa-check text-red-500"></i> Shorts Explorer
                  </h4>
                  <p className="text-sm text-slate-400">Discover trending content blueprints using real-time search data from Gemini AI.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <i className="fa-solid fa-check text-red-500"></i> Niche Discovery
                  </h4>
                  <p className="text-sm text-slate-400">Find the "blue ocean" categories where competition is low but viewer appetite is high.</p>
                </div>
              </div>
            </section>
          </div>
        );

      case TabType.EXPLORER:
        return (
          <div className="space-y-8 animate-fadeIn">
            <header className="mb-8">
              <h2 className="text-4xl font-black mb-4 tracking-tight">Top Performing <span className="text-red-500">Shorts Channels</span></h2>
              <p className="text-slate-400 text-lg max-w-3xl">Analyze successful channels to find your edge. Filter by category and growth to see who's dominating the algorithm right now.</p>
            </header>

            <div className="flex flex-wrap items-center gap-6 p-6 glass-panel rounded-2xl border-slate-700/50">
              <div className="flex flex-col gap-2 min-w-[200px]">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Niche Category</label>
                <select 
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-red-500 transition-colors"
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-2 min-w-[200px]">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Growth Speed</label>
                <select 
                  value={filterGrowth}
                  onChange={(e) => setFilterGrowth(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-red-500 transition-colors"
                >
                  <option value="All">All Speeds</option>
                  <option value="High">Viral (+20% Monthly)</option>
                  <option value="Medium">Steady (10-20% Monthly)</option>
                  <option value="Stable">Established (&lt;10% Monthly)</option>
                </select>
              </div>

              <div className="ml-auto flex items-center gap-4">
                <p className="text-sm text-slate-500">
                  Showing <span className="text-white font-bold">{filteredChannels.length}</span> channels
                </p>
                <button onClick={() => fetchChannels()} className="px-4 py-2 bg-slate-800 text-slate-200 rounded-md hover:bg-slate-700">Refresh</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-2">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-56 glass-panel rounded-2xl animate-pulse bg-slate-800/20"></div>
                ))
              ) : filteredChannels.length > 0 ? (
                filteredChannels.map((channel) => (
                  <ChannelCard 
                    key={channel.id} 
                    channel={channel} 
                    onFindSimilar={handleFindSimilar}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center glass-panel rounded-3xl border-dashed border-slate-700">
                  <i className="fa-solid fa-magnifying-glass text-4xl text-slate-700 mb-4 block"></i>
                  <p className="text-slate-500">No channels match your current filters.</p>
                  <button onClick={() => {setFilterCategory('All'); setFilterGrowth('All');}} className="text-red-500 font-bold mt-2 hover:underline">Clear all filters</button>
                </div>
              )}
            </div>
          </div>
        );

      case TabType.SHORTS_EXPLORER:
        return (
          <div className="space-y-8 animate-fadeIn">
            <header className="mb-10 max-w-2xl">
              <h2 className="text-3xl font-black mb-4 tracking-tight">Shorts <span className="text-red-500">Explorer</span></h2>
              <p className="text-slate-400">Discover trending content blueprints. Enter a niche or keyword to see what's going viral right now.</p>
            </header>

            <form onSubmit={handleSearchTrends} className="flex gap-4 p-4 glass-panel rounded-2xl border-slate-700/50 mb-10">
              <div className="flex-1 relative">
                <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
                <input 
                  type="text" 
                  value={shortsSearch}
                  onChange={(e) => setShortsSearch(e.target.value)}
                  placeholder="e.g. 'Satisfying ASMR' or 'Productivity Hacks'..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:border-red-500 transition-all"
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="px-8 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-500/20"
              >
                {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Discover Trends'}
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading && Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-64 glass-panel rounded-2xl animate-pulse bg-slate-800/20"></div>
              ))}
              {!loading && shortsBlueprints.map((bp, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border-l-4 border-red-500 hover:border-red-400 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white">{bp.concept}</h3>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${
                      bp.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400' : 
                      bp.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' : 
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {bp.difficulty} Mode
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-1">Viral Trigger</p>
                      <p className="text-sm text-slate-300">{bp.viralTrigger}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-1">Visual Style</p>
                      <p className="text-sm text-slate-300 italic">"{bp.visualStyle}"</p>
                    </div>
                    <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                      <span className="text-xs font-bold text-red-500">EST. REACH: {bp.estimatedReach}</span>
                      <button className="text-slate-500 hover:text-white"><i className="fa-regular fa-bookmark"></i></button>
                    </div>
                  </div>
                </div>
              ))}
              {!loading && shortsBlueprints.length === 0 && (
                <div className="col-span-full p-12 text-center glass-panel rounded-3xl border-dashed border-slate-700">
                  <i className="fa-solid fa-bolt-lightning text-4xl text-slate-700 mb-4 block"></i>
                  <p className="text-slate-500">Search for a keyword above to see real-time trending blueprints.</p>
                </div>
              )}
            </div>
          </div>
        );

      case TabType.SIMILAR:
        return (
          <div className="space-y-8 animate-fadeIn">
             <header className="mb-10 max-w-2xl">
              <h2 className="text-3xl font-black mb-4 tracking-tight">Similar <span className="text-red-500">Channels</span></h2>
              <p className="text-slate-400">Discovering creators with audiences similar to <span className="text-white font-bold">{sourceChannelForSimilarity || 'your selected creator'}</span>.</p>
            </header>

            {similarChannels.length === 0 && !loading ? (
              <div className="p-20 text-center glass-panel rounded-3xl">
                <i className="fa-solid fa-people-arrows text-6xl text-slate-700 mb-6 block"></i>
                <p className="text-slate-500 mb-6">Click "Find Similar" on any channel card in the Explorer to see related creators.</p>
                <button onClick={() => setActiveTab(TabType.EXPLORER)} className="px-8 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-red-500/20">Browse Channels</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {loading && Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-[400px] glass-panel rounded-2xl animate-pulse bg-slate-800/20"></div>
                ))}
                {!loading && similarChannels.map((channel) => (
                  <ChannelCard 
                    key={channel.id} 
                    channel={channel} 
                    onFindSimilar={handleFindSimilar}
                  />
                ))}
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-10 pb-24 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm flex items-center gap-3">
              <i className="fa-solid fa-circle-exclamation"></i>
              <span>{error}</span>
            </div>
          )}
          {renderContent()}
        </div>
      </main>

      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => setActiveTab(TabType.EXPLORER)}
          className="group flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-6 py-4 rounded-full shadow-2xl shadow-red-500/40 transition-all hover:scale-105 active:scale-95"
        >
          <span className="font-bold hidden md:inline">Channel Explorer</span>
          <i className="fa-solid fa-magnifying-glass-chart text-xl"></i>
        </button>
      </div>
    </div>
  );
};

export default App;
