import React, { useState } from 'react';
import { Lightbulb, Zap, Moon, Sun, Map as MapIcon, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [lights, setLights] = useState(Array.from({ length: 15 }, (_, i) => ({ id: i, intensity: 50 })));

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-300 p-8 font-sans">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/20">
            <Lightbulb className="text-black" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">LUMINA</h1>
            <p className="text-[10px] text-yellow-500 uppercase tracking-widest font-bold">AI City Infrastructure</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Moon size={16} className="text-indigo-400" />
            <span className="text-sm font-medium">Night Mode Active</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="lg:col-span-2 glass-card p-8 bg-white/1 border-white/5 relative overflow-hidden min-h-[500px]">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <MapIcon size={18} /> Central District Grid
          </h3>
          
          <div className="grid grid-cols-5 gap-8">
            {lights.map(light => (
              <motion.div 
                key={light.id}
                className="flex flex-col items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-1000 ${
                    light.intensity > 0 ? 'bg-yellow-400/20 text-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)]' : 'bg-white/5 text-slate-700'
                  }`}>
                    <Lightbulb size={24} />
                  </div>
                  {light.intensity > 0 && (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                      className="absolute inset-0 bg-yellow-400/10 rounded-full blur-xl"
                    ></motion.div>
                  )}
                </div>
                <span className="text-[8px] font-bold text-slate-600 uppercase tracking-tighter">ID: {1000 + light.id}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-6 bg-yellow-500/5 border-yellow-500/10">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Energy Saving</span>
              <Zap className="text-yellow-500" size={18} />
            </div>
            <div className="text-4xl font-bold text-white">64.2%</div>
            <p className="text-[10px] text-yellow-600 mt-2 font-bold uppercase tracking-widest">Adaptive Dimming Active</p>
          </div>

          <div className="glass-card p-6 bg-white/2 border-white/5 flex-1">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">AI Analytics</h3>
            <div className="space-y-6">
              {[
                { label: 'Motion Detected', value: 'High (Zone 4)', color: 'text-blue-400' },
                { label: 'Power Grid Load', value: 'Stable', color: 'text-green-400' },
                { label: 'Maintenance Alert', value: 'None', color: 'text-slate-500' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">{item.label}</span>
                  <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-400">
                <Activity size={14} /> Optimization Tip
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed italic">
                Cloud cover detected. Increasing sensor sensitivity in industrial zones.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
