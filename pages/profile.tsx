import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin, Globe, CheckCircle, Edit3, Award, Clock, Users,
  Zap, Star, Calendar, ExternalLink
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { volunteerProfile, recentApplications, achievements, categoryColors } from '../src/lib/data';

const volunteerHistory = [
  { id: 1, title: 'AI Literacy Workshop Facilitator', ngo: 'TechForGood Foundation', category: 'Education', date: '2025-01-15', duration: '3 months', hours: 48, impact: 'Taught 120+ students AI fundamentals', color: 'from-blue-500 to-cyan-500', initials: 'TF' },
  { id: 2, title: 'Full Stack Developer', ngo: 'Code for All', category: 'Education', date: '2024-09-01', duration: '6 months', hours: 96, impact: 'Built learning platform serving 2K+ users', color: 'from-indigo-500 to-blue-500', initials: 'CA' },
  { id: 3, title: 'Climate Data Analyst', ngo: 'Green Earth Alliance', category: 'Environment', date: '2024-03-15', duration: '4 months', hours: 64, impact: 'Analyzed 5TB of climate data for conservation', color: 'from-green-500 to-emerald-500', initials: 'GE' },
  { id: 4, title: 'UX Design Consultant', ngo: 'Inclusive World', category: 'Disability Rights', date: '2023-10-01', duration: '2 months', hours: 26, impact: 'Improved accessibility for 10K+ users', color: 'from-sky-500 to-indigo-500', initials: 'IW' },
];

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const impactPercentage = Math.round((volunteerProfile.impactScore / 1000) * 100);

  return (
    <>
      <Head>
        <title>Profile — VolunteerConnect</title>
        <meta name="description" content="Your volunteer profile, skills, impact history, and achievements." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        {/* Profile Header Banner */}
        <div className="relative bg-gradient-to-r from-dark-800 to-dark-700 border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #22c55e, transparent 50%), radial-gradient(circle at 80% 50%, #6366f1, transparent 50%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Avatar */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative flex-shrink-0"
              >
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${volunteerProfile.avatarColor} flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-green-500/20`}>
                  {volunteerProfile.avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-400 border-2 border-dark-800 flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-dark-900" />
                </div>
              </motion.div>

              {/* Info */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-black text-white">{volunteerProfile.name}</h1>
                  {volunteerProfile.verified && (
                    <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" /> Verified Volunteer
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm mb-3 max-w-xl">{volunteerProfile.bio}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {volunteerProfile.location}</span>
                  <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> {volunteerProfile.languages.join(', ')}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined {new Date(volunteerProfile.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              </motion.div>

              {/* Edit button */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all ${isEditing ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'glass text-gray-300 hover:text-white hover:bg-white/10'}`}
                >
                  <Edit3 className="w-4 h-4" />
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="space-y-6">
              {/* Impact Score */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-bold">Impact Score</h2>
                  <Zap className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="relative w-28 h-28 mb-4">
                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
                      <circle cx="56" cy="56" r="46" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                      <motion.circle
                        cx="56" cy="56" r="46" fill="none"
                        stroke="url(#profileGreenGrad)" strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 46}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 46 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 46 * (1 - impactPercentage / 100) }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                      />
                      <defs>
                        <linearGradient id="profileGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22c55e" /><stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-black text-green-400">{volunteerProfile.impactScore}</span>
                      <span className="text-gray-500 text-xs">/ 1000</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {[
                      { label: 'Hours', value: volunteerProfile.hoursVolunteered, icon: Clock, color: 'text-blue-400' },
                      { label: 'Projects', value: recentApplications.filter(a => a.status === 'completed').length, icon: CheckCircle, color: 'text-green-400' },
                      { label: 'Applications', value: volunteerProfile.applicationsCount, icon: ExternalLink, color: 'text-purple-400' },
                      { label: 'Connections', value: volunteerProfile.connectionsCount, icon: Users, color: 'text-amber-400' },
                    ].map(s => (
                      <div key={s.label} className="bg-white/3 rounded-xl p-3 text-center">
                        <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-1`} />
                        <div className={`text-lg font-black ${s.color}`}>{s.value}</div>
                        <div className="text-gray-500 text-xs">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Skills */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-bold">Skills</h2>
                  {isEditing && <button className="text-xs text-green-400 hover:text-green-300">+ Add skill</button>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {volunteerProfile.skills.map((skill) => (
                    <span key={skill} className="text-xs px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <h2 className="text-white font-bold">Achievements</h2>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {achievements.map((ach) => (
                    <motion.div
                      key={ach.id}
                      whileHover={ach.earned ? { scale: 1.1 } : {}}
                      className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${ach.earned ? 'glass-strong cursor-default' : 'opacity-25 glass'}`}
                      title={ach.earned ? `${ach.title}: ${ach.description}` : `Locked: ${ach.description}`}
                    >
                      <span className="text-xl">{ach.icon}</span>
                      <span className="text-[9px] text-gray-400 text-center leading-tight">{ach.title}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio edit */}
              {isEditing && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 border border-green-500/20">
                  <h2 className="text-white font-bold mb-4">Edit Profile</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Bio</label>
                      <textarea defaultValue={volunteerProfile.bio} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm outline-none focus:border-green-500/50 resize-none h-20" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">Location</label>
                        <input defaultValue={volunteerProfile.location} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-green-500/50" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 block mb-1">Email</label>
                        <input defaultValue={volunteerProfile.email} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-green-500/50" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Volunteer History Timeline */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-bold">Volunteer History</h2>
                  <span className="text-gray-500 text-sm">{volunteerHistory.length} projects</span>
                </div>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-green-500 via-green-500/50 to-transparent" />
                  <div className="space-y-6">
                    {volunteerHistory.map((item, i) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 + 0.2 }}
                        className="flex gap-4 group"
                      >
                        {/* Timeline dot */}
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg z-10`}>
                          {item.initials}
                        </div>
                        <div className="flex-1 min-w-0 pb-2">
                          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                            <div>
                              <h3 className="text-white font-semibold text-sm group-hover:text-green-400 transition-colors">{item.title}</h3>
                              <p className="text-gray-500 text-xs">{item.ngo}</p>
                            </div>
                            <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 ${categoryColors[item.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                              {item.category}
                            </span>
                          </div>
                          <p className="text-green-400 text-xs mb-2 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> {item.impact}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.hours} hours</span>
                            <span>{item.duration}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Recent Applications */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white font-bold">Recent Applications</h2>
                  <Link href="/explore" className="text-green-400 text-sm hover:text-green-300 transition-colors">Find more</Link>
                </div>
                <div className="space-y-3">
                  {recentApplications.map((app) => {
                    const statusColors = {
                      pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
                      accepted: 'text-green-400 bg-green-500/10 border-green-500/20',
                      rejected: 'text-red-400 bg-red-500/10 border-red-500/20',
                      completed: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                    };
                    return (
                      <div key={app.id} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-all">
                        <div>
                          <p className="text-white text-sm font-medium">{app.opportunityTitle}</p>
                          <p className="text-gray-500 text-xs mt-0.5">{app.ngo} · {new Date(app.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-500 hidden sm:block">{app.matchScore}%</span>
                          <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${statusColors[app.status]}`}>
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
