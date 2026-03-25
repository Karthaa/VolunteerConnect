import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus, Users, Send, Clock, BarChart3, CheckCircle, AlertCircle,
  TrendingUp, Eye, Edit, Trash2, Building2
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { opportunities, categoryColors } from '../src/lib/data';

const ngoProfile = {
  name: 'TechForGood Foundation',
  initials: 'TF',
  color: 'from-blue-500 to-cyan-500',
  description: 'Bridging the digital divide through technology education and access programs.',
  location: 'San Francisco, CA',
  website: 'techforgood.org',
  verified: true,
};

const ngoStats = [
  { label: 'Active Listings', value: 12, icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', change: '+2 this week' },
  { label: 'Total Applicants', value: 248, icon: Users, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', change: '+34 this week' },
  { label: 'Volunteers Onboarded', value: 89, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', change: '+8 this month' },
  { label: 'Impact Hours', value: 2340, icon: Clock, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', change: '+180 this month' },
];

const postedOpportunities = opportunities.slice(0, 5).map((opp, i) => ({
  ...opp,
  applicants: [15, 28, 7, 42, 19][i],
  status: i < 4 ? 'active' : 'draft',
}));

const applicants = [
  { id: '1', name: 'Sarah Chen', avatar: 'SC', color: 'from-pink-400 to-rose-500', role: 'Senior ML Engineer', matchScore: 98, status: 'pending', appliedFor: 'AI Literacy Workshop Facilitator' },
  { id: '2', name: 'James Park', avatar: 'JP', color: 'from-blue-400 to-indigo-500', role: 'Full Stack Developer', matchScore: 94, status: 'accepted', appliedFor: 'AI Literacy Workshop Facilitator' },
  { id: '3', name: 'Amara Osei', avatar: 'AO', color: 'from-amber-400 to-orange-500', role: 'Data Scientist', matchScore: 91, status: 'pending', appliedFor: 'Environmental Data Analyst' },
  { id: '4', name: 'Miguel Torres', avatar: 'MT', color: 'from-teal-400 to-cyan-500', role: 'UX Designer', matchScore: 88, status: 'reviewing', appliedFor: 'Coding Bootcamp Mentor' },
  { id: '5', name: 'Priya Patel', avatar: 'PP', color: 'from-violet-400 to-purple-500', role: 'Product Manager', matchScore: 85, status: 'accepted', appliedFor: 'AI Literacy Workshop Facilitator' },
];

const statusConfig = {
  pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  accepted: 'text-green-400 bg-green-500/10 border-green-500/20',
  reviewing: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  draft: 'text-gray-400 bg-gray-500/10 border-gray-500/20',
  active: 'text-green-400 bg-green-500/10 border-green-500/20',
};

export default function NgoDashboard() {
  return (
    <>
      <Head>
        <title>NGO Dashboard — VolunteerConnect</title>
        <meta name="description" content="Manage your NGO listings, applicants, and volunteer programs." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ngoProfile.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                {ngoProfile.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-white">{ngoProfile.name}</h1>
                  {ngoProfile.verified && (
                    <span className="flex items-center gap-1 text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{ngoProfile.location} · {ngoProfile.website}</p>
              </div>
            </div>
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/25 hover:scale-105 transition-all">
              <Plus className="w-4 h-4" /> Post Opportunity
            </button>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ngoStats.map((stat, i) => (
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
                <div className={`text-2xl font-black ${stat.color}`}>{stat.value.toLocaleString()}</div>
                <div className="text-gray-400 text-xs mt-0.5">{stat.label}</div>
                <div className="text-gray-500 text-xs mt-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" /> {stat.change}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Volunteer Trend Chart Placeholder */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white font-bold">Volunteer Applications Trend</h2>
                <p className="text-gray-400 text-sm">Last 6 months</p>
              </div>
              <div className="flex gap-2">
                {['6M', '3M', '1M'].map((t, i) => (
                  <button key={t} className={`text-xs px-3 py-1.5 rounded-lg transition-all ${i === 0 ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'text-gray-400 hover:text-white'}`}>{t}</button>
                ))}
              </div>
            </div>
            {/* Bar chart visualization */}
            <div className="flex items-end gap-3 h-32">
              {[{ month: 'Oct', val: 45 }, { month: 'Nov', val: 62 }, { month: 'Dec', val: 38 }, { month: 'Jan', val: 78 }, { month: 'Feb', val: 92 }, { month: 'Mar', val: 110 }].map((bar, i) => (
                <div key={bar.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col justify-end" style={{ height: '100px' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(bar.val / 110) * 100}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                      className={`w-full rounded-t-lg ${i === 5 ? 'bg-gradient-to-t from-green-600 to-green-400' : 'bg-white/10 hover:bg-white/20'} transition-colors cursor-default`}
                      title={`${bar.month}: ${bar.val} applicants`}
                    />
                  </div>
                  <span className="text-gray-500 text-xs">{bar.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Two columns */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Posted Opportunities */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold">Posted Opportunities</h2>
                <span className="text-gray-500 text-xs">{postedOpportunities.length} total</span>
              </div>
              <div className="space-y-3">
                {postedOpportunities.map((opp) => (
                  <div key={opp.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${opp.ngoColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                        {opp.ngoInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium group-hover:text-green-400 transition-colors truncate">{opp.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${categoryColors[opp.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>{opp.category}</span>
                          <span className="text-gray-500 text-xs">{opp.applicants} applicants</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 ml-2">
                      <span className={`hidden sm:block text-xs px-2 py-1 rounded-full border ${statusConfig[opp.status as keyof typeof statusConfig]}`}>
                        {opp.status}
                      </span>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-all"><Eye className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all"><Edit className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Applicants */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold">Recent Applicants</h2>
                <AlertCircle className="w-4 h-4 text-yellow-400" />
              </div>
              <div className="space-y-3">
                {applicants.map((applicant) => (
                  <div key={applicant.id} className="p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${applicant.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                        {applicant.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium truncate">{applicant.name}</p>
                        <p className="text-gray-500 text-xs truncate">{applicant.role}</p>
                      </div>
                      <span className="text-green-400 font-bold text-xs">{applicant.matchScore}%</span>
                    </div>
                    <p className="text-gray-600 text-xs mb-2 truncate">→ {applicant.appliedFor}</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${statusConfig[applicant.status as keyof typeof statusConfig]}`}>
                        {applicant.status}
                      </span>
                      {applicant.status === 'pending' && (
                        <div className="flex gap-1 ml-auto">
                          <button className="text-xs px-2 py-0.5 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 hover:bg-green-500 hover:text-white transition-all">Accept</button>
                          <button className="text-xs px-2 py-0.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all">Decline</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Plus, label: 'Post New Opportunity', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
                { icon: Users, label: 'Manage Volunteers', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
                { icon: BarChart3, label: 'View Analytics', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
                { icon: Building2, label: 'Edit NGO Profile', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
              ].map((action) => (
                <motion.button
                  key={action.label}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex flex-col items-center gap-3 p-4 rounded-xl border ${action.border} ${action.bg} hover:bg-opacity-20 transition-all group`}
                >
                  <div className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <action.icon className={`w-5 h-5 ${action.color}`} />
                  </div>
                  <span className={`text-xs font-medium ${action.color}`}>{action.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
