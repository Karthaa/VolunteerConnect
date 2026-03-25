import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BarChart3, Clock, Send, Bookmark, Calendar, Trophy, Star,
  CheckCircle, XCircle, AlertCircle, TrendingUp, Zap, Target, Users
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { volunteerProfile, recentApplications, achievements, opportunities, events } from '../src/lib/data';

const navItems = [
  { icon: BarChart3, label: 'Overview', active: true },
  { icon: Send, label: 'Applications' },
  { icon: Bookmark, label: 'Saved' },
  { icon: Calendar, label: 'Schedule' },
  { icon: Trophy, label: 'Achievements' },
];

const statusConfig = {
  pending: { color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20', icon: AlertCircle },
  accepted: { color: 'text-green-400 bg-green-500/10 border-green-500/20', icon: CheckCircle },
  rejected: { color: 'text-red-400 bg-red-500/10 border-red-500/20', icon: XCircle },
  completed: { color: 'text-blue-400 bg-blue-500/10 border-blue-500/20', icon: CheckCircle },
};

export default function Dashboard() {
  const upcomingEvents = events.slice(0, 3);
  const recommendedOpps = opportunities.filter(o => o.matchScore >= 90).slice(0, 3);
  const earnedAchievements = achievements.filter(a => a.earned);
  const impactPercentage = Math.round((volunteerProfile.impactScore / 1000) * 100);

  return (
    <>
      <Head>
        <title>Dashboard — VolunteerConnect</title>
        <meta name="description" content="Your volunteer dashboard - track impact, applications, and achievements." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-6">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:flex flex-col w-56 flex-shrink-0"
            >
              {/* Profile mini */}
              <div className="glass rounded-2xl p-4 mb-4 text-center">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${volunteerProfile.avatarColor} flex items-center justify-center text-white text-xl font-bold mb-3`}>
                  {volunteerProfile.avatar}
                </div>
                <p className="text-white font-semibold text-sm">{volunteerProfile.name}</p>
                <p className="text-gray-500 text-xs mt-0.5">{volunteerProfile.location}</p>
                <div className="mt-3 flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3 text-green-400" />
                  <span className="text-green-400 text-xs font-bold">{volunteerProfile.impactScore} Impact Score</span>
                </div>
              </div>

              {/* Nav */}
              <nav className="glass rounded-2xl p-2 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.aside>

            {/* Main */}
            <div className="flex-1 min-w-0 space-y-6">
              {/* Welcome */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-black text-white">Welcome back, {volunteerProfile.name.split(' ')[0]}! 👋</h1>
                  <p className="text-gray-400 text-sm mt-1">Here&apos;s your impact overview for this month</p>
                </div>
                <Link href="/explore" className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-semibold hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/25 transition-all hover:scale-105">
                  Find Opportunities
                </Link>
              </motion.div>

              {/* Stats cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Impact Score', value: volunteerProfile.impactScore.toLocaleString(), icon: Zap, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', change: '+47 this month' },
                  { label: 'Hours Volunteered', value: volunteerProfile.hoursVolunteered, icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', change: '+12 this month' },
                  { label: 'Applications', value: volunteerProfile.applicationsCount, icon: Send, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', change: '3 pending' },
                  { label: 'Connections', value: volunteerProfile.connectionsCount, icon: Users, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', change: '+8 this week' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className={`glass rounded-2xl p-5 border ${stat.border} group`}
                  >
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{stat.label}</div>
                    <div className="text-gray-500 text-xs mt-1.5 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-green-500" /> {stat.change}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Two-column row */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Impact Score Visual */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold">Impact Score</h2>
                    <Target className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex items-center gap-6">
                    {/* Circular progress */}
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <motion.circle
                          cx="48" cy="48" r="38" fill="none"
                          stroke="url(#greenGrad)" strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 38}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 38 * (1 - impactPercentage / 100) }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                        />
                        <defs>
                          <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#22c55e" />
                            <stop offset="100%" stopColor="#10b981" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-green-400 font-black text-lg">{impactPercentage}%</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-3xl font-black text-white mb-1">{volunteerProfile.impactScore}</p>
                      <p className="text-gray-400 text-sm mb-3">out of 1,000 max</p>
                      <div className="space-y-2">
                        {[
                          { label: 'Skills Diversity', val: 85 },
                          { label: 'Hours Contributed', val: 70 },
                          { label: 'Impact Reach', val: 92 },
                        ].map(item => (
                          <div key={item.label}>
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                              <span>{item.label}</span><span>{item.val}%</span>
                            </div>
                            <div className="h-1 bg-white/10 rounded-full">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${item.val}%` }} transition={{ duration: 1, delay: 0.5 }} className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Achievements */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold">Achievements</h2>
                    <span className="text-xs text-gray-400">{earnedAchievements.length}/{achievements.length} earned</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {achievements.map((ach) => (
                      <motion.div
                        key={ach.id}
                        whileHover={{ scale: 1.1 }}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all ${ach.earned ? 'glass-strong' : 'opacity-30 glass'}`}
                        title={ach.title}
                      >
                        <span className="text-2xl">{ach.icon}</span>
                        <span className="text-[10px] text-gray-400 text-center leading-tight line-clamp-1">{ach.title}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Recent Applications */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-bold">Recent Applications</h2>
                  <Link href="/explore" className="text-green-400 text-sm hover:text-green-300 transition-colors">View all</Link>
                </div>
                <div className="space-y-3">
                  {recentApplications.map((app) => {
                    const config = statusConfig[app.status];
                    const StatusIcon = config.icon;
                    return (
                      <div key={app.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-all group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {app.ngo.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium group-hover:text-green-400 transition-colors">{app.opportunityTitle}</p>
                            <p className="text-gray-500 text-xs mt-0.5">{app.ngo} • Applied {new Date(app.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-500 hidden sm:block">{app.matchScore}% match</span>
                          <span className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border font-medium ${config.color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Two bottom columns */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recommended */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold">Recommended for You</h2>
                    <Zap className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="space-y-3">
                    {recommendedOpps.map((opp) => (
                      <Link key={opp.id} href="/explore" className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 hover:border-green-500/20 transition-all group">
                        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${opp.ngoColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {opp.ngoInitials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-medium group-hover:text-green-400 transition-colors truncate">{opp.title}</p>
                          <p className="text-gray-500 text-xs truncate">{opp.ngo}</p>
                        </div>
                        <span className="text-green-400 font-bold text-xs flex-shrink-0">{opp.matchScore}%</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {/* Upcoming Events */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold">Upcoming Events</h2>
                    <Link href="/events" className="text-green-400 text-sm hover:text-green-300 transition-colors">See all</Link>
                  </div>
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-all">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex flex-col items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-bold">{new Date(event.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</span>
                          <span className="text-white text-lg font-black leading-none">{new Date(event.date).getDate()}</span>
                        </div>
                        <div>
                          <p className="text-white text-xs font-medium">{event.title}</p>
                          <p className="text-gray-500 text-xs mt-0.5">{event.time} • {event.remote ? 'Remote' : event.location}</p>
                          <p className="text-gray-600 text-xs mt-0.5">{event.attendees.toLocaleString()} attending</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
