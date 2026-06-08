'use client';
import { useState } from 'react';
import { X, ChevronDown, ChevronUp, Info, AlertTriangle, Zap } from 'lucide-react';
import { AuditSection, QuestionResponse, ComplianceStatus, STATUS_LABELS, calculateSectionScore } from '@/data/auditSections';

interface Props {
  section: AuditSection;
  responses: Record<string, QuestionResponse>;
  onResponse: (qid: string, status: ComplianceStatus, notes: string) => void;
  onClose: () => void;
}

const STATUS_OPTIONS: { value: ComplianceStatus; label: string; score: number; color: string; bg: string }[] = [
  { value: 'not-started', label: 'Not Started', score: 0, color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
  { value: 'partial', label: 'Partial (40%)', score: 4, color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  { value: 'implemented', label: 'Implemented (70%)', score: 7, color: '#6366F1', bg: 'rgba(99,102,241,0.1)' },
  { value: 'verified', label: 'Verified (100%)', score: 10, color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
];

export default function AuditModal({ section, responses, onResponse, onClose }: Props) {
  const [expanded, setExpanded] = useState<string | null>(section.questions[0]?.id || null);
  const [localNotes, setLocalNotes] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(responses).map(([k, v]) => [k, v.notes]))
  );
  const score = calculateSectionScore(section.questions, responses);

  const toggleExpand = (id: string) => setExpanded((e) => (e === id ? null : id));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end" style={{ background: 'rgba(3,7,26,0.85)', backdropFilter: 'blur(8px)' }}>
      <div
        className="h-full overflow-y-auto w-full max-w-2xl animate-slide-in"
        style={{ background: 'linear-gradient(180deg, #060D2B 0%, #03071A 100%)', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Modal header */}
        <div className="sticky top-0 z-10 glass border-b border-white/5 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{section.icon}</span>
              <div>
                <h2 className="font-display font-bold text-white text-lg">{section.title}</h2>
                <p className="text-white/40 text-xs font-mono">{section.dpdpClause}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-xl font-bold font-mono" style={{ color: score.color }}>{score.percent}%</div>
                <div className="text-xs" style={{ color: score.color }}>{score.level}</div>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* DPDP clause banner */}
          <div className="glass rounded-xl px-4 py-3 text-xs text-blue-300 flex items-center gap-2">
            <Info size={14} className="flex-shrink-0" />
            <span>{section.description}</span>
          </div>

          {/* Questions */}
          {section.questions.map((q, idx) => {
            const res = responses[q.id];
            const currentStatus = res?.status || 'not-started';
            const isOpen = expanded === q.id;
            const statusOption = STATUS_OPTIONS.find((s) => s.value === currentStatus)!;

            return (
              <div
                key={q.id}
                className="rounded-2xl overflow-hidden border transition-all duration-200"
                style={{ borderColor: isOpen ? `${section.color}40` : 'rgba(255,255,255,0.06)', background: isOpen ? `${section.color}08` : 'rgba(255,255,255,0.02)' }}
              >
                {/* Question header */}
                <div className="px-4 py-3 cursor-pointer" onClick={() => toggleExpand(q.id)}>
                  <div className="flex items-start gap-3">
                    {/* Weight indicator */}
                    <div className="flex-shrink-0 mt-0.5">
                      {q.weight === 3 ? (
                        <span className="text-red-400" title="Critical"><AlertTriangle size={14} /></span>
                      ) : q.weight === 2 ? (
                        <span className="text-amber-400" title="Important"><Zap size={14} /></span>
                      ) : (
                        <span className="text-blue-400 text-xs font-mono">[{idx + 1}]</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm leading-snug">{q.text}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-white/30 text-xs font-mono">{q.dpdpRef}</span>
                        <span className={`text-xs px-2 py-0.5 rounded border status-${currentStatus}`} style={{ fontFamily: 'monospace' }}>
                          {STATUS_LABELS[currentStatus]}
                        </span>
                      </div>
                    </div>
                    {isOpen ? <ChevronUp size={14} className="text-white/30 flex-shrink-0 mt-1" /> : <ChevronDown size={14} className="text-white/30 flex-shrink-0 mt-1" />}
                  </div>
                </div>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-4 pb-4 space-y-4">
                    {/* Hint */}
                    <div className="glass rounded-lg px-3 py-2 text-xs text-white/50">
                      💡 {q.hint}
                    </div>

                    {/* Gap & Action */}
                    {q.gap && (
                      <div className="grid grid-cols-1 gap-2">
                        <div className="rounded-lg px-3 py-2 text-xs" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                          <span className="text-red-400 font-semibold">⚠ Gap: </span>
                          <span className="text-red-300/80">{q.gap}</span>
                        </div>
                        <div className="rounded-lg px-3 py-2 text-xs" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                          <span className="text-green-400 font-semibold">✅ Action: </span>
                          <span className="text-green-300/80">{q.action}</span>
                        </div>
                      </div>
                    )}

                    {/* Status selector */}
                    <div>
                      <label className="text-xs text-white/30 uppercase tracking-widest block mb-2">Compliance Status</label>
                      <div className="grid grid-cols-2 gap-2">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => onResponse(q.id, opt.value, localNotes[q.id] || '')}
                            className="rounded-xl px-3 py-2.5 text-xs font-medium text-left transition-all duration-150 border"
                            style={{
                              background: currentStatus === opt.value ? opt.bg : 'rgba(255,255,255,0.03)',
                              borderColor: currentStatus === opt.value ? opt.color : 'rgba(255,255,255,0.08)',
                              color: currentStatus === opt.value ? opt.color : 'rgba(255,255,255,0.4)',
                              transform: currentStatus === opt.value ? 'scale(1.02)' : 'scale(1)',
                            }}
                          >
                            <div className="font-semibold">{opt.label}</div>
                            <div className="opacity-60 mt-0.5">Score: {opt.score * q.weight}/{10 * q.weight}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="text-xs text-white/30 uppercase tracking-widest block mb-2">Evidence / Notes</label>
                      <textarea
                        className="w-full rounded-xl px-3 py-2.5 text-sm text-white/70 placeholder-white/20 outline-none resize-none transition-all"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'DM Sans, sans-serif' }}
                        rows={3}
                        placeholder="Add evidence, document references, assignee, or timeline..."
                        value={localNotes[q.id] || ''}
                        onChange={(e) => {
                          const n = { ...localNotes, [q.id]: e.target.value };
                          setLocalNotes(n);
                          if (res) onResponse(q.id, currentStatus, e.target.value);
                        }}
                        onBlur={() => {
                          if (res || localNotes[q.id]) {
                            onResponse(q.id, currentStatus, localNotes[q.id] || '');
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Certification steps */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Certification Steps</h3>
            <ol className="space-y-2">
              {section.certificationSteps.map((step, i) => (
                <li key={i} className="text-white/60 text-xs flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center text-xs font-mono"
                    style={{ background: `${section.color}20`, color: section.color }}>{i + 1}</span>
                  <span>{step.replace(/^\d+\.\s/, '')}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 pt-3 border-t border-white/5">
              <span className="text-xs text-white/30">Authority: </span>
              <span className="text-xs text-blue-400">{section.authority}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
