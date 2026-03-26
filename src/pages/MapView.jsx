import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { MapPin, X, Zap, Clock, AlertTriangle, Navigation } from 'lucide-react';
import { riskZones } from '../utils/mockData';
import 'leaflet/dist/leaflet.css';

const riskColors = { high: '#ef4444', medium: '#eab308', low: '#39ff14' };
const riskLabels = { high: 'High Risk', medium: 'Moderate Risk', low: 'Safe Zone' };

const riskCardStyle = {
  high: 'border-red-400/40 shadow-red-400/10',
  medium: 'border-yellow-400/40 shadow-yellow-400/10',
  low: 'border-green-400/40 shadow-green-400/10',
};
const riskTextColor = { high: 'text-red-400', medium: 'text-yellow-400', low: 'text-green-400' };
const riskBadge = {
  high: 'bg-red-400/15 text-red-400 border border-red-400/30',
  medium: 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/30',
  low: 'bg-green-400/15 text-green-400 border border-green-400/30',
};

export default function MapView() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? riskZones : riskZones.filter(z => z.risk === filter);
  const counts = { high: riskZones.filter(z => z.risk === 'high').length, medium: riskZones.filter(z => z.risk === 'medium').length, low: riskZones.filter(z => z.risk === 'low').length };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Live Risk Map</h1>
          <p className="text-slate-400 text-sm mt-1">AI-predicted accident black spots — updated every 15 minutes</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'high', 'medium', 'low'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                filter === f
                  ? 'bg-green-400/20 text-green-400 border border-green-400/40'
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {f === 'all' ? `All (${riskZones.length})` : `${f} (${counts[f]})`}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 flex-wrap">
        {[['high', '#ef4444', 'High Risk — Deploy immediately'],
          ['medium', '#eab308', 'Moderate — Monitor closely'],
          ['low', '#39ff14', 'Safe — Standard patrol']].map(([key, color, label]) => (
          <div key={key} className="flex items-center gap-2 text-xs text-slate-400">
            <span className="relative flex-shrink-0">
              <span className="block w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
              {key === 'high' && (
                <span className="absolute inset-0 rounded-full animate-ping opacity-50" style={{ backgroundColor: color }} />
              )}
            </span>
            {label}
          </div>
        ))}
      </div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl overflow-hidden neon-border shadow-xl shadow-green-400/5"
        style={{ height: '480px' }}
      >
        <MapContainer
          center={[28.6139, 77.2090]}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />
          {filtered.map(zone => (
            <CircleMarker
              key={zone.id}
              center={[zone.lat, zone.lng]}
              radius={zone.risk === 'high' ? 16 : zone.risk === 'medium' ? 11 : 8}
              pathOptions={{
                color: riskColors[zone.risk],
                fillColor: riskColors[zone.risk],
                fillOpacity: zone.risk === 'high' ? 0.75 : 0.6,
                weight: zone.risk === 'high' ? 3 : 2,
              }}
              eventHandlers={{ click: () => setSelected(zone) }}
            >
              <Popup>
                <div style={{
                  background: '#0f172a', color: '#e2e8f0', padding: '10px 12px',
                  borderRadius: '10px', minWidth: '200px', border: `1px solid ${riskColors[zone.risk]}40`
                }}>
                  <p style={{ fontWeight: '700', marginBottom: '6px', fontSize: '13px' }}>{zone.location}</p>
                  <p style={{ color: riskColors[zone.risk], fontSize: '12px', fontWeight: '600' }}>
                    Risk Score: {zone.score}/100
                  </p>
                  <p style={{ color: '#94a3b8', fontSize: '11px', marginTop: '3px' }}>⏱ {zone.timeWindow}</p>
                  <p style={{ color: '#94a3b8', fontSize: '11px', marginTop: '2px' }}>⚡ {zone.action}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </motion.div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`glass rounded-2xl p-5 border shadow-lg ${riskCardStyle[selected.risk]}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-slate-400" />
                <h3 className="font-bold text-white">{selected.location}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${riskBadge[selected.risk]}`}>
                  {riskLabels[selected.risk]}
                </span>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: AlertTriangle, label: 'Risk Score', value: `${selected.score}/100`, color: riskTextColor[selected.risk] },
                { icon: Clock, label: 'Peak Window', value: selected.timeWindow, color: 'text-white' },
                { icon: Zap, label: 'Recommended Action', value: selected.action, color: 'text-white' },
                { icon: Navigation, label: 'Weather Factor', value: selected.weather, color: 'text-blue-400' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="glass rounded-xl p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon size={12} className="text-slate-500" />
                    <p className="text-xs text-slate-500">{label}</p>
                  </div>
                  <p className={`text-sm font-bold ${color}`}>{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Zone list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((zone, i) => (
          <motion.button
            key={zone.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => setSelected(zone)}
            className={`glass rounded-xl p-3 text-left border transition-all hover:scale-[1.02] ${
              selected?.id === zone.id ? riskCardStyle[zone.risk] : 'border-white/5'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="relative flex-shrink-0">
                  <span className="block w-2 h-2 rounded-full" style={{ backgroundColor: riskColors[zone.risk] }} />
                  {zone.risk === 'high' && (
                    <span className="absolute inset-0 rounded-full animate-ping opacity-60" style={{ backgroundColor: riskColors[zone.risk] }} />
                  )}
                </span>
                <span className="text-xs font-medium text-white truncate">{zone.location}</span>
              </div>
              <span className={`text-xs font-bold flex-shrink-0 ml-2 ${riskTextColor[zone.risk]}`}>{zone.score}</span>
            </div>
            <p className="text-xs text-slate-500 mt-1 ml-4">{zone.timeWindow}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
