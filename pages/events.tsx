import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Wifi, Calendar, Users, X, Plus } from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';

interface Event {
  id: string; title: string; category: string; date: string; time: string;
  location: string; remote: boolean; registrationCount: number; volunteersNeeded: number;
  description: string; tags: string[]; status: string;
  coordinator: { id: string; name: string };
}

const categoryColors: Record<string, string> = {
  Education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Healthcare: 'bg-red-500/20 text-red-400 border-red-500/30',
  Environment: 'bg-green-500/20 text-green-400 border-green-500/30',
  'Disaster Relief': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Technology: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Community: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  'Youth Development': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

const categoryGradients: Record<string, string> = {
  Education: 'from-blue-600 to-indigo-600',
  Healthcare: 'from-red-500 to-rose-600',
  Environment: 'from-green-500 to-emerald-600',
  'Disaster Relief': 'from-orange-500 to-amber-600',
  Technology: 'from-purple-600 to-violet-600',
  Community: 'from-teal-500 to-cyan-600',
  'Youth Development': 'from-pink-500 to-rose-500',
};

const EVENT_CATEGORIES = ['All', 'Education', 'Healthcare', 'Environment', 'Disaster Relief', 'Technology', 'Community', 'Youth Development'];

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('vc_user');
    if (user) { try { setUserRole(JSON.parse(user).role); } catch {} }
    fetch('/api/events?status=all')
      .then((r) => r.json())
      .then((data) => { setEvents(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = events.filter((e) => {
    const q = search.toLowerCase();
    const matchesSearch = !search || e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q) || e.location.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    const matchesRemote = !remoteOnly || e.remote;
    return matchesSearch && matchesCategory && matchesRemote;
  });

  return (
    <>
      <Head>
        <title>Events — VolunteerConnect</title>
        <meta name="description" content="Upcoming volunteer events, workshops, and community drives." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="relative bg-dark-800/80 border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #22c55e, transparent 60%), radial-gradient(circle at 70% 50%, #6366f1, transparent 60%)' }} />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Connect in Person & Online</span>
              <h1 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Upcoming Events</h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                AI matches your skills to the opportunities where you can make the most impact
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 max-w-2xl mx-auto flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events, categories, locations…"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 outline-none focus:border-green-500/50 transition-all text-sm" />
                {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>}
              </div>
              <button onClick={() => setRemoteOnly(!remoteOnly)}
                className={`flex items-center gap-2 px-4 py-3.5 rounded-xl border text-sm font-medium transition-all ${remoteOnly ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' : 'glass text-gray-300 hover:text-white'}`}>
                <Wifi className="w-4 h-4" /> Remote
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 flex justify-center gap-8 text-center">
              {[
                { value: events.length, label: 'Events' },
                { value: events.reduce((s, e) => s + e.registrationCount, 0).toLocaleString(), label: 'Registered' },
                { value: events.filter((e) => e.remote).length, label: 'Remote' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black gradient-text">{s.value}</div>
                  <div className="text-gray-400 text-xs">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {(userRole === 'COORDINATOR' || userRole === 'ADMIN') && (
            <div className="mb-6">
              <Link href="/events/create" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-400 transition-all">
                <Plus className="w-4 h-4" /> Post New Event
              </Link>
            </div>
          )}

          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
            {EVENT_CATEGORIES.map((c) => (
              <button key={c} onClick={() => setSelectedCategory(c)}
                className={`whitespace-nowrap text-xs px-4 py-2 rounded-full border transition-all flex-shrink-0 ${selectedCategory === c ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'border-white/10 text-gray-400 hover:text-white hover:border-white/20'}`}>
                {c}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">All Events</h2>
              <p className="text-gray-500 text-sm">{filtered.length} events</p>
            </div>

            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="glass rounded-2xl overflow-hidden animate-pulse">
                    <div className="h-20 bg-white/5" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-white/5 rounded" />
                      <div className="h-3 bg-white/5 rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400">No events match your filters</p>
                <button onClick={() => { setSearch(''); setSelectedCategory('All'); setRemoteOnly(false); }}
                  className="mt-4 px-6 py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm hover:bg-green-500 hover:text-white transition-all">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {filtered.map((event, i) => {
                    const capacity = Math.round((event.registrationCount / event.volunteersNeeded) * 100);
                    return (
                      <motion.div key={event.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}
                        className="glass rounded-2xl overflow-hidden group hover:border-green-500/20 transition-all duration-300">
                        <div className={`h-20 bg-gradient-to-br ${categoryGradients[event.category] || 'from-gray-600 to-gray-700'} relative`}>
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
                          <h3 className="text-white font-bold text-sm group-hover:text-green-400 transition-colors line-clamp-2 mb-1">{event.title}</h3>
                          <p className="text-gray-500 text-xs mb-3">{event.coordinator?.name}</p>
                          <p className="text-gray-400 text-xs line-clamp-2 mb-3">{event.description}</p>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {event.tags?.slice(0, 3).map((tag) => (
                              <span key={tag} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-gray-400">#{tag}</span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} · {event.time}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {event.registrationCount}/{event.volunteersNeeded}
                            </div>
                          </div>
                          <div className="mb-3">
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(capacity, 100)}%` }} transition={{ duration: 0.8 }}
                                className={`h-full rounded-full ${capacity >= 90 ? 'bg-red-500' : 'bg-gradient-to-r from-green-500 to-emerald-400'}`} />
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <p className="text-gray-600 text-xs">{capacity}% capacity</p>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                {event.remote ? <Wifi className="w-3 h-3 text-cyan-400" /> : <MapPin className="w-3 h-3" />}
                                <span className="truncate max-w-[100px]">{event.location.split(',')[0]}</span>
                              </div>
                            </div>
                          </div>
                          <Link href={`/events/${event.id}`}
                            className="block w-full py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-200 text-center">
                            View & Register
                          </Link>
                          {(userRole === 'COORDINATOR' || userRole === 'ADMIN') && (
                            <Link href={`/attend/${event.id}`}
                              className="block w-full mt-2 py-2 rounded-xl border border-white/10 text-gray-400 text-xs font-medium hover:border-white/20 hover:text-white transition-all text-center">
                              📱 Scan Attendance
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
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
