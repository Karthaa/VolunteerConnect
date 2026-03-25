import { useRef, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';

/* ─── Animated Counter ───────────────────────────────────────────── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return { count, ref };
}

/* ─── Fade-up wrapper ────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Morphing headline word ────────────────────────────────────── */
const morphWords = ['Volunteers', 'Communities', 'Impact', 'Purpose', 'Change'];
function MorphWord() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % morphWords.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="inline-block relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="text-indigo-600 inline-block"
        >
          {morphWords[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ─── Tech ticker ────────────────────────────────────────────────── */
const techStack = [
  '🤖 Artificial Intelligence', '🔗 Blockchain', '📱 QR Verification', '🧠 Machine Learning',
  '🔒 Zero-Knowledge Proofs', '📊 Predictive Analytics', '🌐 Distributed Ledger', '⚡ Smart Contracts',
  '🛡️ Identity Graph', '🔑 Cryptographic Trust', '📡 Real-time Matching', '🎯 Precision AI',
];

/* ─── Stats data ─────────────────────────────────────────────────── */
const statsData = [
  { value: 78, suffix: '%', label: 'Volunteer Dropout Rate', sub: 'Industry Problem', accent: '#6366f1' },
  { value: 94, suffix: '%', label: 'Match Accuracy Score', sub: 'Our Solution', accent: '#10b981' },
  { value: 50000, suffix: '+', label: 'Active Volunteers', sub: 'Verified Users', accent: '#f59e0b' },
  { value: 2000, suffix: '+', label: 'NGOs Connected', sub: 'Global Network', accent: '#ec4899' },
];

/* ─── Stat card (isolates hook call) ────────────────────────────── */
function StatCard({ stat, i }: { stat: typeof statsData[0]; i: number }) {
  const { count, ref } = useCounter(stat.value);
  const display = stat.value >= 1000 ? (count / 1000).toFixed(0) + 'K' : count.toString();
  return (
    <FadeUp delay={i * 0.1}>
      <div
        className="group relative bg-gray-900 p-8 text-center hover:bg-gray-800 transition-colors duration-300 cursor-default overflow-hidden h-full"
      >
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: stat.accent }}
        />
        <div className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-2">{stat.sub}</div>
        <div
          className="text-5xl font-black mb-2 tabular-nums"
          style={{ fontFamily: '"Playfair Display", Georgia, serif', color: stat.accent }}
        >
          <span ref={ref}>{display}</span>{stat.suffix}
        </div>
        <div className="text-gray-300 text-sm font-medium">{stat.label}</div>
      </div>
    </FadeUp>
  );
}

/* ─── How It Works tabs ──────────────────────────────────────────── */
const howItWorksTabs = [
  {
    id: 'identity',
    label: 'Identity Check',
    icon: '🪪',
    title: 'AI-Powered Identity Verification',
    desc: 'Our multi-layer identity system combines government ID checks, social verification, and blockchain attestations to ensure every volunteer is who they claim to be.',
    pills: ['Liveness Detection', 'Document OCR', 'Blockchain Attestation'],
    insight: 'Verified volunteers are 3.7× more likely to complete long-term engagements.',
    card: {
      type: 'identity',
    },
  },
  {
    id: 'matching',
    label: 'AI Matching',
    icon: '🎯',
    title: 'Precision Skill-to-Need Matching',
    desc: 'Our matching engine analyses 40+ signals including skills, availability, location, cultural fit, and past impact to surface opportunities with 94% accuracy.',
    pills: ['40+ Signals', 'Skills Graph', 'Cultural Fit Score'],
    insight: 'Matched volunteers contribute 2.4× more hours than self-matched peers.',
    card: {
      type: 'matching',
    },
  },
  {
    id: 'qr',
    label: 'QR Check-in',
    icon: '📱',
    title: 'Frictionless QR-Based Check-in',
    desc: 'Event-level QR codes backed by cryptographic signatures ensure tamper-proof attendance logging, unlocking automatic hour tracking and credential issuance.',
    pills: ['Ed25519 Signatures', 'Offline-Capable', 'Instant Verification'],
    insight: '98.2% attendance accuracy vs. 71% with manual sign-in sheets.',
    card: {
      type: 'qr',
    },
  },
  {
    id: 'blockchain',
    label: 'Blockchain Logs',
    icon: '🔗',
    title: 'Immutable Impact Ledger',
    desc: 'Every volunteer hour, skill endorsement, and NGO review is written to a permissioned blockchain, creating a verifiable, permanent record that no single party can alter.',
    pills: ['Hyperledger Fabric', 'Merkle Proofs', 'Open Auditable'],
    insight: 'Blockchain-verified credentials are accepted by 480+ employer partners.',
    card: {
      type: 'blockchain',
    },
  },
  {
    id: 'trust',
    label: 'Trust Score',
    icon: '⭐',
    title: 'Dynamic Trust Score Engine',
    desc: 'Our composite trust score synthesises identity strength, engagement history, peer endorsements, and impact metrics into a single portable reputation signal.',
    pills: ['Portable Reputation', 'Peer Endorsements', 'Impact-Weighted'],
    insight: 'Top 10% trust scorers receive offers within 48 hours of signup.',
    card: {
      type: 'trust',
    },
  },
];

/* ─── Bento feature cards ────────────────────────────────────────── */
const bentoFeatures = [
  {
    icon: '🤖',
    title: 'AI Volunteer Matching',
    desc: 'Analyses 40+ signals to surface the perfect opportunity for every volunteer, every time.',
    stat: '94% accuracy',
    progress: 94,
    color: 'indigo',
    size: 'large',
  },
  {
    icon: '🔗',
    title: 'Blockchain Credentials',
    desc: 'Immutable, portable proof-of-impact credentials stored on chain.',
    stat: '480+ Partners',
    progress: 78,
    color: 'violet',
    size: 'small',
  },
  {
    icon: '📱',
    title: 'QR Smart Check-in',
    desc: 'Cryptographically signed attendance in under 3 seconds.',
    stat: '98.2% accuracy',
    progress: 98,
    color: 'sky',
    size: 'small',
  },
  {
    icon: '⭐',
    title: 'Trust Score System',
    desc: 'Composite reputation score built from identity, impact, and endorsements.',
    stat: '5× faster placement',
    progress: 87,
    color: 'amber',
    size: 'small',
  },
  {
    icon: '🌐',
    title: 'Global NGO Network',
    desc: 'Access 2,000+ verified NGOs across 180 countries seeking your exact skills.',
    stat: '180 Countries',
    progress: 72,
    color: 'emerald',
    size: 'large',
  },
  {
    icon: '🧠',
    title: 'Skills Intelligence',
    desc: 'Auto-extract 200+ skills from resume, LinkedIn, or GitHub in one click.',
    stat: '200+ Skills',
    progress: 85,
    color: 'pink',
    size: 'small',
  },
];

/* ─── Patent claims ──────────────────────────────────────────────── */
const patentClaims = [
  'AI-driven volunteer-opportunity matching using multi-dimensional skills graph',
  'Blockchain-anchored immutable volunteer credential and impact ledger',
  'Cryptographic QR attendance verification with offline-first architecture',
  'Dynamic trust score computation from heterogeneous reputation signals',
  'Zero-knowledge proof identity attestation preserving volunteer privacy',
  'Federated NGO data model with privacy-preserving matching protocol',
];

/* ─── Color helpers ──────────────────────────────────────────────── */
const colorMap: Record<string, { bg: string; text: string; border: string; progress: string }> = {
  indigo:  { bg: 'bg-indigo-50',  text: 'text-indigo-600',  border: 'border-indigo-100',  progress: 'bg-indigo-600'  },
  violet:  { bg: 'bg-violet-50',  text: 'text-violet-600',  border: 'border-violet-100',  progress: 'bg-violet-600'  },
  sky:     { bg: 'bg-sky-50',     text: 'text-sky-600',     border: 'border-sky-100',     progress: 'bg-sky-500'     },
  amber:   { bg: 'bg-amber-50',   text: 'text-amber-600',   border: 'border-amber-100',   progress: 'bg-amber-500'   },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100', progress: 'bg-emerald-500' },
  pink:    { bg: 'bg-pink-50',    text: 'text-pink-600',    border: 'border-pink-100',    progress: 'bg-pink-500'    },
};

/* ─── Interactive tab card renderers ─────────────────────────────── */
function IdentityCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-lg">👤</div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">Aarav Sharma</div>
          <div className="text-xs text-gray-400">volunteer@example.com</div>
        </div>
        <div className="ml-auto flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Verified
        </div>
      </div>
      <div className="space-y-2">
        {[['Government ID', '✅ Confirmed'], ['Liveness Check', '✅ Passed'], ['Blockchain Attestation', '✅ On-chain']].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between text-sm bg-gray-50 rounded-lg px-3 py-2">
            <span className="text-gray-500">{k}</span>
            <span className="text-gray-900 font-medium">{v}</span>
          </div>
        ))}
      </div>
      <div className="text-center text-xs text-indigo-600 font-medium bg-indigo-50 rounded-lg py-2 border border-indigo-100">
        Identity Score: 99 / 100
      </div>
    </div>
  );
}

function MatchingCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 space-y-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-semibold text-gray-900">Top Matches</span>
        <span className="text-xs text-indigo-600 font-medium">Updated now</span>
      </div>
      {[
        { ngo: 'Code for Good', role: 'ML Engineer', match: 97 },
        { ngo: 'Health Bridge', role: 'Data Analyst', match: 92 },
        { ngo: 'EduReach', role: 'UX Designer', match: 88 },
      ].map(({ ngo, role, match }) => (
        <div key={ngo} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {ngo[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">{ngo}</div>
            <div className="text-xs text-gray-400">{role}</div>
          </div>
          <div className="shrink-0 font-bold text-sm" style={{ color: match > 95 ? '#4F46E5' : match > 90 ? '#10b981' : '#f59e0b' }}>
            {match}%
          </div>
        </div>
      ))}
    </div>
  );
}

function QRCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 space-y-4">
      <div className="text-sm font-semibold text-gray-900">Event Check-in</div>
      <div className="flex justify-center">
        <div className="w-28 h-28 border-2 border-indigo-200 rounded-xl p-2 grid grid-cols-5 gap-0.5">
          {[1,0,1,1,0,0,1,0,1,1,1,0,0,1,0,1,0,1,1,0,1,0,0,1,1].map((on, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{ background: on ? '#4F46E5' : 'transparent', aspectRatio: '1' }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between bg-gray-50 rounded-lg px-3 py-2">
          <span className="text-gray-500">Event</span>
          <span className="text-gray-900 font-medium">Beach Cleanup 2025</span>
        </div>
        <div className="flex justify-between bg-gray-50 rounded-lg px-3 py-2">
          <span className="text-gray-500">Signature</span>
          <span className="text-emerald-600 font-medium">✅ Valid</span>
        </div>
      </div>
    </div>
  );
}

function BlockchainCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-900">Ledger Entries</span>
        <span className="flex items-center gap-1 text-xs text-emerald-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" /> Live
        </span>
      </div>
      {['0x4f2a…8c1d', '0x9b3e…2f7a', '0xc71d…4e9b'].map((hash, i) => (
        <div key={hash} className="bg-gray-900 rounded-xl p-3 font-mono text-xs space-y-1">
          <div className="text-gray-400">Block #{14200 + i}</div>
          <div className="text-indigo-400">{hash}</div>
          <div className="text-emerald-400">{i === 0 ? '8 hrs volunteered' : i === 1 ? 'Credential issued' : 'NGO endorsed'}</div>
        </div>
      ))}
    </div>
  );
}

function TrustCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 space-y-4">
      <div className="text-sm font-semibold text-gray-900">Trust Score Breakdown</div>
      <div className="flex items-center justify-center">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="10" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#4F46E5" strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 40 * 0.87} ${2 * Math.PI * 40}`}
              strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-black text-gray-900">87</span>
          </div>
        </div>
      </div>
      {[['Identity', 99], ['Impact', 84], ['Endorsements', 91], ['Engagement', 78]].map(([label, val]) => (
        <div key={label as string}>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{label}</span>
            <span className="font-medium text-gray-900">{val}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${val as number}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

const tabCards: Record<string, React.ReactNode> = {
  identity: <IdentityCard />,
  matching: <MatchingCard />,
  qr: <QRCard />,
  blockchain: <BlockchainCard />,
  trust: <TrustCard />,
};

/* ─── Dashboard mockup ───────────────────────────────────────────── */
function DashboardMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* macOS window frame */}
      <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-white/10">
        {/* Title bar */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-800/80 border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="flex-1 text-center text-xs text-gray-400 font-medium">VolunteerConnect — Dashboard</span>
        </div>
        {/* App body */}
        <div className="flex h-80">
          {/* Sidebar */}
          <div className="w-16 bg-gray-800/60 flex flex-col items-center py-4 gap-4 border-r border-white/5">
            {['🏠', '🎯', '📅', '⭐', '📊'].map((icon, i) => (
              <button key={i} className={`w-9 h-9 rounded-lg flex items-center justify-center text-base transition-all ${i === 0 ? 'bg-indigo-600 shadow-lg shadow-indigo-500/30' : 'text-gray-400 hover:bg-white/5'}`}>
                {icon}
              </button>
            ))}
          </div>
          {/* Main content */}
          <div className="flex-1 p-4 overflow-hidden">
            <div className="text-white text-sm font-semibold mb-3">Good morning, Aarav 👋</div>
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[{ label: 'Hours', val: '142', icon: '⏱️' }, { label: 'Events', val: '28', icon: '📅' }, { label: 'Score', val: '87', icon: '⭐' }].map(s => (
                <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-2 text-center">
                  <div className="text-base">{s.icon}</div>
                  <div className="text-white font-bold text-sm">{s.val}</div>
                  <div className="text-gray-400 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
            {/* Events list */}
            <div className="space-y-2">
              {[
                { name: 'Beach Cleanup', date: 'Mar 28', status: 'Upcoming', color: 'text-amber-400' },
                { name: 'Code for Kids', date: 'Apr 5', status: 'Applied', color: 'text-indigo-400' },
                { name: 'Health Camp', date: 'Apr 12', status: 'Matched', color: 'text-emerald-400' },
              ].map(evt => (
                <div key={evt.name} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/5">
                  <div>
                    <div className="text-white text-xs font-medium">{evt.name}</div>
                    <div className="text-gray-400 text-xs">{evt.date}</div>
                  </div>
                  <span className={`text-xs font-medium ${evt.color}`}>{evt.status}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Right panel */}
          <div className="w-40 border-l border-white/5 p-3 flex flex-col gap-3">
            <div className="text-gray-400 text-xs font-medium">Trust Score</div>
            <div className="relative w-16 h-16 mx-auto">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                <circle cx="30" cy="30" r="22" fill="none" stroke="#4F46E5" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 22 * 0.87} ${2 * Math.PI * 22}`}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">87</div>
            </div>
            <div className="space-y-2">
              <div className="text-gray-400 text-xs font-medium">QR Check-in</div>
              <div className="w-full bg-indigo-600/20 border border-indigo-500/30 rounded-lg p-2 flex items-center justify-center">
                <div className="grid grid-cols-4 gap-0.5 w-10 h-10">
                  {[1,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0].map((on, j) => (
                    <div key={j} className={`rounded-sm ${on ? 'bg-indigo-400' : 'bg-transparent'}`} />
                  ))}
                </div>
              </div>
              <div className="text-xs text-emerald-400 text-center font-medium">Active</div>
            </div>
          </div>
        </div>
      </div>
      {/* Glow */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: '0 0 80px rgba(79,70,229,0.25)' }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const dashRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: dashRef, offset: ['start end', 'end start'] });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -4]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <>
      <Head>
        <title>VolunteerConnect — AI + Blockchain Volunteer Matching Platform</title>
        <meta name="description" content="AI-powered, blockchain-verified volunteer matching. Connect with NGOs that need your exact skills." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </Head>

      <Navbar />

      <main className="overflow-x-hidden" style={{ background: '#F9FAFB' }}>

        {/* ══════════════ HERO ══════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16 overflow-hidden">
          {/* Grid background */}
          <div className="absolute inset-0 grid-bg opacity-60" />
          {/* Radial fade overlay */}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(79,70,229,0.08) 0%, transparent 70%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(249,250,251,1) 30%, transparent 70%)' }} />

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse inline-block" />
              AI + Blockchain Volunteer Platform
              <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs">New</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.75 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-6 text-gray-900"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              Match{' '}
              <MorphWord />
              <br />
              <span className="text-gray-500 font-medium">with Purpose</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.65 }}
              className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Our AI engine analyses your skills, values, and availability to connect you with verified NGOs — every match recorded permanently on blockchain.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
            >
              <Link
                href="/explore"
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-base overflow-hidden shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Free
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <span className="absolute inset-0 bg-indigo-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
              <Link
                href="#how-it-works"
                onClick={e => { e.preventDefault(); document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-base hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md transition-all duration-200"
              >
                See How It Works
                <svg className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <div className="flex -space-x-2">
                {['🧑‍💻', '👩‍⚕️', '👨‍🎨', '👩‍🔬', '🧑‍🏫'].map((emoji, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-base shadow-sm">
                    {emoji}
                  </div>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold text-gray-900">50,000+</span> volunteers matched worldwide
                <span className="mx-2 text-gray-300">•</span>
                <span className="text-amber-500">★★★★★</span>
                <span className="ml-1 font-semibold text-gray-900">4.9</span>/5
              </div>
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
          >
            <span className="text-xs font-medium tracking-wide uppercase">Scroll</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          </motion.div>
        </section>

        {/* ══════════════ TICKER ══════════════ */}
        <section className="py-10 border-y border-gray-200 bg-white overflow-hidden">
          <div className="flex gap-12 animate-ticker whitespace-nowrap">
            {[...techStack, ...techStack].map((item, i) => (
              <span key={i} className="text-sm font-medium text-gray-400 shrink-0 flex items-center gap-2">
                {item}
                <span className="w-1 h-1 rounded-full bg-gray-300 inline-block" />
              </span>
            ))}
          </div>
        </section>

        {/* ══════════════ STATS (DARK) ══════════════ */}
        <section className="py-24 bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeUp className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/60 text-xs font-medium mb-4">
                Platform Impact
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                The Numbers Speak
              </h2>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                Real results from real volunteers and NGOs across the globe.
              </p>
            </FadeUp>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
              {statsData.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} i={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ HOW IT WORKS ══════════════ */}
        <section id="how-it-works" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <FadeUp className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-medium mb-4">
                Platform Intelligence
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                How It Works
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                Five interconnected layers of AI, cryptography, and trust — seamlessly orchestrated.
              </p>
            </FadeUp>

            {/* Tabs */}
            <FadeUp delay={0.1}>
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {howItWorksTabs.map((tab, i) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(i)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeTab === i
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-white border border-gray-200 text-gray-600 hover:border-indigo-200 hover:text-indigo-600'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </FadeUp>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              {howItWorksTabs.map((tab, i) =>
                activeTab === i ? (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
                  >
                    {/* Left: explanation */}
                    <div className="space-y-6">
                      <div className="inline-flex items-center gap-2 text-3xl">{tab.icon}
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                          {tab.title}
                        </h3>
                      </div>
                      <p className="text-gray-500 text-lg leading-relaxed">{tab.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {tab.pills.map(p => (
                          <span key={p} className="px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium">
                            {p}
                          </span>
                        ))}
                      </div>
                      {/* Insight card */}
                      <div className="bg-white border border-indigo-100 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">Key Insight</div>
                            <div className="text-gray-700 text-sm leading-relaxed">{tab.insight}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: interactive card */}
                    <div className="lg:sticky lg:top-24">
                      {tabCards[tab.card.type]}
                    </div>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ══════════════ BENTO GRID FEATURES ══════════════ */}
        <section id="features" className="py-24 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <FadeUp className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-medium mb-4">
                Product Features
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                Everything You Need
              </h2>
              <p className="text-gray-500 text-lg max-w-xl mx-auto">
                A complete AI + blockchain stack built for the future of meaningful volunteering.
              </p>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {bentoFeatures.map((feat, i) => {
                const c = colorMap[feat.color] || colorMap.indigo;
                return (
                  <FadeUp key={feat.title} delay={i * 0.07}>
                    <div className={`glow-border-card group relative bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 cursor-default ${feat.size === 'large' ? 'md:col-span-1' : ''}`}>
                      <div className={`inline-flex w-12 h-12 rounded-xl ${c.bg} items-center justify-center text-2xl mb-4`}>
                        {feat.icon}
                      </div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-2">{feat.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-5">{feat.desc}</p>
                      {/* Progress bar */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Performance</span>
                          <span className={`font-semibold ${c.text}`}>{feat.stat}</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${c.progress}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${feat.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.07 + 0.3, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════ DASHBOARD ══════════════ */}
        <section id="platform" ref={dashRef} className="py-24 px-4 bg-gray-950 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <FadeUp className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/60 text-xs font-medium mb-4">
                Live Platform
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                Your Impact Dashboard
              </h2>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                A beautiful, real-time command centre for your entire volunteer journey.
              </p>
            </FadeUp>

            <motion.div style={{ rotateX, scale, perspective: 1000 }} className="origin-top">
              <DashboardMockup />
            </motion.div>
          </div>
        </section>

        {/* ══════════════ PATENT ══════════════ */}
        <section id="patent" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left: claims */}
              <FadeUp>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-medium mb-6">
                  Intellectual Property
                </div>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                  Patent-Protected<br />
                  <span className="text-indigo-600">Innovation</span>
                </h2>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                  Our core technology is protected by a pending patent covering the unique intersection of AI, blockchain, and volunteer management.
                </p>
                <div className="space-y-3">
                  {patentClaims.map((claim, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-200 hover:shadow-sm transition-all duration-200">
                      <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-gray-700 text-sm leading-relaxed">{claim}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>

              {/* Right: badge + tags + roadmap */}
              <FadeUp delay={0.2}>
                {/* Badge */}
                <div className="flex justify-center mb-10">
                  <div className="relative">
                    <div className="w-48 h-48 rounded-full bg-indigo-600 flex flex-col items-center justify-center text-white shadow-2xl shadow-indigo-500/30">
                      <div className="text-4xl mb-2">⚡</div>
                      <div className="text-sm font-bold uppercase tracking-widest">Patent</div>
                      <div className="text-xs text-indigo-200 mt-1">Pending</div>
                      <div className="text-xs font-medium bg-white/20 rounded-full px-3 py-1 mt-2">
                        App #2025-VC-001
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-full animate-morph opacity-20 bg-indigo-400" />
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 justify-center mb-10">
                  {['AI Matching', 'Blockchain', 'ZK Proofs', 'QR Auth', 'Trust Scores', 'Skills Graph', 'Privacy-First'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-full text-sm font-medium bg-indigo-50 border border-indigo-100 text-indigo-700">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Roadmap */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-4">Innovation Roadmap</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Provisional Filing', date: 'Q1 2025', done: true },
                      { label: 'Full Application', date: 'Q2 2025', done: true },
                      { label: 'Prior Art Search', date: 'Q3 2025', done: false },
                      { label: 'Patent Grant', date: 'Q1 2026', done: false },
                    ].map(step => (
                      <div key={step.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${step.done ? 'bg-emerald-500' : 'bg-gray-200'}`}>
                            {step.done && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className="text-sm font-medium text-gray-700">{step.label}</span>
                        </div>
                        <span className={`text-xs font-medium ${step.done ? 'text-emerald-600' : 'text-gray-400'}`}>{step.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ══════════════ CTA ══════════════ */}
        <section className="py-32 px-4 bg-gray-950 relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(79,70,229,0.15) 0%, transparent 70%)' }} />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <FadeUp>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/70 text-xs font-medium mb-8">
                Join 50,000+ Changemakers
              </div>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
                Ready to Make a<br />
                <span className="text-indigo-400">Real Difference?</span>
              </h2>
              <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                Join the world's most intelligent volunteer network. Find your perfect match, earn blockchain credentials, and track your impact — all in one place.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/explore"
                  className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-semibold text-lg overflow-hidden hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Volunteering Free
                    <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-indigo-50 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
                <Link
                  href="/ngo-dashboard"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-200"
                >
                  Register Your NGO
                  <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ══════════════ FOOTER ══════════════ */}
        <Footer />
      </main>
    </>
  );
}
