import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calendar, MapPin, Users, Clock, Tag, CheckCircle, Wifi,
  QrCode, ArrowLeft, Zap, Shield, Star
} from 'lucide-react';
import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';

interface Event {
  id: string; title: string; description: string; category: string;
  date: string; time: string; location: string; remote: boolean;
  requiredSkills: string[]; volunteersNeeded: number; status: string;
  tags: string[]; coordinator: { id: string; name: string; email: string };
  registrationCount: number; userRegistration?: { status: string } | null;
  userQRCode?: string | null;
}

const categoryColors: Record<string, string> = {
  Education: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Healthcare: 'bg-red-500/20 text-red-400 border-red-500/30',
  Environment: 'bg-green-500/20 text-green-400 border-green-500/30',
  'Disaster Relief': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Technology: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Community: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
};

export default function EventDetail() {
  const router = useRouter();
  const { id } = router.query as { id: string };
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');

  const fetchEvent = async () => {
    if (!id) return;
    const token = typeof window !== 'undefined' ? localStorage.getItem('vc_token') : null;
    const res = await fetch(`/api/events/${id}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (res.ok) { const data = await res.json(); setEvent(data); }
    setLoading(false);
  };

  useEffect(() => { fetchEvent(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (event?.userQRCode) {
      import('qrcode').then((QRCode) => {
        QRCode.toDataURL(event.userQRCode!, { width: 200, margin: 2 })
          .then(setQrDataUrl)
          .catch(console.error);
      });
    }
  }, [event?.userQRCode]);

  const handleRegister = async () => {
    const token = localStorage.getItem('vc_token');
    if (!token) { router.push('/login'); return; }
    setRegistering(true); setMessage('');
    const res = await fetch(`/api/events/${id}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) {
      setMessage(`✅ Registered! AI Match Score: ${data.matchScore}%`);
      fetchEvent();
    } else {
      setMessage(`❌ ${data.error}`);
    }
    setRegistering(false);
  };

  const handleWithdraw = async () => {
    const token = localStorage.getItem('vc_token');
    if (!token) return;
    setRegistering(true); setMessage('');
    await fetch(`/api/events/${id}/register`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    setMessage('Registration withdrawn.');
    fetchEvent();
    setRegistering(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-gray-400">Loading event…</div>
      </div>
    );
  }
  if (!event) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Event not found.</p>
          <Link href="/events" className="text-green-400 hover:text-green-300">← Back to events</Link>
        </div>
      </div>
    );
  }

  const capacity = Math.round((event.registrationCount / event.volunteersNeeded) * 100);
  const spotsLeft = event.volunteersNeeded - event.registrationCount;

  return (
    <>
      <Head>
        <title>{event.title} — VolunteerConnect</title>
      </Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        {/* Header */}
        <div className="relative border-b border-white/5 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #6366f1, transparent 60%)' }} />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/events" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Events
            </Link>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className={`text-xs px-3 py-1 rounded-full border ${categoryColors[event.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                {event.category}
              </span>
              {event.remote && (
                <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                  <Wifi className="w-3 h-3" /> Remote
                </span>
              )}
              <span className={`text-xs px-3 py-1 rounded-full border ${event.status === 'UPCOMING' ? 'bg-green-500/20 border-green-500/30 text-green-400' : 'bg-gray-500/20 border-gray-500/30 text-gray-400'}`}>
                {event.status}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{event.title}</h1>
            <p className="text-gray-400 text-sm">Organized by <span className="text-white font-medium">{event.coordinator.name}</span></p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-3">About this Event</h2>
                <p className="text-gray-300 text-sm leading-relaxed">{event.description}</p>
              </div>

              {/* Required Skills */}
              {event.requiredSkills.length > 0 && (
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-3">Required Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {event.requiredSkills.map((skill) => (
                      <span key={skill} className="text-sm px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {event.tags.length > 0 && (
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2"><Tag className="w-4 h-4" /> Tags</h2>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* QR Code (if registered) */}
              {event.userRegistration && (
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-green-400" /> Your Attendance QR Code
                  </h2>
                  <p className="text-gray-400 text-sm mb-4">Show this QR code to the coordinator at the venue to mark your attendance.</p>
                  <div className="flex items-center gap-6">
                    {qrDataUrl ? (
                      <div className="p-3 bg-white rounded-xl">
                        <img src={qrDataUrl} alt="QR Code" className="w-36 h-36" />
                      </div>
                    ) : (
                      <div className="w-36 h-36 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                        <QrCode className="w-12 h-12 text-gray-600" />
                      </div>
                    )}
                    <div>
                      <p className="text-green-400 font-semibold text-sm mb-1 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Registered
                      </p>
                      <p className="text-gray-400 text-xs">Status: <span className="text-white">{event.userRegistration.status}</span></p>
                      {event.userQRCode && (
                        <p className="text-gray-600 text-xs mt-2 font-mono break-all max-w-xs">{event.userQRCode.slice(0, 16)}…</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* AI Matching info */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" /> AI-Powered Matching
                </h2>
                <p className="text-gray-400 text-sm">
                  When you register, our AI algorithm analyzes your skills, location, and trust score against the event requirements to compute a personalized match score. Higher scores mean better fit — coordinators use these scores to prioritize volunteers.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Event details card */}
              <div className="glass rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center"><Calendar className="w-4 h-4 text-indigo-400" /></div>
                  <div>
                    <p className="text-gray-500 text-xs">Date & Time</p>
                    <p className="text-white text-sm font-medium">{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · {event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center">
                    {event.remote ? <Wifi className="w-4 h-4 text-green-400" /> : <MapPin className="w-4 h-4 text-green-400" />}
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Location</p>
                    <p className="text-white text-sm font-medium">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center"><Users className="w-4 h-4 text-orange-400" /></div>
                  <div>
                    <p className="text-gray-500 text-xs">Volunteers</p>
                    <p className="text-white text-sm font-medium">{event.registrationCount} / {event.volunteersNeeded} registered</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center"><Shield className="w-4 h-4 text-purple-400" /></div>
                  <div>
                    <p className="text-gray-500 text-xs">Coordinator</p>
                    <p className="text-white text-sm font-medium">{event.coordinator.name}</p>
                  </div>
                </div>
              </div>

              {/* Capacity */}
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-xs">Capacity</span>
                  <span className="text-white text-xs font-bold">{capacity}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${capacity}%` }}
                    transition={{ duration: 0.8 }}
                    className={`h-full rounded-full ${capacity >= 90 ? 'bg-red-500' : capacity >= 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                  />
                </div>
                <p className="text-gray-500 text-xs">{spotsLeft > 0 ? `${spotsLeft} spots remaining` : 'Event is full'}</p>
              </div>

              {/* Register / Withdraw button */}
              {message && (
                <div className={`p-3 rounded-xl text-sm ${message.startsWith('✅') ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400'}`}>
                  {message}
                </div>
              )}

              {event.status === 'UPCOMING' && (
                event.userRegistration ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                      <CheckCircle className="w-4 h-4" /> Registered
                    </div>
                    <button onClick={handleWithdraw} disabled={registering}
                      className="w-full py-2.5 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-all disabled:opacity-50">
                      Withdraw Registration
                    </button>
                  </div>
                ) : (
                  <button onClick={handleRegister} disabled={registering || spotsLeft <= 0}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-sm hover:from-green-400 hover:to-emerald-400 transition-all disabled:opacity-50">
                    {registering ? 'Registering…' : spotsLeft <= 0 ? 'Event Full' : 'Register Now'}
                  </button>
                )
              )}

              {/* Certificate info */}
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-sm font-bold">Certificate Issued</span>
                </div>
                <p className="text-gray-400 text-xs">After attending, coordinators issue a blockchain-anchored digital certificate verifiable via unique hash.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
