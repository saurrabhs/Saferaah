import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Database, Cpu, Globe, LayoutDashboard, Bell } from 'lucide-react';

const nodes = [
  {
    icon: Database,
    label: 'Data Sources',
    sub: 'NCRB · Weather · Traffic',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30',
  },
  {
    icon: Cpu,
    label: 'ML Engine',
    sub: 'XGBoost · Random Forest',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/30',
  },
  {
    icon: Globe,
    label: 'Prediction API',
    sub: 'Risk Score · Time Window',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
  },
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    sub: 'Map · Charts · Analytics',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30',
  },
  {
    icon: Bell,
    label: 'Alert System',
    sub: 'Authorities · Actions',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30',
  },
];

function Arrow({ delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ delay, duration: 0.4 }}
      className="hidden md:flex items-center flex-shrink-0 w-10"
    >
      <div className="relative w-full">
        <div className="h-px bg-gradient-to-r from-green-400/60 to-green-400/20 w-full" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0"
          style={{ borderLeft: '6px solid rgba(57,255,20,0.5)', borderTop: '4px solid transparent', borderBottom: '4px solid transparent' }}
        />
        {/* animated pulse dot */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-green-400"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay }}
          style={{ left: 0 }}
        />
      </div>
    </motion.div>
  );
}

export default function ArchitectureDiagram() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-14"
      >
        <span className="text-xs font-semibold tracking-widest text-green-400 uppercase">Architecture</span>
        <h2 className="text-4xl font-black text-white mt-3">System Architecture</h2>
        <p className="text-slate-400 mt-4 max-w-xl mx-auto">
          End-to-end pipeline from raw data ingestion to real-world intervention.
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-0 overflow-x-auto pb-4">
        {nodes.map((node, i) => (
          <div key={node.label} className="flex flex-col md:flex-row items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.12 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`glass rounded-2xl p-5 border ${node.border} flex flex-col items-center text-center w-36 cursor-default`}
            >
              <div className={`p-3 rounded-xl ${node.bg} mb-3`}>
                <node.icon size={20} className={node.color} />
              </div>
              <p className="text-xs font-bold text-white leading-tight">{node.label}</p>
              <p className="text-xs text-slate-500 mt-1 leading-tight">{node.sub}</p>
            </motion.div>
            {i < nodes.length - 1 && <Arrow delay={i * 0.12 + 0.3} />}
          </div>
        ))}
      </div>

      {/* Mobile vertical arrows */}
      <div className="flex md:hidden flex-col items-center gap-1 mt-2">
        {nodes.slice(0, -1).map((_, i) => (
          <div key={i} className="w-px h-6 bg-gradient-to-b from-green-400/40 to-transparent" />
        ))}
      </div>
    </section>
  );
}
