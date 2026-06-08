'use client';
import { ChevronRight, AlertTriangle, CheckCircle, Clock, XCircle } from 'lucide-react';
import { AuditSection, QuestionResponse } from '@/data/auditSections';

interface Props {
  section: AuditSection;
  score: { percent: number; level: string; color: string };
  responses: Record<string, QuestionResponse>;
  index: number;
  onOpen: () => void;
}

const levelIcons = {
  Compliant: <CheckCircle size={14} />,
  Adequate: <Clock size={14} />,
  Developing: <AlertTriangle size={14} />,
  Critical: <XCircle size={14} />,
};

export default function SectionCard({ section, score, responses, index, onOpen }: Props) {
  const answered = Object.keys(responses).length;
  const total = section.questions.length;
  const critical = section.questions.filter((q) => q.weight === 3 && (!responses[q.id] || responses[q.id].status === 'not-started')).length;

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-[1.02] hover:shadow-xl animate-fade-up"
      style={{ animationDelay: `${index * 60}ms`, '--hover-glow': score.color } as any}
      onClick={onOpen}
    >
      {/* Top color bar */}
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(to right, ${score.color}, ${score.color}88)` }} />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: `${score.color}18`, border: `1px solid ${score.color}33` }}>
              {section.icon}
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm leading-tight">{section.title}</h3>
              <span className="text-white/30 text-xs font-mono">{section.dpdpClause.split('–')[0].trim()}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border"
            style={{ background: `${score.color}15`, borderColor: `${score.color}40`, color: score.color }}>
            {levelIcons[score.level as keyof typeof levelIcons]}
            <span className="font-medium">{score.level}</span>
          </div>
        </div>

        {/* Score ring + progress */}
        <div className="flex items-center gap-4 mb-4">
          {/* SVG ring */}
          <div className="relative flex-shrink-0">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
              <circle
                cx="32" cy="32" r="26"
                fill="none"
                stroke={score.color}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 26}`}
                strokeDashoffset={`${2 * Math.PI * 26 * (1 - score.percent / 100)}`}
                transform="rotate(-90 32 32)"
                className="score-ring"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold font-mono" style={{ color: score.color }}>{score.percent}%</span>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex justify-between text-xs text-white/40 mb-1">
              <span>Questions answered</span>
              <span className="font-mono">{answered}/{total}</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-1.5 mb-2 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${(answered / total) * 100}%`, background: score.color }} />
            </div>
            {critical > 0 && (
              <div className="flex items-center gap-1 text-red-400 text-xs">
                <AlertTriangle size={10} />
                <span>{critical} critical item{critical > 1 ? 's' : ''} unaddressed</span>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-white/40 text-xs leading-relaxed line-clamp-2 mb-4">{section.description}</p>

        {/* Open button */}
        <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group-hover:gap-3"
          style={{ background: `${score.color}15`, color: score.color, border: `1px solid ${score.color}30` }}>
          <span>Audit This Section</span>
          <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
