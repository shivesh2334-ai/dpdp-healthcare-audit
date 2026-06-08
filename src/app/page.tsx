'use client';
import { useState, useEffect } from 'react';
import { AUDIT_SECTIONS, calculateSectionScore, STATUS_SCORES, QuestionResponse, ComplianceStatus } from '@/data/auditSections';
import DashboardHeader from '@/components/audit/DashboardHeader';
import OverallScore from '@/components/audit/OverallScore';
import SectionCard from '@/components/audit/SectionCard';
import AuditModal from '@/components/audit/AuditModal';
import CertificationRoadmap from '@/components/audit/CertificationRoadmap';
import GapReport from '@/components/audit/GapReport';

export type AllResponses = Record<string, Record<string, QuestionResponse>>;

const STORAGE_KEY = 'dpdp_audit_v2';

export default function HomePage() {
  const [responses, setResponses] = useState<AllResponses>({});
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'audit' | 'gaps' | 'certification'>('audit');
  const [orgName, setOrgName] = useState('Healthcare Platform');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      setResponses(parsed.responses || {});
      setOrgName(parsed.orgName || 'Healthcare Platform');
    }
  }, []);

  const saveData = (newResponses: AllResponses, name?: string) => {
    const payload = { responses: newResponses, orgName: name ?? orgName, savedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleResponse = (sectionId: string, questionId: string, status: ComplianceStatus, notes: string) => {
    const score = STATUS_SCORES[status];
    const updated: AllResponses = {
      ...responses,
      [sectionId]: {
        ...(responses[sectionId] || {}),
        [questionId]: { questionId, status, notes, score },
      },
    };
    setResponses(updated);
    saveData(updated);
  };

  const sectionScores = AUDIT_SECTIONS.map((s) => ({
    ...s,
    score: calculateSectionScore(s.questions, responses[s.id] || {}),
  }));

  const totalPercent = Math.round(
    sectionScores.reduce((sum, s) => sum + s.score.percent, 0) / sectionScores.length
  );

  const activeSecData = activeSection ? AUDIT_SECTIONS.find((s) => s.id === activeSection) : null;

  return (
    <div className="min-h-screen" style={{ background: 'var(--navy-950)' }}>
      <div className="tricolor-bar" />
      <DashboardHeader
        orgName={orgName}
        onOrgNameChange={(n) => { setOrgName(n); saveData(responses, n); }}
        saved={saved}
        totalPercent={totalPercent}
      />

      {/* Tab Navigation */}
      <div className="sticky top-0 z-40 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex gap-1 py-2">
          {(['audit', 'gaps', 'certification'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              {tab === 'audit' ? '🔍 Audit Sections' : tab === 'gaps' ? '⚠️ Gap Report' : '🏆 Certification Roadmap'}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'audit' && (
          <>
            <OverallScore percent={totalPercent} sectionScores={sectionScores} />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
              {sectionScores.map((section, i) => (
                <SectionCard
                  key={section.id}
                  section={section}
                  score={section.score}
                  responses={responses[section.id] || {}}
                  index={i}
                  onOpen={() => setActiveSection(section.id)}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === 'gaps' && (
          <GapReport sections={AUDIT_SECTIONS} responses={responses} sectionScores={sectionScores} />
        )}

        {activeTab === 'certification' && (
          <CertificationRoadmap sections={AUDIT_SECTIONS} sectionScores={sectionScores} totalPercent={totalPercent} />
        )}
      </main>

      {activeSecData && (
        <AuditModal
          section={activeSecData}
          responses={responses[activeSecData.id] || {}}
          onResponse={(qid, status, notes) => handleResponse(activeSecData.id, qid, status, notes)}
          onClose={() => setActiveSection(null)}
        />
      )}

      <footer className="text-center py-8 text-white/20 text-xs border-t border-white/5 mt-12">
        <div className="tricolor-bar mb-4" />
        <p>DPDP Healthcare Compliance Auditor • EMC Digitals • Built for the Digital Personal Data Protection Act 2023 & Rules 2025</p>
        <p className="mt-1">Full compliance deadline: <span className="text-saffron-400 font-mono">May 13, 2027</span> | Regulatory authority: <span className="text-blue-400">Data Protection Board of India</span></p>
      </footer>
    </div>
  );
}
