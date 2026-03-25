import { useState } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Wifi, Calendar, Users, Filter, X, Star } from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { events, categoryColors } from '../src/lib/data';

const eventCategories = ['All', 'Conference', 'Hackathon', 'Community Service', 'Workshop', 'Webinar', 'Gala', 'Fair', 'Competition', 'Awareness'];

const eventImageGradients: Record<string, string> = {
  summit: 'from-blue-600 to-purple-600',
  hackathon: 'from-green-600 to-teal-600',
  cleanup: 'from-emerald-600 to-green-500',
  workshop: 'from-orange-500 to-amber-500',
  walk: 'from-pink-500 to-rose-500',
  fair: 'from-cyan-500 to-blue-500',
  community: 'from-red-500 to-orange-500',
  webinar: 'from-violet-600 to-indigo-600',
  youth: 'from-yellow-500 to-orange-500',
  gala: 'from-purple-600 to-pink-600',
  ocean: 'from-blue-500 to-cyan-600',
  digital: 'from-slate-500 to-blue-600',
};

export default function Events() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);

  const featuredEvents = events.filter(e => e.featured);
  const filtered = events.filter(e => {
    const q = search.toLowerCase();
    const matchesSearch = !search || e.title.toLowerCase().includes(q) || e.ngo.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    const matchesRemote = !remoteOnly || e.remote;
    return matchesSearch && matchesCategory && matchesRemote;
  });

  return (
    <>
      <Head>
        <title>Events — VolunteerConnect</title>
        <meta name="description" content="Upcoming volunteer events, hackathons, workshops, and conferences." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        {/* Hero */}
        <div className="relative bg-dark-800/80 border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #22c55e, transparent 60%), radial-gradient(circle at 70% 50%, #6366f1, transparent 60%)' }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Connect in Person & Online</span>
              <h1 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Upcoming Events</h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Join hackathons, workshops, conferences, and community events that amplify your impact
              </p>
            </motion.div>
            {/* Search */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 max-w-2xl mx-auto flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events, organizations..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 outline-none focus:border-green-500/50 transition-all text-sm"
                />
                {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>}
              </div>
              <button
                onClick={() => setRemoteOnly(!remoteOnly)}
                className={`flex items-center gap-2 px-4 py-3.5 rounded-xl border text-sm font-medium transition-all ${remoteOnly ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' : 'glass text-gray-300 hover:text-white'}`}
              >
                <Wifi className="w-4 h-4" /> Remote
              </button>
            </motion.div>
            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 flex justify-center gap-8 text-center">
              {[
                { value: events.length, label: 'Events' },
                { value: events.reduce((s, e) => s + e.attendees, 0).toLocaleString(), label: 'Registered' },
                { value: featuredEvents.length, label: 'Featured' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-gray-400 text-xs">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Featured Events */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <h2 className="text-xl font-bold text-white">Featured Events</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass rounded-2xl overflow-hidden group cursor-pointer hover:border-green-500/20 transition-all duration-300"
                >
                  {/* Image placeholder */}
                  <div className={`h-28 bg-gradient-to-br ${eventImageGradients[event.image] || 'from-gray-600 to-gray-700'} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[event.category] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'}`}>
                        {event.category}
                      </span>
                    </div>
                    {event.featured && (
                      <div className="absolute top-3 right-3">
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400">
                          <Star className="w-3 h-3 fill-yellow-400" /> Featured
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs">
                      <Calendar className="w-3 h-3" />
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold text-sm group-hover:text-green-400 transition-colors mb-1 line-clamp-2">{event.title}</h3>
                    <p className="text-gray-500 text-xs mb-3">{event.ngo}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        {event.remote ? <Wifi className="w-3 h-3 text-cyan-400" /> : <MapPin className="w-3 h-3" />}
                        {event.remote ? 'Remote' : event.location.split(',')[0]}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Users className="w-3 h-3" /> {event.attendees.toLocaleString()}
                      </div>
                    </div>
                    <button className="mt-3 w-full py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold hover:bg-green-500 hover:text-white hover:border-green-500 transition-all">
                      Register Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
            {eventCategories.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`whitespace-nowrap text-xs px-4 py-2 rounded-full border transition-all flex-shrink-0 ${selectedCategory === c ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'border-white/10 text-gray-400 hover:text-white hover:border-white/20'}`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* All Events Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">All Events</h2>
              <p className="text-gray-500 text-sm">{filtered.length} events</p>
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400">No events match your filters</p>
                <button onClick={() => { setSearch(''); setSelectedCategory('All'); setRemoteOnly(false); }} className="mt-4 px-6 py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm hover:bg-green-500 hover:text-white transition-all">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {filtered.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="glass rounded-2xl overflow-hidden group hover:border-green-500/20 transition-all duration-300"
                    >
                      <div className={`h-20 bg-gradient-to-br ${eventImageGradients[event.image] || 'from-gray-600 to-gray-700'} relative`}>
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute top-3 left-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${categoryColors[event.category] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'}`}>{event.category}</span>
                        </div>
                        {event.remote && (
                          <div className="absolute bottom-3 right-3">
                            <span className="flex items-center gap-1 text-xs text-cyan-300"><Wifi className="w-3 h-3" /> Remote</span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-white font-bold text-sm group-hover:text-green-400 transition-colors line-clamp-2 flex-1">{event.title}</h3>
                        </div>
                        <p className="text-gray-500 text-xs mb-3">{event.ngo}</p>
                        <p className="text-gray-400 text-xs line-clamp-2 mb-4">{event.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {event.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-gray-400">{tag}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {event.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {event.attendees.toLocaleString()}/{event.maxAttendees.toLocaleString()}
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                              transition={{ duration: 0.8 }}
                              className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                            />
                          </div>
                          <p className="text-gray-600 text-xs mt-1">{Math.round((event.attendees / event.maxAttendees) * 100)}% capacity</p>
                        </div>
                        <button className="w-full py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-200">
                          Register
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
