import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Zap, ArrowRight, MapPin, Phone } from 'lucide-react';

const SKILLS_POOL = [
  'Python', 'JavaScript', 'React', 'Machine Learning', 'Data Analysis', 'Teaching',
  'Healthcare', 'First Aid', 'Community Service', 'Event Management', 'Leadership',
  'Web Development', 'Environmental Science', 'Communication', 'Hindi', 'English',
  'Social Work', 'Disaster Relief', 'Physical Fitness',
];

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: 'VOLUNTEER', location: '', phone: '',
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleSkill = (s: string) => {
    setSelectedSkills((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, skills: selectedSkills }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Registration failed'); return; }
      localStorage.setItem('vc_token', data.token);
      localStorage.setItem('vc_user', JSON.stringify(data.user));
      router.push(data.user.role === 'COORDINATOR' ? '/ngo-dashboard' : '/dashboard');
    } catch { setError('Network error. Please try again.'); } finally { setLoading(false); }
  };

  return (
    <>
      <Head><title>Register — VolunteerConnect</title></Head>
      <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 py-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, #6366f1, transparent 50%), radial-gradient(circle at 70% 70%, #22c55e, transparent 50%)' }} />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-lg">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-black text-xl">VolunteerConnect</span>
            </Link>
            <h1 className="text-2xl font-bold text-white mt-6">Create your account</h1>
            <p className="text-gray-400 text-sm mt-1">Join 50,000+ volunteers making a difference</p>
          </div>

          <div className="glass rounded-2xl p-8">
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role toggle */}
              <div>
                <label className="text-gray-300 text-sm font-medium mb-2 block">I am a…</label>
                <div className="flex gap-3">
                  {(['VOLUNTEER', 'COORDINATOR'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, role: r }))}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all ${form.role === r ? (r === 'VOLUNTEER' ? 'bg-green-500/20 border-green-500/40 text-green-400' : 'bg-blue-500/20 border-blue-500/40 text-blue-400') : 'border-white/10 text-gray-400 hover:border-white/20'}`}
                    >
                      {r === 'VOLUNTEER' ? '👤 Volunteer' : '🏢 Coordinator'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Arjun Patel" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="arjun@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="text" value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                      placeholder="Mumbai, India" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+91 98765 43210" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type={showPass ? 'text' : 'password'} required minLength={6} value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                      placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-10 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="password" required value={form.confirmPassword} onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                      placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm" />
                  </div>
                </div>
              </div>

              {/* Skills */}
              {form.role === 'VOLUNTEER' && (
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">Your Skills <span className="text-gray-500 font-normal">(select all that apply)</span></label>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS_POOL.map((s) => (
                      <button key={s} type="button" onClick={() => toggleSkill(s)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${selectedSkills.includes(s) ? 'bg-green-500/20 border-green-500/40 text-green-400' : 'border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-sm hover:from-green-400 hover:to-emerald-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? 'Creating account…' : (<>Create Account <ArrowRight className="w-4 h-4" /></>)}
              </button>
            </form>
            <p className="text-center text-gray-500 text-sm mt-6">
              Already have an account?{' '}
              <Link href="/login" className="text-green-400 hover:text-green-300 font-medium">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
