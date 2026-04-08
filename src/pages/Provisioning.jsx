import React, { useState } from 'react';
import axios from 'axios';
import { Server, HardDrive, CheckCircle2, Cpu, Activity, LayoutTemplate, CircuitBoard } from 'lucide-react';

export default function Provisioning() {
  const [type, setType] = useState('VM');
  const [success, setSuccess] = useState(false);

  const [vmName, setVmName] = useState('');
  const [cores, setCores] = useState('0');
  const [ram, setRam] = useState('0');
  const [os, setOs] = useState('Ubuntu 22.04 LTS');
  
  const [storageSize, setStorageSize] = useState('0');
  const [storageType, setStorageType] = useState('SSD');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);

    let details = type === 'VM' 
      ? { name: vmName, cores: parseInt(cores), ram: parseInt(ram), os: os }
      : { size: parseInt(storageSize), type: storageType };

    try {
      await axios.post('https://cloudtest-backend.onrender.com/api/resource', { type, details });
      setSuccess(true);
      setVmName(''); setCores(''); setRam(''); setStorageSize('');
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      alert('Error triggering provision: ' + error.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fade-in mt-6">
      
      <div className="animate-slide-up text-center mb-12">
         <h1 className="text-5xl font-display font-black gradient-text mb-4 tracking-tight drop-shadow-md">Deployment Engine</h1>
         <p className="text-slate-400 text-lg max-w-2xl mx-auto">Configure and deploy secure Cloud Infrastructure. All manifests are rigorously validated by the integrated CI/CD pipeline prior to final execution.</p>
      </div>

      <div className="glass-card card-elevated rounded-2xl px-6 py-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center glow-ring">
            <CheckCircle2 className="text-emerald-400" size={22} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-bold">Pipeline</p>
            <p className="text-white font-semibold">Lint → Validate → Provision → Observe</p>
          </div>
        </div>
        <div className="flex gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-white/80">
          {['Blueprint', 'Security', 'Quota', 'Observability'].map((item, idx) => (
            <span key={item} className="badge-chip px-3 py-1 rounded-full backdrop-blur-md">{item}</span>
          ))}
        </div>
      </div>

      <div className="flex gap-6 mb-12 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <button 
          className={`relative overflow-hidden flex-1 p-8 rounded-3xl border transition-all duration-300 group ${type === 'VM' ? 'bg-sky-500/10 border-sky-400/50 shadow-[0_0_30px_rgba(14,165,233,0.2)]' : 'glass-card card-elevated border-white/5 opacity-70 hover:opacity-100'}`}
          onClick={() => setType('VM')}
        >
          {type === 'VM' && <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/20 blur-[30px] rounded-full scale-150 -z-10"></div>}
          <div className={`p-4 rounded-2xl w-min mx-auto mb-4 border transition-transform group-hover:scale-110 ${type === 'VM' ? 'bg-sky-500/20 border-sky-400/30 text-sky-400 shadow-[inset_0_0_15px_rgba(14,165,233,0.3)]' : 'bg-white/5 border-white/10 text-slate-400'}`}>
             <Server size={32} />
          </div>
          <div className={`text-xl font-display font-bold tracking-wide ${type === 'VM' ? 'text-white' : 'text-slate-400'}`}>Compute Instance</div>
          <p className="text-sm mt-2 text-slate-500 font-medium">Provision isolated Virtual Machines</p>
        </button>

        <button 
          className={`relative overflow-hidden flex-1 p-8 rounded-3xl border transition-all duration-300 group ${type === 'Storage' ? 'bg-purple-500/10 border-purple-400/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]' : 'glass-card card-elevated border-white/5 opacity-70 hover:opacity-100'}`}
          onClick={() => setType('Storage')}
        >
          {type === 'Storage' && <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-[30px] rounded-full scale-150 -z-10"></div>}
          <div className={`p-4 rounded-2xl w-min mx-auto mb-4 border transition-transform group-hover:scale-110 ${type === 'Storage' ? 'bg-purple-500/20 border-purple-400/30 text-purple-400 shadow-[inset_0_0_15px_rgba(168,85,247,0.3)]' : 'bg-white/5 border-white/10 text-slate-400'}`}>
             <HardDrive size={32} />
          </div>
          <div className={`text-xl font-display font-bold tracking-wide ${type === 'Storage' ? 'text-white' : 'text-slate-400'}`}>Block Volumes</div>
          <p className="text-sm mt-2 text-slate-500 font-medium">High-IOPS persistent storage</p>
        </button>
      </div>

      <div className="glass-card card-elevated p-10 rounded-[2rem] shadow-2xl relative overflow-hidden opacity-0 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>

        {success && (
          <div className="absolute top-0 right-0 left-0 bg-emerald-500/20 border-b border-emerald-500/50 py-4 px-6 flex items-center justify-center gap-3 animate-slide-down backdrop-blur-md shadow-[0_10px_30px_rgba(16,185,129,0.2)] z-10">
            <CheckCircle2 className="text-emerald-400" size={24} />
            <span className="text-emerald-50 font-medium tracking-wide">Infrastructure Provisioning Authorized. Automated pre-flight checks engaged.</span>
          </div>
        )}

        <h2 className="text-2xl font-display font-semibold text-white mb-8 border-b border-white/10 pb-4">Configuration Parameters</h2>

        <form onSubmit={handleSubmit} className={`space-y-8 relative z-0 ${success ? 'mt-8' : ''}`}>
          
          {type === 'VM' ? (
            <div className="space-y-8">
              <div className="opacity-0 animate-fade-in" style={{ animationDelay: '250ms' }}>
                <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                  <Activity size={16} className="text-blue-400"/> Instance Identifier
                </label>
                <input 
                  type="text" required value={vmName} onChange={e => setVmName(e.target.value)}
                  className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-blue-400/80 focus:ring-4 focus:ring-blue-500/20 transition-all font-mono"
                  placeholder="e.g. prod-web-worker-01"
                />
              </div>

              <div className="grid grid-cols-2 gap-8 opacity-0 animate-fade-in" style={{ animationDelay: '350ms' }}>
                <div>
                  <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                    <Cpu size={16} className="text-blue-400"/> Virtual Cores
                  </label>
                  <input 
                    type="number" required value={cores} onChange={e => setCores(e.target.value)} min="0" max="128"
                    className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-blue-400/80 focus:ring-4 focus:ring-blue-500/20 transition-all font-mono"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                    <CircuitBoard size={16} className="text-blue-400"/> Memory (GB)
                  </label>
                  <input 
                    type="number" required value={ram} onChange={e => setRam(e.target.value)} min="0" max="1024"
                    className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-blue-400/80 focus:ring-4 focus:ring-blue-500/20 transition-all font-mono hover:border-white/10"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="opacity-0 animate-fade-in" style={{ animationDelay: '450ms' }}>
                <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                   <LayoutTemplate size={16} className="text-blue-400"/> Machine Image
                </label>
                <select 
                  value={os} onChange={e => setOs(e.target.value)}
                  className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-blue-400/80 focus:ring-4 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                >
                  <option className="bg-slate-900 text-white font-sans">Ubuntu 22.04 LTS</option>
                  <option className="bg-slate-900 text-white font-sans">Debian 12</option>
                  <option className="bg-slate-900 text-white font-sans">CentOS Stream 9</option>
                  <option className="bg-slate-900 text-white font-sans">Windows Server 2025</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="opacity-0 animate-fade-in" style={{ animationDelay: '250ms' }}>
                <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                  <HardDrive size={16} className="text-purple-400"/> Allocated Block Size (GB)
                </label>
                <input 
                  type="number" required value={storageSize} onChange={e => setStorageSize(e.target.value)} min="0"
                  className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-purple-400/80 focus:ring-4 focus:ring-purple-500/20 transition-all font-mono"
                  placeholder="0"
                />
              </div>
              <div className="opacity-0 animate-fade-in" style={{ animationDelay: '350ms' }}>
                <label className="flex items-center gap-2 text-slate-300 font-display font-medium tracking-widest text-sm mb-3 uppercase">
                  <Activity size={16} className="text-purple-400"/> Hardware Tier (IOPS)
                </label>
                <select 
                  value={storageType} onChange={e => setStorageType(e.target.value)}
                  className="w-full glass-input text-white rounded-2xl py-4 px-5 outline-none focus:border-purple-400/80 focus:ring-4 focus:ring-purple-500/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="SSD" className="bg-slate-900 text-white font-sans">Provisioned IOPS SSD</option>
                  <option value="NVMe" className="bg-slate-900 text-white font-sans">High Performance NVMe</option>
                  <option value="HDD" className="bg-slate-900 text-white font-sans">Cold Backup HDD</option>
                </select>
              </div>
            </div>
          )}

          <div className="pt-8 opacity-0 animate-fade-in" style={{ animationDelay: '550ms' }}>
             <button 
               type="submit" 
               className={`w-full text-lg font-display tracking-[0.2em] font-bold py-5 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 ${
                 type === 'VM' 
                   ? 'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-[0_10px_30px_rgba(14,165,233,0.2)] hover:shadow-[0_15px_40px_rgba(14,165,233,0.4)] border-t border-sky-300/30' 
                   : 'bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:from-purple-400 hover:to-fuchsia-500 shadow-[0_10px_30px_rgba(168,85,247,0.2)] hover:shadow-[0_15px_40px_rgba(168,85,247,0.4)] border-t border-purple-300/30'
               } text-white`}
             >
               Finalize Deployment Spec
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
