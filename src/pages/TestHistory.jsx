import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Clock, CheckCircle2, XCircle, FileText, CalendarClock } from 'lucide-react';

export default function TestHistory() {
  const [history, setHistory] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    axios.get('https://cloudtest-backend.onrender.com/api/dashboard/summary')
      .then(res => setHistory(res.data.history.reverse()))
      .catch(err => console.error(err));
  }, []);

  const filtered = history.filter(run => {
    if (filterType !== 'All' && run.type !== filterType) return false;
    if (filterStatus !== 'All' && run.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="space-y-10 animate-fade-in max-w-7xl mx-auto mt-6">
      <div className="flex justify-between items-end border-b border-white/[0.05] pb-8 relative">
        <div className="absolute top-0 right-10 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full mix-blend-screen -z-10 pointer-events-none"></div>
        <div>
          <h1 className="text-5xl font-display font-black gradient-text mb-4 tracking-tight drop-shadow-md">Execution Manifest</h1>
          <p className="text-slate-400 text-lg">Immutable audit log mapping automated CI/CD pipeline triggers and infrastructure deployments.</p>
        </div>
        <div className="hidden md:flex gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-white/80">
          {['Signed', 'Replay Safe', 'Tamper Evident'].map(label => (
            <span key={label} className="badge-chip px-3 py-1 rounded-full backdrop-blur-md">{label}</span>
          ))}
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="glass-card card-elevated px-5 py-3 rounded-2xl flex items-center gap-3 hover:bg-white/5 transition-colors group cursor-pointer border-t border-white/10">
          <Filter size={18} className="text-sky-400 group-hover:scale-110 transition-transform" />
          <select
            className="bg-transparent text-white outline-none cursor-pointer font-display tracking-widest uppercase text-sm font-semibold appearance-none pr-4"
            value={filterType} onChange={e => setFilterType(e.target.value)}
          >
            <option value="All" className="bg-slate-900 text-slate-300">All Topologies</option>
            <option value="Unit" className="bg-slate-900 text-slate-300">Unit Tests</option>
            <option value="Integration" className="bg-slate-900 text-slate-300">Integration</option>
          </select>
        </div>

        <div className="glass-card card-elevated px-5 py-3 rounded-2xl flex items-center gap-3 hover:bg-white/5 transition-colors group cursor-pointer border-t border-white/10">
          <CheckCircle2 size={18} className="text-emerald-400 group-hover:scale-110 transition-transform" />
          <select
            className="bg-transparent text-white outline-none cursor-pointer font-display tracking-widest uppercase text-sm font-semibold appearance-none pr-4"
            value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
          >
            <option value="All" className="bg-slate-900 text-slate-300">Any Verdict</option>
            <option value="Pass" className="bg-slate-900 text-emerald-400">Passed</option>
            <option value="Fail" className="bg-slate-900 text-rose-400">Failed</option>
          </select>
        </div>
      </div>

      <div className="glass-card card-elevated rounded-3xl overflow-hidden shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/[0.08] text-xs font-display font-bold tracking-[0.2em] text-slate-400 uppercase">
              <th className="px-8 py-6 rounded-tl-3xl">Vector Hash</th>
              <th className="px-6 py-6">Target Component</th>
              <th className="px-6 py-6">Topology</th>
              <th className="px-6 py-6 text-center">Verdict</th>
              <th className="px-6 py-6 text-right">Latency</th>
              <th className="px-8 py-6 text-right rounded-tr-3xl">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((run, i) => (
              <tr key={i} className={`border-b border-white/5 opacity-0 animate-fade-in hover:bg-sky-500/[0.03] transition-colors group ${i % 2 === 0 ? '' : 'bg-black/10'}`} style={{ animationDelay: `${(i % 15) * 60}ms` }}>
                <td className="px-8 py-5 text-slate-400 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-slate-500 group-hover:text-sky-400 transition-colors" />
                    <span className="text-slate-300">TX</span>-<span className="text-sky-300/70">{run.id.toString().padStart(6, '0')}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-white font-medium text-sm drop-shadow-sm">{run.name}</td>
                <td className="px-6 py-5 text-slate-400">
                  <span className="px-3 py-1.5 bg-slate-900/80 rounded-lg text-xs font-semibold tracking-wider font-display drop-shadow border border-white/5 shadow-inner">{run.type}</span>
                </td>
                <td className="px-6 py-5 text-center">
                  {run.status === 'Pass' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                      <CheckCircle2 size={14} /> Passed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-black uppercase tracking-widest shadow-[0_0_10px_rgba(244,63,94,0.1)]">
                      <XCircle size={14} /> Failed
                    </span>
                  )}
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="font-mono text-sm text-slate-300 bg-white/5 px-2 py-1 rounded-md border border-white/5">{run.executionTime}ms</span>
                </td>
                <td className="px-8 py-5 text-right text-slate-400 text-sm flex items-center justify-end gap-3 font-medium">
                  <CalendarClock size={16} className="text-slate-500" />
                  {new Date(run.timestamp).toLocaleString(undefined, {
                    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
                  })}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="6" className="px-8 py-20 text-center text-slate-500 bg-black/10 font-display tracking-widest uppercase">
                  No execution traces match your rigorous criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
