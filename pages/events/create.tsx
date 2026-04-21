import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Tag, ArrowLeft, Plus, X, Wifi } from 'lucide-react';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';

const CATEGORIES = ['Education', 'Healthcare', 'Environment', 'Disaster Relief', 'Technology', 'Community', 'Youth Development', 'Other'];
const SKILLS_POOL = [
  'Python', 'JavaScript', 'React', 'Machine Learning', 'Data Analysis', 'Teaching',
  'Healthcare', 'First Aid', 'Community Service', 'Event Management', 'Leadership',
  'Web Development', 'Environmental Science', 'Communication', 'Social Work', 'Physical Fitness',
];

export default function CreateEvent() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '', description: '', category: 'Education', date: '', time: '09:00',
    location: '', remote: false, volunteersNeeded: 10,
  });
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('vc_user');
    if (!user) { router.push('/login'); return; }
    const parsed = JSON.parse(user);
    if (parsed.role !== 'COORDINATOR' && parsed.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [router]);

  const toggleSkill = (s: string) => {
    setRequiredSkills((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) { setTags((prev) => [...prev, t]); setTagInput(''); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('vc_token');
    if (!token) { router.push('/login'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, requiredSkills, tags }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Failed to create event'); return; }
      router.push(`/events/${data.id}`);
    } catch { setError('Network error'); } finally { setLoading(false); }
  };

  return (
    <>
      <Head><title>Create Event — VolunteerConnect</title></Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link href="/ngo-dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-black text-white mb-2">Post a New Event</h1>
            <p className="text-gray-400 text-sm mb-8">Create a volunteering opportunity and let AI match the best volunteers.</p>

            {error && <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="glass rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold flex items-center gap-2"><Calendar className="w-4 h-4 text-green-400" /> Basic Info</h2>

                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Event Title *</label>
                  <input type="text" required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="AI Literacy Workshop for Rural Schools"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                </div>

                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Description *</label>
                  <textarea required rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Describe what volunteers will do, the impact, and what to expect…"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">Category *</label>
                    <select required value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                      className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500/50 transition-all text-sm">
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">Volunteers Needed *</label>
                    <input type="number" min={1} required value={form.volunteersNeeded}
                      onChange={(e) => setForm((f) => ({ ...f, volunteersNeeded: Number(e.target.value) }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold flex items-center gap-2"><MapPin className="w-4 h-4 text-green-400" /> Date & Location</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">Date *</label>
                    <input type="date" required value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">Time *</label>
                    <input type="time" required value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 flex items-center gap-2">
                    Location *
                    <label className="flex items-center gap-1.5 ml-auto cursor-pointer">
                      <input type="checkbox" checked={form.remote} onChange={(e) => setForm((f) => ({ ...f, remote: e.target.checked }))} className="w-4 h-4 accent-green-400" />
                      <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-cyan-400 text-xs font-normal">Remote / Online</span>
                    </label>
                  </label>
                  <input type="text" required value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder={form.remote ? 'Zoom / Google Meet' : 'City, State, Country'}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                </div>
              </div>

              <div className="glass rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold flex items-center gap-2"><Users className="w-4 h-4 text-green-400" /> Required Skills</h2>
                <p className="text-gray-400 text-xs">AI will use these to match the best volunteers to your event.</p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_POOL.map((s) => (
                    <button key={s} type="button" onClick={() => toggleSkill(s)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${requiredSkills.includes(s) ? 'bg-green-500/20 border-green-500/40 text-green-400' : 'border-white/10 text-gray-400 hover:border-white/20'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6 space-y-5">
                <h2 className="text-white font-bold flex items-center gap-2"><Tag className="w-4 h-4 text-green-400" /> Tags</h2>
                <div className="flex gap-2">
                  <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Add a tag and press Enter"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  <button type="button" onClick={addTag} className="px-4 py-2.5 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 hover:bg-green-500/30 transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                        #{t}
                        <button type="button" onClick={() => setTags((prev) => prev.filter((x) => x !== t))}>
                          <X className="w-3 h-3 hover:text-red-400" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold hover:from-green-400 hover:to-emerald-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? 'Publishing…' : (<><Plus className="w-4 h-4" /> Publish Event</>)}
              </button>
            </form>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
