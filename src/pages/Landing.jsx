import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Shield, Map, ArrowRight, Zap, Brain, Bell, ChevronDown } from 'lucide-react';
import HowItWorks from '../components/HowItWorks';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import SDGImpact from '../components/SDGImpact';
import AnimatedCounter from '../components/AnimatedCounter';
import { useRef } from 'react';

const features = [
  {
    icon: Brain,
    title: 'AI Prediction Engine',
    desc: 'XGBoost & Random Forest models trained on NCRB data predict accident black spots 48 hours in advance with 98.2% accuracy.',
    color: 'text-green-400', bg: 'bg-green-400/10',
  },
  {
    icon: Map,
    title: 'Live Risk Map',
    desc: 'Geospatial visualization of high-risk zones updated every 15 minutes. Color-coded markers show real-time danger levels.',
    color: 'text-blue-400', bg: 'bg-blue-400/10',
  },
  {
    icon: Bell,
    title: 'Autonomous Alerts',
    desc: 'Zero-touch alert dispatch to traffic authorities with specific action recommendations — no human trigger needed.',
    color: 'text-red-400', bg: 'bg-red-400/10',
  },
];

function FloatingParticle({ x, y, delay }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-green-400/40"
      style={{ left: `${x}%`, top: `${y}%` }}
      animate={{ y: [0, -40, 0], opacity: [0.2, 0.7, 0.2], scale: [1, 1.5, 1] }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

const particles = Array.from({ length: 25 }, (_, i) => ({
  x: Math.random() * 100, y: Math.random() * 100, delay: Math.random() * 3,
}));

export default function Landing() {
  const navigate = useNavigate();
  const featRef = useRef(null);
  const featInView = useInView(featRef, { once: true, margin: '-60px' });

  return (
    <div className="min-h-screen bg-[#020817] overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => <FloatingParticle key={i} {...p} />)}
        <div className="absolute inset-0 animated-gradient opacity-60" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(57,255,20,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Radial glow center */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-green-400/5 blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Shield className="text-green-400 w-7 h-7" />
          <span className="text-xl font-black neon-text">SafeRaah</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={() => navigate('/map')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-green-400/40 text-green-400 text-sm font-medium hover:bg-green-400/10 transition-all"
          >
            Live Map <ArrowRight size={14} />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-16 pb-28 min-h-[90vh]">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs text-green-400 font-semibold tracking-wide"
        >
          <Zap size={12} className="animate-pulse" />
          AI-Powered Road Safety Intelligence · India
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] max-w-4xl"
        >
          Predict.{' '}
          <span className="neon-text">Prevent.</span>{' '}
          Protect.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg text-slate-400 max-w-2xl leading-relaxed"
        >
          SafeRaah uses machine learning to identify road accident black spots{' '}
          <span className="text-white font-medium">48 hours before they happen</span> — automatically alerting
          authorities and saving lives before tragedy strikes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 rounded-xl bg-green-400 text-black font-bold text-base hover:bg-green-300 transition-all shadow-lg shadow-green-400/30 flex items-center justify-center gap-2"
          >
            <Map size={18} /> Explore Risk Dashboard
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/map')}
            className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-medium text-base hover:border-green-400/40 transition-all flex items-center justify-center gap-2"
          >
            <Shield size={18} /> View Live Risk Map
          </motion.button>
        </motion.div>

        {/* Hero stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-3xl"
        >
          {[
            { val: 98.2, suf: '%', label: 'Model Accuracy' },
            { val: 48, suf: 'hr', label: 'Prediction Window' },
            { val: 24, suf: '', label: 'High-Risk Zones' },
            { val: 0, suf: '', label: 'Manual Alerts Needed', zero: 'Zero' },
          ].map(({ val, suf, label, zero }) => (
            <div key={label} className="glass rounded-xl p-4 text-center">
              <p className="text-2xl font-black neon-text">
                {zero ? zero : <AnimatedCounter target={val} suffix={suf} />}
              </p>
              <p className="text-xs text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
        >
          <span className="text-xs">Scroll to explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </section>

      {/* Feature cards */}
      <section ref={featRef} className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={featInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                <f.icon size={22} className={f.color} />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <div className="relative z-10">
        <HowItWorks />
      </div>

      {/* Architecture */}
      <div className="relative z-10">
        <ArchitectureDiagram />
      </div>

      {/* SDG Impact */}
      <div className="relative z-10">
        <SDGImpact />
      </div>

      {/* Final CTA */}
      <section className="relative z-10 py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-4xl font-black text-white mb-4">
            Ready to see it in action?
          </h2>
          <p className="text-slate-400 mb-8">
            Explore the live dashboard, interact with the risk map, and simulate AI predictions in real time.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            className="px-10 py-4 rounded-xl bg-green-400 text-black font-bold text-lg hover:bg-green-300 transition-all shadow-xl shadow-green-400/30 inline-flex items-center gap-2"
          >
            Open Live Dashboard <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6 text-center text-xs text-slate-600">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Shield size={14} className="text-green-400/50" />
          <span className="text-green-400/50 font-semibold">SafeRaah</span>
        </div>
        <p>AI Road Accident Black Spot Predictor · Built for India's roads · Aligned with UN SDGs</p>
      </footer>
    </div>
  );
}
