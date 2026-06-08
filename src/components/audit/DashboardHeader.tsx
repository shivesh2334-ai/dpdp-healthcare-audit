'use client';
import { useState } from 'react';
import { Shield, Edit2, Check, Save } from 'lucide-react';

interface Props {
  orgName: string;
  onOrgNameChange: (name: string) => void;
  saved: boolean;
  totalPercent: number;
}

export default function DashboardHeader({ orgName, onOrgNameChange, saved, totalPercent }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(orgName);

  const commit = () => {
    onOrgNameChange(draft);
    setEditing(false);
  };

  const level = totalPercent >= 85 ? 'COMPLIANT' : totalPercent >= 65 ? 'ADEQUATE' : totalPercent >= 40 ? 'DEVELOPING' : 'CRITICAL';
  const levelColor = totalPercent >= 85 ? '#10B981' : totalPercent >= 65 ? '#F59E0B' : totalPercent >= 40 ? '#6366F1' : '#EF4444';

  return (
    <header className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #03071A 0%, #060D2B 50%, #0A1540 100%)' }}>
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #FF8F00, transparent)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #138808, transparent)', transform: 'translate(-30%, 30%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1E3A8A, #0F1F5C)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <Shield className="text-blue-300" size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-white/30 tracking-widest uppercase">DPDP Compliance Monitor</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900/50 text-blue-300 border border-blue-700/30">v2.0</span>
              </div>
              {editing ? (
                <div className="flex items-center gap-2">
                  <input
                    className="text-xl font-display font-bold bg-transparent border-b border-saffron-500 text-white outline-none"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && commit()}
                    autoFocus
                  />
                  <button onClick={commit} className="text-green-400 hover:text-green-300">
                    <Check size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-display font-bold text-white">{orgName}</h1>
                  <button onClick={() => { setDraft(orgName); setEditing(true); }} className="text-white/30 hover:text-white/60">
                    <Edit2 size={14} />
                  </button>
                </div>
              )}
              <p className="text-white/40 text-sm mt-0.5">Digital Personal Data Protection Act 2023 & Rules 2025</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {saved && (
              <div className="flex items-center gap-1.5 text-green-400 text-sm animate-fade-up">
                <Save size={14} />
                <span>Saved</span>
              </div>
            )}
            <div className="glass-card rounded-2xl px-5 py-3 text-center">
              <div className="text-3xl font-display font-bold" style={{ color: levelColor }}>{totalPercent}%</div>
              <div className="text-xs font-mono tracking-widest mt-0.5" style={{ color: levelColor }}>{level}</div>
              <div className="text-white/30 text-xs mt-1">Overall Score</div>
            </div>
            <div className="glass-card rounded-2xl px-5 py-3 text-center">
              <div className="text-3xl font-display font-bold text-red-400">₹250Cr</div>
              <div className="text-xs font-mono tracking-widest mt-0.5 text-red-300">MAX PENALTY</div>
              <div className="text-white/30 text-xs mt-1">Section 33 DPDP</div>
            </div>
            <div className="glass-card rounded-2xl px-5 py-3 text-center">
              <div className="text-2xl font-display font-bold text-amber-400">13 May</div>
              <div className="text-xs font-mono tracking-widest mt-0.5 text-amber-300">2027</div>
              <div className="text-white/30 text-xs mt-1">Full Compliance</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
