import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Award, Calendar, MapPin, User, Hash, Clock, ArrowLeft, Zap } from 'lucide-react';

interface CertData {
  id: string; hash: string; hours: number; issuedAt: string; approved: boolean;
  volunteer: { id: string; name: string; email: string };
  event: { id: string; title: string; date: string; category: string; location: string; coordinator: { name: string } };
}

export default function CertificatePage() {
  const router = useRouter();
  const { hash } = router.query as { hash: string };
  const [cert, setCert] = useState<CertData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!hash) return;
    fetch(`/api/certificates/${hash}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.certificate) { setCert(data.certificate); } else { setNotFound(true); }
        setLoading(false);
      })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [hash]);

  return (
    <>
      <Head>
        <title>Certificate Verification — VolunteerConnect</title>
      </Head>
      <div className="min-h-screen bg-dark-900 px-4 py-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, #6366f1, transparent 50%), radial-gradient(circle at 70% 70%, #22c55e, transparent 50%)' }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-black text-xl">VolunteerConnect</span>
            </Link>
            <h1 className="text-2xl font-bold text-white">Certificate Verification</h1>
            <p className="text-gray-400 text-sm mt-1">Blockchain-anchored digital certificate</p>
          </div>

          {loading && (
            <div className="glass rounded-2xl p-12 text-center">
              <div className="text-gray-400">Verifying certificate…</div>
            </div>
          )}

          {notFound && !loading && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 text-center">
              <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h2 className="text-white font-bold text-xl mb-2">Certificate Not Found</h2>
              <p className="text-gray-400 text-sm">The hash provided does not match any certificate in our system.</p>
              <Link href="/" className="inline-flex items-center gap-2 mt-6 text-green-400 hover:text-green-300 text-sm">
                <ArrowLeft className="w-4 h-4" /> Return to Home
              </Link>
            </motion.div>
          )}

          {cert && !loading && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              {/* Status banner */}
              <div className={`flex items-center gap-3 p-4 rounded-2xl border ${cert.approved ? 'bg-green-500/10 border-green-500/30' : 'bg-yellow-500/10 border-yellow-500/30'}`}>
                {cert.approved
                  ? <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  : <Clock className="w-6 h-6 text-yellow-400 flex-shrink-0" />}
                <div>
                  <p className={`font-bold ${cert.approved ? 'text-green-400' : 'text-yellow-400'}`}>
                    {cert.approved ? '✅ Valid Certificate' : '⏳ Pending Approval'}
                  </p>
                  <p className="text-gray-400 text-xs">Issued on {new Date(cert.issuedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
              </div>

              {/* Certificate card */}
              <div className="glass rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-900/50 to-green-900/30 border-b border-white/5 p-6 text-center">
                  <Award className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Certificate of Volunteering</p>
                  <h2 className="text-white font-black text-2xl mb-1">{cert.volunteer.name}</h2>
                  <p className="text-gray-400 text-sm">has successfully volunteered</p>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0"><Calendar className="w-4 h-4 text-indigo-400" /></div>
                    <div>
                      <p className="text-gray-500 text-xs">Event</p>
                      <p className="text-white text-sm font-semibold">{cert.event.title}</p>
                      <p className="text-gray-400 text-xs">{cert.event.category} · {new Date(cert.event.date).toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0"><MapPin className="w-4 h-4 text-green-400" /></div>
                    <div>
                      <p className="text-gray-500 text-xs">Location</p>
                      <p className="text-white text-sm font-semibold">{cert.event.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0"><Clock className="w-4 h-4 text-orange-400" /></div>
                    <div>
                      <p className="text-gray-500 text-xs">Volunteer Hours</p>
                      <p className="text-white text-sm font-semibold">{cert.hours} hours</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0"><User className="w-4 h-4 text-purple-400" /></div>
                    <div>
                      <p className="text-gray-500 text-xs">Issued by</p>
                      <p className="text-white text-sm font-semibold">{cert.event.coordinator.name}</p>
                    </div>
                  </div>

                  {/* Verification hash */}
                  <div className="mt-4 p-3 rounded-xl bg-black/30 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <Hash className="w-3.5 h-3.5 text-gray-500" />
                      <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Verification Hash</p>
                    </div>
                    <p className="text-gray-300 text-xs font-mono break-all">{cert.hash}</p>
                  </div>
                </div>
              </div>

              <p className="text-center text-gray-600 text-xs">
                This certificate is cryptographically anchored and tamper-proof. Verified by VolunteerConnect.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
