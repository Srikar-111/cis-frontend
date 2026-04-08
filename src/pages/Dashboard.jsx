import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { io } from 'socket.io-client';
import { Activity, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

// Neon cyberpunk palette
const COLORS = ['#10b981', '#ef4444', '#0ea5e9', '#a855f7'];

export default function Dashboard() {
  const [data, setData] = useState({ summary: {}, history: [], trendData: [] });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.get('https://cloudtest-backend.onrender.com/api/dashboard/summary');
      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Dashboard fetch error", error);
    }
  };

  useEffect(() => {
    fetchData();
    const socket = io('https://cloudtest-backend.onrender.com');
    socket.on('test-completed', () => {
      fetchData(); 
    });
    return () => socket.disconnect();
  }, []);

  if (loading) return (
    <div className="h-[80vh] flex flex-col justify-center items-center">
      <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin shadow-[0_0_30px_rgba(59,130,246,0.5)]"></div>
      <h2 className="mt-8 text-xl font-display font-medium text-slate-300 tracking-widest animate-pulse">BOOTING TELEMETRY ENGINE</h2>
    </div>
  );

  const { summary, trendData } = data;

  const pieData = [
    { name: 'Pass', value: summary.passedTests },
    { name: 'Fail', value: summary.failedTests }
  ];

  return (
    <div className="space-y-10 font-sans">
      <div className="flex flex-col gap-6 animate-slide-up pb-6 border-b border-white/[0.05]">
        <div className="flex justify-between items-end flex-wrap gap-4 beam p-4 rounded-2xl border border-white/5">
          <div>
            <h1 className="text-5xl font-display font-black gradient-text mb-3 tracking-tight">Cloud Telemetry</h1>
            <p className="text-slate-300 text-lg max-w-2xl">Live test observability cockpit with deployment-aware intelligence.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Live Sync', color: 'emerald', icon: Activity },
              { label: 'Zero Downtime', color: 'sky', icon: CheckCircle },
              { label: 'Shielded', color: 'purple', icon: TrendingUp },
            ].map((chip, idx) => (
              <span key={idx} className="pill px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-white/90 flex items-center gap-2">
                <chip.icon size={14} className={`text-${chip.color}-300`} />
                {chip.label}
              </span>
            ))}
          </div>
        </div>
        <div className="px-6 py-3 glass-card card-elevated rounded-2xl flex items-center gap-4 orbit">
          <span className="relative flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 shadow-[0_0_20px_rgba(16,185,129,1)]"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></span>
          </span>
          <span className="text-sm font-bold text-emerald-400 tracking-[0.2em] uppercase drop-shadow border border-emerald-500/20 px-2 py-1 rounded bg-emerald-900/30">Live Sync</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Activity, label: 'Total Executions', value: summary.totalTests, color: 'text-sky-400', dropShadow: 'drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]', bgPath: 'from-sky-500/10 to-transparent' },
          { icon: CheckCircle, label: 'Passed Tests', value: summary.passedTests, color: 'text-emerald-400', dropShadow: 'drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]', bgPath: 'from-emerald-500/10 to-transparent' },
          { icon: XCircle, label: 'Failed Tests', value: summary.failedTests, color: 'text-rose-400', dropShadow: 'drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]', bgPath: 'from-rose-500/10 to-transparent' },
          { icon: TrendingUp, label: 'Success Rate (%)', value: summary.successRate, color: 'text-purple-400', dropShadow: 'drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]', bgPath: 'from-purple-500/10 to-transparent' }
        ].map((stat, i) => (
          <div key={i} className={`glass-card card-elevated tilt p-8 rounded-3xl relative overflow-hidden group hover:bg-white/[0.04] transition-all hover:-translate-y-2 hover:shadow-[0_15px_40px_-5px_rgba(0,0,0,0.6)] animate-slide-up opacity-0`} style={{ animationDelay: `${i * 150}ms` }}>
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${stat.bgPath} blur-[30px] -z-10 group-hover:scale-150 transition-transform duration-500`}></div>
            <div className={`p-4 rounded-2xl bg-slate-900/80 w-min mb-6 border border-white/5 ${stat.color} ${stat.dropShadow} group-hover:scale-110 transition-transform shadow-xl`}>
              <stat.icon size={28} />
            </div>
            <h3 className="text-slate-400 font-display text-sm font-semibold mb-2 uppercase tracking-[0.1em]">{stat.label}</h3>
            <p className="text-5xl font-black text-white tracking-tighter drop-shadow-md">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Pass / Fail Pie Chart - Coverage */}
        <div className="glass-card card-elevated p-8 rounded-3xl h-[450px] relative animate-slide-up opacity-0 group" style={{ animationDelay: '600ms' }}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-[80px] -z-10"></div>
          <h2 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,1)]"></div>
             Test Verdict Distribution
          </h2>
          <p className="text-sm font-medium text-slate-500 mb-8 tracking-wide">Pass / Fail ratio across all infrastructure layers</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="transparent"
                  cornerRadius={8}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: '#94a3b8', fontSize: '14px', fontFamily: 'var(--font-display)', fontWeight: '500' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Execution Time Trends */}
        <div className="glass-card card-elevated p-8 rounded-3xl h-[450px] relative animate-slide-up opacity-0" style={{ animationDelay: '750ms' }}>
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[80px] -z-10"></div>
          <h2 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,1)]"></div>
             Execution Latency (ms)
          </h2>
          <p className="text-sm font-medium text-slate-500 mb-8 tracking-wide">Performance latency for specific resource targets</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} tickLine={false} axisLine={false} className="hidden sm:block" />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} tick={{fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff' }}
                />
                <Bar dataKey="time" fill="url(#colorPurple)" radius={[6, 6, 0, 0]} />
                <defs>
                   <linearGradient id="colorPurple" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                     <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                   </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stability Over Time */}
        <div className="glass-card card-elevated p-8 rounded-3xl h-[450px] lg:col-span-2 relative animate-slide-up opacity-0" style={{ animationDelay: '900ms' }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-sky-500/5 rounded-full blur-[100px] -z-10"></div>
          <h2 className="text-xl font-display font-semibold text-white mb-2 flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,1)]"></div>
            Latency Historical Trend
          </h2>
          <p className="text-sm font-medium text-slate-500 mb-8 tracking-wide">Macro-level observability tracking test robustness over continuous deployments.</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} tick={{fontSize: 12}}/>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}
                />
                <Line type="monotone" dataKey="time" stroke="#0ea5e9" strokeWidth={4} dot={{r: 5, fill: '#0f172a', stroke: '#0ea5e9', strokeWidth: 3}} activeDot={{r: 8, fill: '#fff', stroke: '#0ea5e9', strokeWidth: 3, filter: 'drop-shadow(0px 0px 10px rgba(14,165,233,0.8))'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
