import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import {
  BarChart3, Clock, Calendar, Trophy, CheckCircle, TrendingUp,
  Zap, Users, Award, QrCode, Star, MapPin, Wifi, Shield
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';

interface Registration {
  id: string; matchScore: number; status: string; createdAt: string;
  event: { id: string; title: string; category: string; date: string; location: string; remote: boolean; };
}

interface Profile {
  id: string; name: string; email: string; role: string;
  skills: string[]; location: string; bio: string; verified: boolean;
  trustScore: number;
  _count: { events: number; certificates: number };
}

export default function Dashboard() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('vc_token');
    if (!token) { router.push('/login'); return; }

    // Fetch profile + events from API
    fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((me) => {
        setProfile(me);
        // Also fetch events to find registrations (client-side approach)
        return fetch('/api/events?status=all').then((r) => r.json()).then((evts) => {
          if (Array.isArray(evts)) {
            // For each event, check if user is registered by fetching event detail
            // But that's N+1. For demo we'll show events with user's auth token
            const eventFetches = evts.slice(0, 10).map((e: { id: string }) =>
              fetch(`/api/events/${e.id}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json())
            );
            Promise.all(eventFetches).then((details) => {
              const regs: Registration[] = details
                .filter((d) => d.userRegistration)
                .map((d) => ({
                  id: d.id,
                  matchScore: 0,
                  status: d.userRegistration.status,
                  createdAt: d.userRegistration.createdAt,
                  event: { id: d.id, title: d.title, category: d.category, date: d.date, location: d.location, remote: d.remote },
                }));
              setRegistrations(regs);
              setLoading(false);
            });
          } else { setLoading(false); }
        });
      })
      .catch(() => setLoading(false));
  }, [router]);

  const attended = registrations.filter((r) => r.status === 'ATTENDED' || r.status === 'COMPLETED').length;
  const pending = registrations.filter((r) => r.status === 'PENDING' || r.status === 'ACCEPTED').length;

  const stats = [
    { label: 'Events Joined', value: registrations.length, icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { label: 'Attended', value: attended, icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { label: 'Trust Score', value: profile?.trustScore ?? 0, icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
    { label: 'Certificates', value: profile?._count?.certificates ?? 0, icon: Award, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  ];

  const categoryColors: Record<string, string> = {
    Education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Healthcare: 'bg-red-500/20 text-red-400 border-red-500/30',
    Environment: 'bg-green-500/20 text-green-400 border-green-500/30',
    'Disaster Relief': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    Technology: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  };

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    ACCEPTED: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    ATTENDED: 'bg-green-500/20 text-green-400 border-green-500/30',
    COMPLETED: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    REJECTED: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  return (
    <>
      <Head>
        <title>Dashboard — VolunteerConnect</title>
        <meta name="description" content="Your volunteer dashboard — track events, QR codes, and certificates." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {profile?.name?.slice(0, 2).toUpperCase() || 'VC'}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-black text-white">{profile?.name || 'Volunteer'}</h1>
                  {profile?.verified && (
                    <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      <Shield className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{profile?.email} {profile?.location ? `· ${profile.location}` : ''}</p>
              </div>
            </div>
            <Link href="/events" className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/25 hover:scale-105 transition-all">
              <Zap className="w-4 h-4" /> Find Events
            </Link>
          </motion.div>

          {/* Skills */}
          {profile?.skills && profile.skills.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
              className="glass rounded-2xl p-4 flex flex-wrap items-center gap-3">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Your Skills</span>
              {profile.skills.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">{s}</span>
              ))}
            </motion.div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }} className={`glass rounded-2xl p-5 border ${stat.border} group`}>
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`text-2xl font-black ${stat.color}`}>{loading ? '—' : stat.value}</div>
                <div className="text-gray-400 text-xs mt-0.5">{stat.label}</div>
                <div className="text-gray-500 text-xs mt-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  {stat.label === 'Trust Score' ? `/${100} max` : stat.label === 'Events Joined' ? `${pending} pending` : 'lifetime'}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Registrations */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">My Registrations</h2>
              <Link href="/events" className="text-green-400 text-sm hover:text-green-300">Browse Events →</Link>
            </div>
            {loading ? (
              <div className="text-gray-400 text-sm">Loading…</div>
            ) : registrations.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-400 text-sm mb-4">You haven't registered for any events yet.</p>
                <Link href="/events" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-sm hover:bg-green-500 hover:text-white transition-all">
                  <Zap className="w-4 h-4" /> Find Events Now
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {registrations.map((reg) => (
                  <div key={reg.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-all group">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-white text-sm font-semibold truncate group-hover:text-green-400 transition-colors">{reg.event.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${categoryColors[reg.event.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                          {reg.event.category}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${statusColors[reg.status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                          {reg.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(reg.event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
                        <span className="flex items-center gap-1">
                          {reg.event.remote ? <Wifi className="w-3 h-3 text-cyan-400" /> : <MapPin className="w-3 h-3" />}
                          {reg.event.location.split(',')[0]}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Link href={`/events/${reg.event.id}`} className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs hover:bg-green-500 hover:text-white hover:border-green-500 transition-all flex items-center gap-1">
                        <QrCode className="w-3 h-3" /> QR
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Quick links */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: '/events', icon: Calendar, label: 'Find Events', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
              { href: '/explore', icon: Users, label: 'Explore Opportunities', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
              { href: '/profile', icon: Trophy, label: 'My Profile', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
              { href: '/profile', icon: Award, label: 'My Certificates', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
            ].map((item) => (
              <Link key={item.href + item.label} href={item.href}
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
