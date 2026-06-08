'use client';
import { AlertTriangle, XCircle, TrendingUp } from 'lucide-react';
import { AuditSection, QuestionResponse } from '@/data/auditSections';

interface Props {
  sections: AuditSection[];
  responses: Record<string, Record<string, QuestionResponse>>;
  sectionScores: Array<{ id: string; title: string; icon: string; color: string; score: { percent: number; level: string; color: string } }>;
}

export default function GapReport({ sections, responses, sectionScores }: Props) {
  const gaps: Array<{
    sectionTitle: string;
    sectionIcon: string;
    sectionColor: string;
    questionText: string;
    dpdpRef: string;
    gap: string;
    action: string;
    weight: number;
    status: string;
  }> = [];

  sections.forEach((section) => {
    section.questions.forEach((q) => {
      const res = responses[section.id]?.[q.id];
      const status = res?.status || 'not-started';
      if (status !== 'verified' && q.gap) {
        gaps.push({
          sectionTitle: section.title,
          sectionIcon: section.icon,
          sectionColor: section.color,
          questionText: q.text,
          dpdpRef: q.dpdpRef,
          gap: q.gap,
          action: q.action || '',
          weight: q.weight,
          status,
        });
      }
    });
  });

  const critical = gaps.filter((g) => g.weight === 3);
  const important = gaps.filter((g) => g.weight === 2);
  const standard = gaps.filter((g) => g.weight === 1);

  const GapGroup = ({ title, items, color }: { title: string; items: typeof gaps; color: string }) => (
    <div className="mb-8">
      <h3 className="flex items-center gap-2 text-sm font-semibold mb-4" style={{ color }}>
        {title === 'Critical' ? <XCircle size={16} /> : <AlertTriangle size={16} />}
        {title} Gaps ({items.length})
      </h3>
      <div className="space-y-3">
        {items.map((g, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-xl">{g.sectionIcon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: `${g.sectionColor}20`, color: g.sectionColor }}>
                    {g.dpdpRef}
                  </span>
                  <span className="text-xs text-white/30">{g.sectionTitle}</span>
                </div>
                <p className="text-white/80 text-sm">{g.questionText}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="rounded-xl px-4 py-3 text-xs" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
                <div className="text-red-400 font-semibold mb-1">⚠ Compliance Gap</div>
                <div className="text-red-300/70">{g.gap}</div>
              </div>
              <div className="rounded-xl px-4 py-3 text-xs" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                <div className="text-green-400 font-semibold mb-1">✅ Recommended Action</div>
                <div className="text-green-300/70">{g.action}</div>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="glass-card rounded-2xl p-5 text-center text-white/30 text-sm">No {title.toLowerCase()} gaps identified ✓</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="animate-fade-up">
      {/* Summary banner */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card rounded-2xl p-5 text-center">
          <div className="text-3xl font-bold text-red-400 font-display">{critical.length}</div>
          <div className="text-white/40 text-sm mt-1">Critical Gaps</div>
          <div className="text-xs text-red-400/60 mt-1">Penalty: up to ₹250Cr</div>
        </div>
        <div className="glass-card rounded-2xl p-5 text-center">
          <div className="text-3xl font-bold text-amber-400 font-display">{important.length}</div>
          <div className="text-white/40 text-sm mt-1">Important Gaps</div>
          <div className="text-xs text-amber-400/60 mt-1">Penalty: up to ₹100Cr</div>
        </div>
        <div className="glass-card rounded-2xl p-5 text-center">
          <div className="text-3xl font-bold text-blue-400 font-display">{standard.length}</div>
          <div className="text-white/40 text-sm mt-1">Standard Gaps</div>
          <div className="text-xs text-blue-400/60 mt-1">Best practice items</div>
        </div>
      </div>

      {gaps.length === 0 && (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <div className="text-white font-display text-xl mb-2">No Gaps Found</div>
          <div className="text-white/40 text-sm">All audited items are verified. Complete all sections for full coverage.</div>
        </div>
      )}

      <GapGroup title="Critical" items={critical} color="#EF4444" />
      <GapGroup title="Important" items={important} color="#F59E0B" />
      <GapGroup title="Standard" items={standard} color="#6366F1" />

      {/* Improvement priority matrix */}
      {gaps.length > 0 && (
        <div className="glass-card rounded-2xl p-6 mt-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
            <TrendingUp size={16} className="text-blue-400" />
            Priority Action Plan — Top 5 Quick Wins
          </h3>
          <div className="space-y-3">
            {sectionScores
              .filter((s) => s.score.percent < 65)
              .sort((a, b) => a.score.percent - b.score.percent)
              .slice(0, 5)
              .map((s, i) => (
                <div key={s.id} className="flex items-center gap-4 glass rounded-xl px-4 py-3">
                  <span className="text-white/30 font-mono text-xs w-4">{i + 1}</span>
                  <span>{s.icon}</span>
                  <div className="flex-1">
                    <div className="text-white/80 text-sm">{s.title}</div>
                    <div className="text-white/30 text-xs">Currently at {s.score.percent}% — target 85%+</div>
                  </div>
                  <div className="text-xs px-3 py-1.5 rounded-lg" style={{ background: `${s.score.color}20`, color: s.score.color }}>
                    +{85 - s.score.percent}% needed
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
