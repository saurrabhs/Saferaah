import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Database, Cpu, Target, Bell } from 'lucide-react';

const steps = [
  {
    icon: Database,
    step: '01',
    title: 'Data Collection',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30',
    glow: 'shadow-blue-400/20',
    points: ['NCRB historical accident records', 'Real-time weather APIs', 'Traffic density feeds', 'Road geometry & signage data'],
  },
  {
    icon: Cpu,
    step: '02',
    title: 'AI Processing',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/30',
    glow: 'shadow-purple-400/20',
    points: ['XGBoost & Random Forest models', 'Feature engineering pipeline', 'Temporal risk scoring', '48-hour prediction window'],
  },
  {
    icon: Target,
    step: '03',
    title: 'Prediction Output',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
    glow: 'shadow-green-400/20',
    points: ['Black spot coordinates', 'Risk score (0–100)', 'Peak danger time window', 'Confidence interval'],
  },
  {
    icon: Bell,
    step: '04',
    title: 'Action Layer',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30',
    glow: 'shadow-red-400/20',
    points: ['Auto-alerts to authorities', 'Suggested interventions', 'Patrol deployment routing', 'Signage & speed control'],
  },
];

function Connector({ index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  if (index >= steps.length - 1) return null;
  return (
    <div ref={ref} className="hidden lg:flex items-center justify-center flex-shrink-0 w-12">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
        className="w-full h-0.5 bg-gradient-to-r from-green-400/60 to-green-400/20 origin-left"
      />
    </div>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest text-green-400 uppercase">The System</span>
        <h2 className="text-4xl font-black text-white mt-3">How SafeRaah Works</h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto">
          From raw data to life-saving action — a fully automated prediction pipeline.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-stretch gap-0">
        {steps.map((s, i) => (
          <div key={s.step} className="flex flex-col lg:flex-row items-stretch flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className={`flex-1 glass rounded-2xl p-6 border ${s.border} shadow-lg ${s.glow} cursor-default`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${s.bg}`}>
                  <s.icon size={22} className={s.color} />
                </div>
                <span className={`text-4xl font-black opacity-20 ${s.color}`}>{s.step}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-3">{s.title}</h3>
              <ul className="space-y-2">
                {s.points.map(p => (
                  <li key={p} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.bg.replace('/10', '')} ${s.color.replace('text-', 'bg-')}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
            <Connector index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
