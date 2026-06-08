'use client';
import { CheckCircle, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import { AuditSection } from '@/data/auditSections';

interface Props {
  sections: AuditSection[];
  sectionScores: Array<{ id: string; title: string; icon: string; color: string; score: { percent: number; level: string; color: string } }>;
  totalPercent: number;
}

const AUTHORITIES = [
  {
    name: 'Data Protection Board of India (DPB)',
    role: 'Primary regulatory body for DPDP enforcement',
    actions: ['File grievances', 'Conduct inquiries', 'Issue penalties up to ₹250Cr', 'Grant exemptions'],
    color: '#3B82F6',
    icon: '🏛️',
    link: 'https://www.meity.gov.in',
  },
  {
    name: 'MeitY (Ministry of Electronics & IT)',
    role: 'Notifies rules, oversees DPB, manages consent manager registry',
    actions: ['Designate Significant Data Fiduciaries', 'Approve cross-border transfer countries', 'Register Consent Managers (Nov 2026)'],
    color: '#8B5CF6',
    icon: '🇮🇳',
    link: 'https://www.meity.gov.in',
  },
  {
    name: 'CERT-In',
    role: 'Cybersecurity oversight for health data infrastructure',
    actions: ['VAPT for critical infrastructure', 'Empanel security auditors', 'Incident response guidance'],
    color: '#EF4444',
    icon: '🔐',
    link: 'https://www.cert-in.org.in',
  },
  {
    name: 'FDPPI (Foundation for Data Protection Professionals)',
    role: 'India\'s premier DPO certification & organizational assessment body',
    actions: ['CDPP certification for DPOs', 'Organizational compliance assessment', 'DPDP training programmes'],
    color: '#F59E0B',
    icon: '📜',
    link: 'https://fdppi.in',
  },
  {
    name: 'NHA / ABDM',
    role: 'Digital health governance; mandatory for EMR/telemedicine platforms',
    actions: ['HIP/HIU registration', 'ABHA integration', 'Ayushman Bharat Digital Mission compliance'],
    color: '#10B981',
    icon: '🏥',
    link: 'https://abdm.gov.in',
  },
  {
    name: 'ISO Certification Bodies (BSI, TÜV, Bureau Veritas)',
    role: 'ISO 27001:2022 and ISO 27701:2025 (PIMS) certification',
    actions: ['Stage 1 & 2 audit', 'Annual surveillance audits', 'ISO 27799 for health informatics'],
    color: '#6366F1',
    icon: '🏆',
    link: 'https://www.bsigroup.com/en-IN/',
  },
];

const TIMELINE = [
  { date: 'Nov 13, 2025', label: 'DPB Established', status: 'done', desc: 'Data Protection Board constituted. Rules 1, 2, 17-21 in force.' },
  { date: 'Jun 2026', label: 'Phase 1 Compliance', status: 'now', desc: 'Appoint DPO/GRO. Publish Privacy Policy. Begin RoPA. Update vendor contracts.' },
  { date: 'Nov 13, 2026', label: 'Consent Manager Live', status: 'upcoming', desc: 'Consent Manager framework operational. Organizations may register as intermediaries.' },
  { date: 'Feb 2027', label: 'Phase 2 Compliance', status: 'upcoming', desc: 'All security safeguards, breach notification systems, DPIA processes in place.' },
  { date: 'May 13, 2027', label: 'Full Compliance Deadline', status: 'critical', desc: 'ALL provisions enforceable. Penalties applicable. No grace period.' },
];

const CERTIFICATIONS = [
  { cert: 'ISO 27001:2022', name: 'Information Security Management', mandatory: false, benefit: 'Baseline security credibility; required by most enterprise clients' },
  { cert: 'ISO 27701:2025', name: 'Privacy Information Management (PIMS)', mandatory: true, benefit: 'Direct DPDP compliance alignment; accepted as evidence of security safeguards' },
  { cert: 'ISO 27799', name: 'Health Informatics Security', mandatory: false, benefit: 'Healthcare-specific security controls; demonstrates clinical data expertise' },
  { cert: 'STQC', name: 'Standardisation Testing Quality Certification', mandatory: false, benefit: 'Indian government quality mark for healthcare software' },
  { cert: 'FDPPI CDPP', name: 'Certified Data Protection Professional', mandatory: 'For DPO', benefit: 'DPO credential recognized by DPB; increases credibility in regulatory proceedings' },
  { cert: 'CERT-In VAPT', name: 'Annual Penetration Testing', mandatory: true, benefit: 'Required for significant health data infrastructure; demonstrates security posture' },
];

export default function CertificationRoadmap({ sections, sectionScores, totalPercent }: Props) {
  const readinessLevel = totalPercent >= 85 ? 'Ready for Certification' : totalPercent >= 65 ? 'Near Ready' : totalPercent >= 40 ? 'In Progress' : 'Not Ready';
  const readinessColor = totalPercent >= 85 ? '#10B981' : totalPercent >= 65 ? '#F59E0B' : totalPercent >= 40 ? '#6366F1' : '#EF4444';

  return (
    <div className="animate-fade-up space-y-8">
      {/* Readiness banner */}
      <div className="glass-card rounded-2xl p-6 flex items-center gap-6">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
          style={{ background: `${readinessColor}15`, border: `2px solid ${readinessColor}40` }}>
          {totalPercent >= 85 ? '🏆' : totalPercent >= 65 ? '⏳' : totalPercent >= 40 ? '🔨' : '⚠️'}
        </div>
        <div>
          <div className="text-2xl font-display font-bold" style={{ color: readinessColor }}>{readinessLevel}</div>
          <p className="text-white/50 text-sm mt-1">
            Your platform is at {totalPercent}% overall compliance.
            {totalPercent < 85 && ` You need ${85 - totalPercent}% improvement to reach certification-ready status.`}
            {totalPercent >= 85 && ' Proceed with ISO 27701 audit and FDPPI organizational assessment.'}
          </p>
        </div>
      </div>

      {/* Compliance timeline */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-6">DPDP Compliance Timeline</h2>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-white/10" />
          <div className="space-y-6">
            {TIMELINE.map((item, i) => (
              <div key={i} className="flex items-start gap-5 relative animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                  item.status === 'done' ? 'bg-green-500' : item.status === 'now' ? 'bg-blue-600 animate-pulse-slow' : item.status === 'critical' ? 'bg-red-600' : 'bg-white/10'
                }`}>
                  {item.status === 'done' ? <CheckCircle size={18} className="text-white" /> :
                   item.status === 'now' ? <Clock size={18} className="text-white" /> :
                   item.status === 'critical' ? <AlertCircle size={18} className="text-white" /> :
                   <div className="w-2 h-2 rounded-full bg-white/30" />}
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-xs text-white/30">{item.date}</span>
                    {item.status === 'now' && <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900/50 text-blue-300">NOW</span>}
                    {item.status === 'critical' && <span className="text-xs px-2 py-0.5 rounded-full bg-red-900/50 text-red-300">DEADLINE</span>}
                  </div>
                  <div className="font-semibold text-white text-sm">{item.label}</div>
                  <div className="text-white/40 text-xs mt-1">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications table */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-5">Target Certifications</h2>
        <div className="space-y-3">
          {CERTIFICATIONS.map((c, i) => (
            <div key={i} className="glass rounded-xl px-4 py-3 flex items-start gap-4">
              <div className="flex-shrink-0 mt-0.5">
                {c.mandatory === true ? (
                  <span className="text-xs px-2 py-0.5 rounded bg-red-900/40 text-red-400 border border-red-800/30 font-mono">MANDATORY</span>
                ) : c.mandatory ? (
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-900/40 text-amber-400 border border-amber-800/30 font-mono">{c.mandatory}</span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded bg-blue-900/40 text-blue-400 border border-blue-800/30 font-mono">RECOMMENDED</span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-white text-sm font-bold">{c.cert}</span>
                  <span className="text-white/40 text-xs">— {c.name}</span>
                </div>
                <p className="text-white/40 text-xs mt-1">{c.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Authorities */}
      <div>
        <h2 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-5">Regulatory Authorities & Certification Bodies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AUTHORITIES.map((auth, i) => (
            <div key={i} className="glass-card rounded-2xl p-5 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{auth.icon}</span>
                <div>
                  <h3 className="font-semibold text-white text-sm">{auth.name}</h3>
                  <p className="text-white/40 text-xs mt-0.5">{auth.role}</p>
                </div>
              </div>
              <ul className="space-y-1.5">
                {auth.actions.map((action, j) => (
                  <li key={j} className="text-xs text-white/50 flex items-start gap-2">
                    <span style={{ color: auth.color }}>›</span>
                    {action}
                  </li>
                ))}
              </ul>
              <a href={auth.link} target="_blank" rel="noopener noreferrer"
                className="mt-3 flex items-center gap-1.5 text-xs transition-colors"
                style={{ color: auth.color }}>
                <ExternalLink size={11} />
                <span>Visit official site</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
