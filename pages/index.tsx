import { useRef, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, ChevronDown, Building2,
  Brain, FileSearch, MessageSquare, Star, CheckCircle, Sparkles, Zap
} from 'lucide-react';
import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import AIAssistant from '../src/components/AIAssistant';
import { opportunities, testimonials, impactStats, categoryColors } from '../src/lib/data';

function useCounter(target: number, duration: number = 2000) {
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
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return { count, ref };
}

function AnimatedStat({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const { count, ref } = useCounter(value);
  const display = value >= 1000000
    ? (count / 1000000).toFixed(1) + 'M'
    : value >= 1000
    ? (count / 1000).toFixed(0) + 'K'
    : count.toString();
  return (
    <div className="text-center">
      <span ref={ref} className="text-4xl md:text-5xl font-black gradient-text block">{display}{suffix}</span>
      <span className="text-gray-400 text-sm mt-1 block">{label}</span>
    </div>
  );
}

const Orb = ({ style }: { style: React.CSSProperties }) => (
  <div className="absolute rounded-full blur-3xl opacity-20 pointer-events-none" style={style} />
);

const steps = [
  { icon: Brain, title: 'Create Profile & Add Skills', description: 'Build your volunteer profile with skills, availability, and causes you care about. Our AI learns what makes you unique.', color: 'from-blue-400 to-cyan-400', step: '01' },
  { icon: Sparkles, title: 'AI Matches You to Opportunities', description: 'Our intelligent algorithm analyzes 40+ data points to surface the perfect matches with 90%+ accuracy.', color: 'from-green-400 to-emerald-400', step: '02' },
  { icon: Star, title: 'Volunteer & Track Your Impact', description: 'Apply, volunteer, and watch your Impact Score grow. Earn verified credentials recognized by employers worldwide.', color: 'from-purple-400 to-pink-400', step: '03' },
];

const aiFeatures = [
  { icon: Brain, title: 'Smart Matching', description: 'Our AI analyzes your skills, values, location, and schedule to match you with opportunities where you\'ll thrive and maximize impact.', border: 'border-blue-500/20', iconColor: 'text-blue-400', iconBg: 'bg-blue-500/20' },
  { icon: FileSearch, title: 'Resume Analyzer', description: 'Upload your resume and our AI extracts skills, experiences, and competencies to build a comprehensive volunteer profile instantly.', border: 'border-purple-500/20', iconColor: 'text-purple-400', iconBg: 'bg-purple-500/20' },
  { icon: MessageSquare, title: 'AI Assistant', description: 'Chat with Vera, your personal volunteer matching assistant. Get recommendations, answer questions, and find your perfect cause 24/7.', border: 'border-green-500/20', iconColor: 'text-green-400', iconBg: 'bg-green-500/20' },
];

export default function Home() {
  const featuredOpportunities = opportunities.slice(0, 6);
  return (
    <>
      <Head>
        <title>VolunteerConnect — AI-Powered Volunteer & Impact Matching</title>
        <meta name="description" content="Connect with NGOs that need your skills. AI-powered matching for meaningful volunteering." />
      </Head>
      <Navbar />
      <main className="bg-dark-900 overflow-hidden">
        {/* HERO */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16">
          <Orb style={{ width: 600, height: 600, top: -100, left: -200, background: 'radial-gradient(circle, #22c55e, transparent)' }} />
          <Orb style={{ width: 400, height: 400, top: 100, right: -100, background: 'radial-gradient(circle, #10b981, transparent)' }} />
          <Orb style={{ width: 300, height: 300, bottom: 0, left: '50%', transform: 'translateX(-50%)', background: 'radial-gradient(circle, #6366f1, transparent)' }} />
          <div className="absolute inset-0 noise" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-8">
              <Zap className="w-4 h-4" /> AI-Powered Volunteer Matching Platform
              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-xs">New</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight mb-6">
              Connect. Volunteer. <span className="gradient-text">Transform Lives.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Our AI matches your unique skills to NGOs that need them most. Find meaningful volunteer opportunities, track your impact, and change the world — one matched skill at a time.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link href="/explore" className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-lg hover:from-green-400 hover:to-emerald-400 shadow-xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 active:scale-95 transition-all duration-200">
                Find Opportunities <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/ngo-dashboard" className="flex items-center gap-2 px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/10 transition-all duration-200">
                Post for NGO <Building2 className="w-5 h-5" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 glass rounded-2xl px-6 py-6">
              {[{ value: '50K+', label: 'Volunteers' }, { value: '2K+', label: 'NGOs' }, { value: '180+', label: 'Countries' }, { value: '1M+', label: 'Hours' }].map((stat, i) => (
                <div key={stat.label} className={`text-center ${i < 3 ? 'md:border-r md:border-white/10' : ''}`}>
                  <div className="text-2xl font-black gradient-text">{stat.value}</div>
                  <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
            <span className="text-xs">Scroll to explore</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Simple Process</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">How It Works</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">From signup to impact in three simple steps</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <motion.div key={step.step} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ y: -8 }} className="glass rounded-2xl p-8 text-center group cursor-default">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-xs font-bold text-gray-600 mb-2">STEP {step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED OPPORTUNITIES */}
        <section className="py-24 px-4 bg-dark-800/50">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Top Picks</span>
                <h2 className="text-4xl font-black text-white mt-2">Featured Opportunities</h2>
                <p className="text-gray-400 mt-2">High-impact roles matched to your skills</p>
              </div>
              <Link href="/explore" className="flex items-center gap-2 text-green-400 hover:text-green-300 font-medium transition-colors group">
                View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {featuredOpportunities.map((opp, i) => (
                <motion.div key={opp.id} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6 }} className="flex-shrink-0 w-72 glass rounded-2xl p-6 group hover:border-green-500/30 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${opp.ngoColor} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>{opp.ngoInitials}</div>
                    <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[opp.category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>{opp.category}</span>
                  </div>
                  <h3 className="font-bold text-white text-base mb-1 group-hover:text-green-400 transition-colors line-clamp-2">{opp.title}</h3>
                  <p className="text-gray-500 text-xs mb-3">{opp.ngo}</p>
                  <p className="text-gray-400 text-xs mb-4">{opp.location}{opp.remote ? ' • Remote' : ''}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-400">AI Match Score</span>
                      <span className="text-green-400 font-bold">{opp.matchScore}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: `${opp.matchScore}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" />
                    </div>
                  </div>
                  <Link href="/explore" className="block w-full py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold text-center hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-200">Apply Now</Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACT STATS */}
        <section className="py-24 px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
          <Orb style={{ width: 500, height: 500, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(34,197,94,0.15), transparent)' }} />
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Global Impact</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Numbers That Inspire</h2>
              <p className="text-gray-400 text-lg">Real impact, powered by a global community</p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: impactStats.volunteers, label: 'Active Volunteers' },
                { value: impactStats.ngos, label: 'Partner NGOs' },
                { value: impactStats.countries, label: 'Countries', suffix: '+' },
                { value: impactStats.hoursImpact, label: 'Hours Volunteered' },
              ].map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass rounded-2xl p-8">
                  <AnimatedStat value={stat.value} label={stat.label} suffix={stat.suffix} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI FEATURES */}
        <section className="py-24 px-4 bg-dark-800/30">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Powered by AI</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Intelligence Behind the Impact</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">Cutting-edge AI technology that makes every volunteer match meaningful</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {aiFeatures.map((feature, i) => (
                <motion.div key={feature.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ y: -8, scale: 1.02 }} className={`glass rounded-2xl p-8 border ${feature.border} group cursor-default transition-all duration-300`}>
                  <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
                  <div className={`mt-6 flex items-center gap-2 text-sm font-medium ${feature.iconColor} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Stories</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 mb-4">Impact in Their Words</h2>
              <p className="text-gray-400 text-lg">Real experiences from our global community</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <motion.div key={testimonial.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ y: -6 }} className="glass rounded-2xl p-8 group hover:border-green-500/20 transition-all duration-300">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold">{testimonial.avatar}</div>
                    <div>
                      <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                      <div className="text-gray-500 text-xs">{testimonial.role} · {testimonial.organization}</div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-green-400 text-xs font-medium">
                    <CheckCircle className="w-3.5 h-3.5" /> {testimonial.impact}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 relative overflow-hidden">
          <Orb style={{ width: 600, height: 600, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent)' }} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <span className="text-green-400 text-sm font-semibold uppercase tracking-widest">Get Started Free</span>
              <h2 className="text-4xl md:text-6xl font-black text-white mt-4 mb-6 leading-tight">Ready to Make a <span className="gradient-text">Difference?</span></h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">Join 50,000+ volunteers already making an impact. Find your perfect opportunity in under 5 minutes with AI matching.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/explore" className="group flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-lg hover:from-green-400 hover:to-emerald-400 shadow-xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 active:scale-95 transition-all">
                  Start Volunteering <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/ngo-dashboard" className="flex items-center gap-2 px-10 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/10 transition-all">
                  I&apos;m an NGO <Building2 className="w-5 h-5" />
                </Link>
              </div>
              <p className="text-gray-600 text-sm mt-6">Free forever for volunteers • No credit card required</p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}