import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, ArrowLeft, CheckCircle, XCircle, User, Scan, Award } from 'lucide-react';
import Navbar from '../../src/components/Navbar';

interface ScanResult {
  success: boolean;
  volunteer?: { id: string; name: string; email: string; trustScore: number };
  event?: { id: string; title: string };
  scannedAt?: string;
  error?: string;
}

export default function AttendancePage() {
  const router = useRouter();
  const { eventId } = router.query as { eventId: string };
  const [code, setCode] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<ScanResult[]>([]);
  const [eventTitle, setEventTitle] = useState('');
  const [issuingCerts, setIssuingCerts] = useState(false);
  const [certResult, setCertResult] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('vc_user');
    if (!user) { router.push('/login'); return; }
    const parsed = JSON.parse(user);
    if (parsed.role !== 'COORDINATOR' && parsed.role !== 'ADMIN') {
      router.push('/dashboard');
    }
    if (eventId) {
      const token = localStorage.getItem('vc_token');
      fetch(`/api/events/${eventId}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
        .then((r) => r.json())
        .then((data) => setEventTitle(data.title || ''));
    }
  }, [router, eventId]);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const token = localStorage.getItem('vc_token');
    setScanning(true); setResult(null);
    try {
      const res = await fetch('/api/attendance/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ code: code.trim() }),
      });
      const data = await res.json();
      const scanResult: ScanResult = res.ok ? { success: true, ...data } : { success: false, error: data.error };
      setResult(scanResult);
      if (scanResult.success) setRecentScans((prev) => [scanResult, ...prev.slice(0, 9)]);
      setCode('');
    } catch { setResult({ success: false, error: 'Network error' }); }
    finally { setScanning(false); }
  };

  const handleIssueCertificates = async () => {
    const token = localStorage.getItem('vc_token');
    setIssuingCerts(true); setCertResult('');
    try {
      const res = await fetch(`/api/certificates/${eventId}/issue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ hours: 4 }),
      });
      const data = await res.json();
      setCertResult(res.ok ? `✅ Issued ${data.count} certificate(s)` : `❌ ${data.error}`);
    } catch { setCertResult('❌ Network error'); } finally { setIssuingCerts(false); }
  };

  return (
    <>
      <Head><title>Attendance Scanner — VolunteerConnect</title></Head>
      <Navbar />
      <main className="min-h-screen bg-dark-900 pt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link href="/ngo-dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <div className="mb-8">
            <h1 className="text-2xl font-black text-white flex items-center gap-2"><Scan className="w-6 h-6 text-green-400" /> QR Attendance Scanner</h1>
            {eventTitle && <p className="text-gray-400 text-sm mt-1">Event: <span className="text-white font-medium">{eventTitle}</span></p>}
          </div>

          <div className="glass rounded-2xl p-6 mb-6">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2"><QrCode className="w-5 h-5 text-green-400" /> Scan QR Code</h2>
            <p className="text-gray-400 text-sm mb-4">Enter the volunteer's QR code to mark attendance.</p>
            <form onSubmit={handleScan} className="flex gap-3">
              <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter or paste QR code…" autoFocus
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-green-500/50 transition-all text-sm font-mono" />
              <button type="submit" disabled={scanning || !code.trim()}
                className="px-6 py-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 font-semibold text-sm hover:bg-green-500 hover:text-white hover:border-green-500 transition-all disabled:opacity-50">
                {scanning ? '…' : 'Scan'}
              </button>
            </form>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div key={String(result.success)} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`glass rounded-2xl p-6 mb-6 border ${result.success ? 'border-green-500/30' : 'border-red-500/30'}`}>
                {result.success ? (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-green-400 font-bold">Attendance Marked!</p>
                      <p className="text-white text-sm font-semibold">{result.volunteer?.name}</p>
                      <p className="text-gray-400 text-xs">{result.volunteer?.email} · Trust Score: {result.volunteer?.trustScore}</p>
                      <p className="text-gray-500 text-xs mt-1">{result.scannedAt ? new Date(result.scannedAt).toLocaleTimeString() : ''}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <p className="text-red-400 font-bold">Scan Failed</p>
                      <p className="text-gray-300 text-sm">{result.error}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass rounded-2xl p-6 mb-6">
            <h2 className="text-white font-bold mb-2 flex items-center gap-2"><Award className="w-5 h-5 text-yellow-400" /> Issue Certificates</h2>
            <p className="text-gray-400 text-sm mb-4">Issue blockchain-anchored certificates to all attended volunteers.</p>
            {certResult && <p className={`text-sm mb-3 ${certResult.startsWith('✅') ? 'text-green-400' : 'text-red-400'}`}>{certResult}</p>}
            <button onClick={handleIssueCertificates} disabled={issuingCerts}
              className="px-6 py-2.5 rounded-xl bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 font-semibold text-sm hover:bg-yellow-500 hover:text-black transition-all disabled:opacity-50">
              {issuingCerts ? 'Issuing…' : 'Issue Certificates'}
            </button>
          </div>

          {recentScans.length > 0 && (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-bold mb-4 flex items-center gap-2"><User className="w-5 h-5 text-green-400" /> Recent Scans ({recentScans.length})</h2>
              <div className="space-y-3">
                {recentScans.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{s.volunteer?.name}</p>
                      <p className="text-gray-500 text-xs truncate">{s.volunteer?.email}</p>
                    </div>
                    <p className="text-gray-600 text-xs flex-shrink-0">{s.scannedAt ? new Date(s.scannedAt).toLocaleTimeString() : ''}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
