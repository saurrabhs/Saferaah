import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const colorMap = {
  red: 'text-red-400 bg-red-400/10',
  orange: 'text-orange-400 bg-orange-400/10',
  blue: 'text-blue-400 bg-blue-400/10',
  green: 'text-green-400 bg-green-400/10',
};

export default function StatCard({ label, value, change, trend, color, icon: Icon, index = 0 }) {
  const colors = colorMap[color] || colorMap.green;
  const [textColor, bgColor] = colors.split(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="glass rounded-xl p-5 cursor-default"
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-slate-400 text-sm">{label}</p>
        {Icon && (
          <div className={`p-2 rounded-lg ${bgColor}`}>
            <Icon size={16} className={textColor} />
          </div>
        )}
      </div>
      <p className={`text-3xl font-bold ${textColor}`}>{value}</p>
      <div className="flex items-center gap-1 mt-2">
        {trend === 'up' ? (
          <TrendingUp size={14} className="text-red-400" />
        ) : (
          <TrendingDown size={14} className="text-green-400" />
        )}
        <span className={`text-xs ${trend === 'up' ? 'text-red-400' : 'text-green-400'}`}>
          {change} from yesterday
        </span>
      </div>
    </motion.div>
  );
}
