import { useState, useMemo } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, MapPin, Wifi, AlertTriangle, Clock, ChevronDown, X, SlidersHorizontal
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { opportunities, categoryColors, type Opportunity } from '../src/lib/data';

const categories = ['All', 'Education', 'Environment', 'Health', 'Food Security', 'Human Rights', 'Economic Empowerment', 'Disaster Relief', 'Technology', 'Youth Development'];
const urgencyColors = {
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',
};

type SortOption = 'match' | 'newest' | 'urgent';

function OpportunityCard({ opp, index }: { opp: Opportunity; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass rounded-2xl p-6 group hover:border-green-500/20 transition-all duration-300 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${opp.ngoColor} flex items-center justify-center text-white font-bold text-sm shadow-lg flex-shrink-0`}>
            {opp.ngoInitials}
          </div>
          <div>
            <h3 className="font-bold text-white text-sm group-hover:text-green-400 transition-colors line-clamp-1">{opp.title}</h3>
            <p className="text-gray-500 text-xs mt-0.5">{opp.ngo}</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border flex-shrink-0 ml-2 ${urgencyColors[opp.urgency]}`}>
          {opp.urgency === 'critical' ? '🔴' : opp.urgency === 'high' ? '🟠' : opp.urgency === 'medium' ? '🟡' : '🔵'} {opp.urgency}
        </span>
      </div>

      {/* Category & Location */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[opp.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
          {opp.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin className="w-3 h-3" /> {opp.location}
        </span>
        {opp.remote && (
          <span className="flex items-center gap-1 text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-1 rounded-full">
            <Wifi className="w-3 h-3" /> Remote
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-400 text-xs leading-relaxed mb-4 line-clamp-2 flex-1">{opp.description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {opp.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300">{skill}</span>
        ))}
        {opp.skills.length > 3 && (
          <span className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-500">+{opp.skills.length - 3}</span>
        )}
      </div>

      {/* Match Score */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-gray-400">AI Match Score</span>
          <span className={`font-bold ${opp.matchScore >= 90 ? 'text-green-400' : opp.matchScore >= 75 ? 'text-yellow-400' : 'text-gray-400'}`}>
            {opp.matchScore}%
          </span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${opp.matchScore}%` }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`h-full rounded-full ${opp.matchScore >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-400' : opp.matchScore >= 75 ? 'bg-gradient-to-r from-yellow-500 to-amber-400' : 'bg-gradient-to-r from-gray-500 to-gray-400'}`}
          />
        </div>
      </div>

      {/* Volunteers progress */}
      <div className="flex items-center justify-between text-xs text-gray-500 mb-5">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Deadline: {new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        <span>{opp.volunteers}/{opp.volunteersNeeded} volunteers</span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link href="/dashboard" className="flex-1 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold text-center hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-200">
          Quick Apply
        </Link>
        <Link href="/dashboard" className="px-4 py-2.5 rounded-xl glass text-gray-300 text-sm hover:text-white hover:bg-white/10 transition-all duration-200">
          Details
        </Link>
      </div>
    </motion.div>
  );
}

export default function Explore() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedUrgency, setSelectedUrgency] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('match');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    let result = [...opportunities];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(o =>
        o.title.toLowerCase().includes(q) ||
        o.ngo.toLowerCase().includes(q) ||
        o.skills.some(s => s.toLowerCase().includes(q)) ||
        o.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== 'All') result = result.filter(o => o.category === selectedCategory);
    if (remoteOnly) result = result.filter(o => o.remote);
    if (selectedUrgency !== 'All') result = result.filter(o => o.urgency === selectedUrgency.toLowerCase());
    if (sortBy === 'match') result.sort((a, b) => b.matchScore - a.matchScore);
    else if (sortBy === 'newest') result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    else if (sortBy === 'urgent') {
      const urgencyOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      result.sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]);
    }
    return result;
  }, [search, selectedCategory, remoteOnly, selectedUrgency, sortBy]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Explore Opportunities — VolunteerConnect</title>
        <meta name="description" content="Browse and filter volunteer opportunities matched to your skills." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        {/* Header */}
        <div className="bg-dark-800/80 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Discover</span>
              <h1 className="text-4xl font-black text-white mt-1 mb-2">Explore Opportunities</h1>
              <p className="text-gray-400">
                {opportunities.length} opportunities across {new Set(opportunities.map(o => o.category)).size} categories
              </p>
            </motion.div>

            {/* Search bar */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, skill, NGO, or category..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 outline-none focus:border-green-500/50 focus:bg-white/8 transition-all text-sm"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3.5 rounded-xl border text-sm font-medium transition-all ${showFilters ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'glass text-gray-300 hover:text-white'}`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
            </motion.div>

            {/* Filters panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 glass rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Category */}
                    <div>
                      <label className="text-xs text-gray-400 font-medium block mb-2">Category</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full bg-dark-700 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-green-500/50"
                      >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    {/* Urgency */}
                    <div>
                      <label className="text-xs text-gray-400 font-medium block mb-2">Urgency</label>
                      <select
                        value={selectedUrgency}
                        onChange={(e) => setSelectedUrgency(e.target.value)}
                        className="w-full bg-dark-700 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-green-500/50"
                      >
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(u => <option key={u} value={u}>{u}</option>)}
                      </select>
                    </div>
                    {/* Sort */}
                    <div>
                      <label className="text-xs text-gray-400 font-medium block mb-2">Sort By</label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="w-full bg-dark-700 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-green-500/50"
                      >
                        <option value="match">Best Match</option>
                        <option value="newest">Newest First</option>
                        <option value="urgent">Most Urgent</option>
                      </select>
                    </div>
                    {/* Remote toggle */}
                    <div>
                      <label className="text-xs text-gray-400 font-medium block mb-2">Work Type</label>
                      <button
                        onClick={() => setRemoteOnly(!remoteOnly)}
                        className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg border text-sm transition-all ${remoteOnly ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' : 'border-white/10 text-gray-400 hover:text-white'}`}
                      >
                        <Wifi className="w-4 h-4" />
                        {remoteOnly ? 'Remote Only ✓' : 'Show Remote Only'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Results */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Results count + sort */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-gray-400 text-sm">
              Showing <span className="text-white font-semibold">{Math.min(visibleCount, filtered.length)}</span> of{' '}
              <span className="text-white font-semibold">{filtered.length}</span> opportunities
            </p>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs hidden sm:block">Sort:</span>
              {(['match', 'newest', 'urgent'] as SortOption[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-all ${sortBy === s ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'text-gray-400 hover:text-white'}`}
                >
                  {s === 'match' ? 'Best Match' : s === 'newest' ? 'Newest' : 'Most Urgent'}
                </button>
              ))}
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`whitespace-nowrap text-xs px-4 py-2 rounded-full border transition-all flex-shrink-0 ${selectedCategory === c ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'border-white/10 text-gray-400 hover:text-white hover:border-white/20'}`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          {visible.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <AlertTriangle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No opportunities found</h3>
              <p className="text-gray-400">Try adjusting your filters or search terms</p>
              <button onClick={() => { setSearch(''); setSelectedCategory('All'); setRemoteOnly(false); setSelectedUrgency('All'); }} className="mt-4 px-6 py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm hover:bg-green-500 hover:text-white transition-all">
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {visible.map((opp, i) => (
                  <OpportunityCard key={opp.id} opp={opp} index={i} />
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Load more */}
          {visibleCount < filtered.length && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-10">
              <button
                onClick={() => setVisibleCount(v => v + 9)}
                className="px-8 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Load More ({filtered.length - visibleCount} remaining)
              </button>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
