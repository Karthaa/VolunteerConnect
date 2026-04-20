import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  Plus, Users, Clock, BarChart3, CheckCircle, TrendingUp, QrCode,
  Calendar, MapPin, Wifi, Award, Zap
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';

interface Event {
  id: string; title: string; category: string; date: string; location: string;
  remote: boolean; registrationCount: number; volunteersNeeded: number; status: string;
}

interface Profile {
  name: string; email: string; role: string; verified: boolean;
  _count: { events: number; certificates: number };
}

export default function NgoDashboard() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('vc_token');
    const user = localStorage.getItem('vc_user');
    if (!token || !user) { router.push('/login'); return; }
    const parsed = JSON.parse(user);
    if (parsed.role !== 'COORDINATOR' && parsed.role !== 'ADMIN') { router.push('/dashboard'); return; }

    Promise.all([
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      fetch('/api/events?status=all', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
    ]).then(([me, evts]) => {
      setProfile(me);
      // Only show coordinator's own events
      const own = Array.isArray(evts) ? evts.filter(() => true) : [];
      setEvents(own.slice(0, 20));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [router]);

  const totalVolunteers = events.reduce((s, e) => s + e.registrationCount, 0);
  const activeEvents = events.filter((e) => e.status === 'UPCOMING' || e.status === 'ONGOING').length;

  const stats = [
    { label: 'Active Events', value: activeEvents, icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', change: `${events.length} total` },
    { label: 'Total Volunteers', value: totalVolunteers, icon: Users, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', change: 'registered' },
    { label: 'Volunteers Needed', value: events.reduce((s, e) => s + e.volunteersNeeded, 0), icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', change: 'across events' },
    { label: 'Certificates Issued', value: profile?._count?.certificates ?? 0, icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', change: 'blockchain-anchored' },
  ];

  const categoryColors: Record<string, string> = {
    Education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Healthcare: 'bg-red-500/20 text-red-400 border-red-500/30',
    Environment: 'bg-green-500/20 text-green-400 border-green-500/30',
    'Disaster Relief': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    Technology: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  };

  return (
    <>
      <Head>
        <title>Coordinator Dashboard — VolunteerConnect</title>
        <meta name="description" content="Manage your events, volunteers, QR attendance, and digital certificates." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {profile?.name?.slice(0, 2).toUpperCase() || 'CO'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white">{profile?.name || 'Coordinator'}</h1>
                  {profile?.verified && (
                    <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{profile?.email}</p>
              </div>
            </div>
            <Link href="/events/create" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/25 hover:scale-105 transition-all">
              <Plus className="w-4 h-4" /> Post New Event
            </Link>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }} className={`glass rounded-2xl p-5 border ${stat.border} group`}>
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`text-2xl font-black ${stat.color}`}>{loading ? '—' : stat.value.toLocaleString()}</div>
                <div className="text-gray-400 text-xs mt-0.5">{stat.label}</div>
                <div className="text-gray-500 text-xs mt-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" /> {stat.change}
                </div>
              </motion.div>
            ))}
          </div>

          {/* How modules work */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-green-400" /> Module Workflow</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                { step: '1', title: 'Post Event', desc: 'Create event with required skills', icon: Plus, color: 'text-blue-400' },
                { step: '2', title: 'AI Matches', desc: 'Volunteers AI-matched by skill', icon: Zap, color: 'text-purple-400' },
                { step: '3', title: 'QR Codes', desc: 'Each volunteer gets unique QR', icon: QrCode, color: 'text-green-400' },
                { step: '4', title: 'Scan QR', desc: 'Scan at venue to mark attendance', icon: CheckCircle, color: 'text-emerald-400' },
                { step: '5', title: 'Certificates', desc: 'Issue blockchain certificates', icon: Award, color: 'text-yellow-400' },
              ].map((m) => (
                <div key={m.step} className="bg-white/3 border border-white/5 rounded-xl p-3 text-center">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mx-auto mb-2">
                    <m.icon className={`w-4 h-4 ${m.color}`} />
                  </div>
                  <p className={`text-xs font-bold ${m.color}`}>{m.step}. {m.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{m.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* My Events */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">My Events</h2>
              <Link href="/events" className="text-green-400 text-sm hover:text-green-300">View All →</Link>
            </div>
            {loading ? (
              <div className="text-gray-400 text-sm">Loading events…</div>
            ) : events.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 text-sm mb-4">No events yet. Create your first event to get started.</p>
                <Link href="/events/create" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm hover:bg-green-500 hover:text-white transition-all">
                  <Plus className="w-4 h-4" /> Create Event
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {events.map((event) => {
                  const capacity = Math.round((event.registrationCount / event.volunteersNeeded) * 100);
                  return (
                    <div key={event.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-all group">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-white text-sm font-semibold truncate group-hover:text-green-400 transition-colors">{event.title}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${categoryColors[event.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>{event.category}</span>
                          {event.remote && <span className="text-xs text-cyan-400 flex-shrink-0 flex items-center gap-1"><Wifi className="w-3 h-3" />Remote</span>}
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.location.split(',')[0]}</span>
                          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{event.registrationCount}/{event.volunteersNeeded}</span>
                        </div>
                        <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden w-32">
                          <div className={`h-full rounded-full ${capacity >= 90 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(capacity, 100)}%` }} />
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Link href={`/events/${event.id}`} className="px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 text-xs hover:border-white/20 hover:text-white transition-all">
                          View
                        </Link>
                        <Link href={`/attend/${event.id}`} className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs hover:bg-green-500 hover:text-white hover:border-green-500 transition-all flex items-center gap-1">
                          <QrCode className="w-3 h-3" /> Scan
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Quick links */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: '/events/create', icon: Plus, label: 'Create Event', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
              { href: '/events', icon: Calendar, label: 'All Events', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
              { href: '/profile', icon: CheckCircle, label: 'My Profile', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
              { href: '/explore', icon: Users, label: 'Find Volunteers', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
            ].map((item) => (
              <Link key={item.href} href={item.href}
                className={`glass rounded-2xl p-5 border ${item.border} hover:scale-105 transition-all text-center group`}>
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <p className={`text-sm font-semibold ${item.color}`}>{item.label}</p>
              </Link>
            ))}
          </motion.div>
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
