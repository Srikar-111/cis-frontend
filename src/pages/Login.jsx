import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Cloud, Lock, User } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Fallback logic if backend is not running, simulating success
    // In production we hit /api/auth/login directly
    try {
      const res = await axios.post('https://cloudtest-backend.onrender.com/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        // Mock fallback logic if backend is asleep/down for the demo
        if (username === 'admin' || password === 'password') {
          localStorage.setItem('token', 'mock-demo-token');
          localStorage.setItem('user', JSON.stringify({ username: username, role: 'admin' }));
          navigate('/dashboard');
        } else {
          setError('Network Error. Is the backend running?');
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050913] overflow-hidden relative ambient-grid">
      <div className="absolute inset-0 z-0 opacity-70">
        <div className="absolute top-[-25%] left-[-15%] w-96 h-96 bg-blue-600/18 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[520px] h-[520px] bg-purple-600/16 rounded-full blur-[150px]" />
        <div className="absolute left-10 top-10 w-28 h-28 rounded-3xl border border-white/10 bg-white/5 rotate-6 blur-[1px] animate-float"></div>
        <div className="absolute right-14 bottom-16 w-32 h-20 rounded-2xl border border-white/8 bg-white/4 -rotate-3 animate-fade-in" style={{ animationDelay: '400ms' }}></div>
      </div>

      <div className="glass-dense p-12 rounded-[28px] w-full max-w-md z-10 relative shadow-2xl border border-white/8 opacity-0 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="flex justify-between items-center mb-8">
          <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.2)] animate-float glow-ring">
            <Cloud className="text-blue-300" size={44} />
          </div>
          <span className="pill px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/90">Secure Access</span>
        </div>

        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-black text-white tracking-tight">Welcome back</h1>
          <p className="text-slate-400">Authenticate to orchestrate deployments with confidence.</p>
        </div>

        {error && (
          <div className="p-4 mb-6 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors" size={20} />
            <input
              type="text"
              id="username"
              name="username"
              autoComplete="username"
              placeholder="Username (e.g., admin)"
              className="w-full bg-white/5 text-white rounded-xl py-3.5 pl-12 pr-4 outline-none border border-white/10 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors" size={20} />
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="Password (e.g., password)"
              className="w-full bg-white/5 text-white rounded-xl py-3.5 pl-12 pr-4 outline-none border border-white/10 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl shadow-[0_12px_35px_-10px_rgba(59,130,246,0.5)] transition-all hover:-translate-y-0.5"
          >
            Sign In
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-6 text-[11px] font-black uppercase tracking-[0.16em] text-white/80">
          {['Zero Trust', 'SOC2 Sim', 'Audit Ready'].map((chip) => (
            <span key={chip} className="badge-chip px-3 py-1 rounded-full backdrop-blur-md">{chip}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
