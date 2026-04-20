import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('vc_token')) {
      router.replace('/dashboard');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Login failed'); return; }
      localStorage.setItem('vc_token', data.token);
      localStorage.setItem('vc_user', JSON.stringify(data.user));
      if (data.user.role === 'COORDINATOR') {
        router.push('/ngo-dashboard');
      } else {
        router.push('/dashboard');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (e: string, p: string) => {
    setEmail(e); setPassword(p);
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: e, password: p }) });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      localStorage.setItem('vc_token', data.token);
      localStorage.setItem('vc_user', JSON.stringify(data.user));
      router.push(data.user.role === 'COORDINATOR' ? '/ngo-dashboard' : '/dashboard');
    } catch { setError('Network error'); } finally { setLoading(false); }
  };

  return (
    <>
      <Head>
        <title>Login — VolunteerConnect</title>
      </Head>
      <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, #6366f1, transparent 50%), radial-gradient(circle at 70% 70%, #22c55e, transparent 50%)' }} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-black text-xl">VolunteerConnect</span>
            </Link>
            <h1 className="text-2xl font-bold text-white mt-6">Welcome back</h1>
            <p className="text-gray-400 text-sm mt-1">Sign in to continue your impact journey</p>
          </div>

          {/* Demo credentials quick access */}
          <div className="glass rounded-2xl p-4 mb-6">
            <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3">Quick Demo Login</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => quickLogin('arjun@demo.com', 'vol123')} className="text-xs px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all">
                👤 Volunteer
              </button>
              <button onClick={() => quickLogin('coordinator@demo.com', 'coord123')} className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all">
                🏢 Coordinator
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="glass rounded-2xl p-8">
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-gray-300 text-sm font-medium mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 focus:bg-white/8 transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-gray-300 text-sm font-medium mb-2 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-12 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 focus:bg-white/8 transition-all text-sm"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-sm hover:from-green-400 hover:to-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? 'Signing in…' : (<>Sign In <ArrowRight className="w-4 h-4" /></>)}
              </button>
            </form>
            <p className="text-center text-gray-500 text-sm mt-6">
              No account?{' '}
              <Link href="/register" className="text-green-400 hover:text-green-300 font-medium">
                Create one free
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
