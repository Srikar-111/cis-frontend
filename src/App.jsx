import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Cloud, History, LogOut, Hexagon } from 'lucide-react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Provisioning from './pages/Provisioning';
import TestHistory from './pages/TestHistory';

function Sidebar() {
  const location = useLocation();
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/provision', icon: Cloud, label: 'Provision Resources' },
    { path: '/history', icon: History, label: 'Test History' },
  ];

  return (
    <div className="w-72 glass-dense card-elevated h-[calc(100vh-2rem)] fixed left-4 top-4 rounded-3xl flex flex-col p-6 z-50 border border-white/10">
      <div className="text-2xl font-black text-white mb-9 mt-2 tracking-tight flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.35)] animate-pulse-slow glow-ring">
            <Hexagon className="text-white" size={22} />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-purple-200">
            CloudTest
          </span>
        </div>
        <span className="pill px-3 py-1 text-[11px] uppercase font-black tracking-[0.18em] text-white/90 shadow-inner bg-white/10">
          Beta
        </span>
      </div>
      
      <nav className="flex-1 space-y-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 font-medium ${
                isActive 
                  ? 'bg-white/10 text-white border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl' 
                  : 'text-slate-300/80 border border-transparent hover:text-white hover:bg-white/5 hover:border-white/10'
              }`}
            >
              <item.icon size={22} className={isActive ? "text-blue-300 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" : "text-slate-400"} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2">
        <div className="p-4 rounded-2xl card-elevated border border-white/5 mb-6 text-sm text-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.35)]">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse mx-auto mb-2 shadow-[0_0_14px_rgba(16,185,129,0.9)]"></div>
          <p className="text-slate-300">CI/CD Engine is <span className="text-emerald-400 font-semibold">Online</span></p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-2xl transition-colors w-full border border-transparent hover:border-red-500/20 group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Secure Logout</span>
        </button>
      </div>
    </div>
  );
}

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Global Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[#050913] overflow-hidden ambient-grid noise-layer">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.22),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(192,38,211,0.22),transparent_35%),radial-gradient(circle_at_60%_80%,rgba(34,197,94,0.2),transparent_32%)] animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:120px_120px] opacity-40 mix-blend-screen"></div>
      </div>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route 
          path="/*" 
          element={
            <PrivateRoute>
              <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 ml-[20rem] p-10 pr-12 overflow-y-auto min-h-screen z-10">
                  <div className="w-full max-w-7xl mx-auto space-y-8">
                    <header className="sticky top-6 z-20">
                      <div className="glass-dense card-elevated rounded-3xl px-6 py-4 flex flex-wrap items-center justify-between gap-4 corner-glow border border-white/10">
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-sky-500/10 border border-emerald-400/30 shadow-[0_12px_35px_-18px_rgba(16,185,129,0.8)] glow-ring">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.9)]"></div>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400 font-bold">Live Cluster</p>
                            <p className="text-white font-semibold">Orchestrator Ready · Zero Drift</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Link to="/provision" className="neon-button text-sm font-semibold text-white px-4 py-2 rounded-2xl hover:translate-y-[-2px] transition">
                            Launch Provision
                          </Link>
                          <Link to="/history" className="pill text-sm font-semibold text-white px-4 py-2 rounded-2xl hover:bg-white/15 transition">
                            View Audit Trail
                          </Link>
                        </div>
                      </div>
                    </header>

                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/provision" element={<Provisioning />} />
                      <Route path="/history" element={<TestHistory />} />
                      <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Routes>
                  </div>
                </main>
              </div>
            </PrivateRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
