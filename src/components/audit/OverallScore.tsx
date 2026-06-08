'use client';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface SectionScore {
  id: string;
  title: string;
  icon: string;
  color: string;
  score: { percent: number; level: string; color: string };
}

interface Props {
  percent: number;
  sectionScores: SectionScore[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg px-3 py-2 text-xs">
        <p className="text-white font-medium">{payload[0]?.payload?.section}</p>
        <p style={{ color: payload[0]?.payload?.color }}>{payload[0]?.value}% compliance</p>
      </div>
    );
  }
  return null;
};

export default function OverallScore({ percent, sectionScores }: Props) {
  const radarData = sectionScores.map((s) => ({
    section: s.title.split(' ').slice(0, 2).join(' '),
    value: s.score.percent,
    color: s.score.color,
    fullMark: 100,
  }));

  const compliant = sectionScores.filter((s) => s.score.percent >= 85).length;
  const adequate = sectionScores.filter((s) => s.score.percent >= 65 && s.score.percent < 85).length;
  const critical = sectionScores.filter((s) => s.score.percent < 40).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 animate-fade-up">
      {/* Radar chart */}
      <div className="glass-card rounded-2xl p-5 lg:col-span-2">
        <h2 className="text-sm font-mono text-white/40 uppercase tracking-widest mb-4">Compliance Radar — All Sections</h2>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="section" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
            <Radar
              name="Compliance"
              dataKey="value"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats summary */}
      <div className="flex flex-col gap-4">
        {/* Big score */}
        <div className="glass-card rounded-2xl p-5 text-center flex-1 flex flex-col items-center justify-center">
          <div className="text-6xl font-display font-bold" style={{
            color: percent >= 85 ? '#10B981' : percent >= 65 ? '#F59E0B' : percent >= 40 ? '#6366F1' : '#EF4444'
          }}>
            {percent}
          </div>
          <div className="text-white/40 text-sm mt-1 font-mono tracking-widest">OVERALL %</div>
          <div className="mt-4 w-full bg-white/5 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${percent}%`,
                background: percent >= 85 ? '#10B981' : percent >= 65 ? '#F59E0B' : percent >= 40 ? '#6366F1' : '#EF4444',
              }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 w-full text-center">
            <div className="glass rounded-xl p-2">
              <div className="text-lg font-bold text-green-400">{compliant}</div>
              <div className="text-white/30 text-xs">Compliant</div>
            </div>
            <div className="glass rounded-xl p-2">
              <div className="text-lg font-bold text-amber-400">{adequate}</div>
              <div className="text-white/30 text-xs">Adequate</div>
            </div>
            <div className="glass rounded-xl p-2">
              <div className="text-lg font-bold text-red-400">{critical}</div>
              <div className="text-white/30 text-xs">Critical</div>
            </div>
          </div>
        </div>

        {/* Quick section bars */}
        <div className="glass-card rounded-2xl p-4">
          <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Section Breakdown</h3>
          <div className="space-y-2">
            {sectionScores.map((s) => (
              <div key={s.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/60 truncate pr-2">{s.icon} {s.title.replace('Mapping ', '').replace('Defining ', '').replace('Strengthening ', '').replace('Reviewing ', '').replace('Structuring ', '').replace('Documenting ', '').replace('Preparing for ', '')}</span>
                  <span className="font-mono" style={{ color: s.score.color }}>{s.score.percent}%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${s.score.percent}%`, background: s.score.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
