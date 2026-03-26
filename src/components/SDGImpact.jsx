import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Building2, Lightbulb, TrendingDown } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const sdgs = [
  {
    icon: Heart,
    code: 'SDG 3.6',
    title: 'Good Health & Well-being',
    desc: 'Halve global road traffic deaths. SafeRaah directly targets the 1.5 lakh annual road fatalities in India by predicting and preventing accidents before they occur.',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
  },
  {
    icon: Building2,
    code: 'SDG 11',
    title: 'Sustainable Cities',
    desc: 'Make cities safe and resilient. AI-driven infrastructure intelligence enables smarter urban traffic management and proactive safety interventions.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
  },
  {
    icon: Lightbulb,
    code: 'SDG 9',
    title: 'Industry & Innovation',
    desc: 'Build resilient infrastructure through innovation. SafeRaah demonstrates how ML and open data can transform public safety systems at scale.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
  },
];

const impactStats = [
  { value: 150000, suffix: '+', label: 'Annual road deaths in India', color: 'text-red-400' },
  { value: 70, suffix: '%', label: 'Accidents at predictable black spots', color: 'text-yellow-400' },
  { value: 48, suffix: 'hr', label: 'Advance prediction window', color: 'text-green-400' },
  { value: 0, suffix: '', label: 'Manual intervention needed for alerts', color: 'text-blue-400', prefix: '' },
];

export default function SDGImpact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      {/* Impact stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest text-green-400 uppercase">Real-World Impact</span>
        <h2 className="text-4xl font-black text-white mt-3">The Numbers That Matter</h2>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {impactStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <p className={`text-4xl font-black ${stat.color}`}>
              {inView && (
                stat.value === 0
                  ? <span>Zero</span>
                  : <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              )}
            </p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* SDG Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-semibold tracking-widest text-green-400 uppercase">UN Sustainable Development Goals</span>
        <h2 className="text-4xl font-black text-white mt-3">Aligned with Global Goals</h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto">
          SafeRaah isn't just a tech product — it's a contribution to humanity's most critical safety targets.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sdgs.map((sdg, i) => (
          <motion.div
            key={sdg.code}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 + i * 0.15 }}
            whileHover={{ y: -6 }}
            className={`glass rounded-2xl p-6 border ${sdg.border} cursor-default`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-xl ${sdg.bg}`}>
                <sdg.icon size={20} className={sdg.color} />
              </div>
              <div>
                <p className={`text-xs font-bold ${sdg.color}`}>{sdg.code}</p>
                <p className="text-sm font-semibold text-white">{sdg.title}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{sdg.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom callout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-12 glass rounded-2xl p-8 border border-green-400/20 text-center"
      >
        <TrendingDown size={32} className="text-green-400 mx-auto mb-4" />
        <p className="text-2xl font-black text-white">
          If SafeRaah prevents just <span className="neon-text">10%</span> of predictable accidents —
        </p>
        <p className="text-slate-400 mt-2 text-lg">
          that's <span className="text-green-400 font-bold">10,500+ lives saved</span> every year in India alone.
        </p>
      </motion.div>
    </section>
  );
}
