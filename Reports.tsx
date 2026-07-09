import { useState } from 'react';
import {
  FileBarChart, FileText, FileSpreadsheet, Download, TrendingUp,
  TrendingDown, Filter, BarChart3, PieChart, Activity,
  Target, AlertTriangle, CheckCircle2, Clock,
} from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { useI18n } from '../i18n';

const kpis = [
  { key: 'fpy', value: '94.1%', trend: -1.2, target: '98%', icon: Target, color: 'text-space-300' },
  { key: 'otd', value: '96.8%', trend: 0.5, target: '95%', icon: Clock, color: 'text-aqua-300' },
  { key: 'complaints', value: '7', trend: 2, target: '<5', icon: AlertTriangle, color: 'text-amber-300' },
  { key: 'coq', value: '$42.3K', trend: -3.1, target: '$40K', icon: FileBarChart, color: 'text-red-300' },
  { key: 'audit', value: '92/100', trend: 1.5, target: '90', icon: CheckCircle2, color: 'text-emerald-300' },
  { key: 'capa', value: '4', trend: -2, target: '<3', icon: Activity, color: 'text-purple-300' },
];

const monthlyData = [
  { month: 'Oct', value: 91 },
  { month: 'Nov', value: 93 },
  { month: 'Dec', value: 95 },
  { month: 'Jan', value: 96 },
  { month: 'Feb', value: 95 },
  { month: 'Mar', value: 94 },
];

const defectData = [
  { label: 'Scratches', value: 45, color: '#598dff' },
  { label: 'Dents', value: 28, color: '#34d89e' },
  { label: 'Misalign', value: 15, color: '#fbbf24' },
  { label: 'Color', value: 8, color: '#a855f7' },
  { label: 'Other', value: 4, color: '#64748b' },
];

const reports = [
  { name: 'Monthly Quality Report - March 2026', type: 'PDF', size: '2.4 MB', date: 'Apr 1, 2026' },
  { name: 'Supplier Performance Q1 2026', type: 'Excel', size: '1.8 MB', date: 'Apr 1, 2026' },
  { name: 'Nonconformance Trend Analysis', type: 'PDF', size: '1.2 MB', date: 'Mar 28, 2026' },
  { name: 'Internal Audit Summary', type: 'PDF', size: '3.1 MB', date: 'Mar 25, 2026' },
  { name: 'SPC Monthly Review', type: 'Excel', size: '2.0 MB', date: 'Mar 20, 2026' },
  { name: 'CAPA Effectiveness Report', type: 'PDF', size: '1.5 MB', date: 'Mar 15, 2026' },
];

const departmentData = [
  { dept: 'Production', score: 94 },
  { dept: 'Assembly', score: 91 },
  { dept: 'Painting', score: 88 },
  { dept: 'Testing', score: 96 },
  { dept: 'Packaging', score: 89 },
];

export default function Reports() {
  const { t } = useI18n();
  const [timeRange, setTimeRange] = useState('6M');
  const maxVal = Math.max(...monthlyData.map((d) => d.value));
  const minVal = Math.min(...monthlyData.map((d) => d.value)) - 2;
  const totalDefects = defectData.reduce((s, d) => s + d.value, 0);
  let cumAngle = 0;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('reports.title')}
        subtitle={t('reports.subtitle')}
        action={
          <div className="flex gap-2">
            <div className="flex items-center glass rounded-xl p-1">
              {['1M', '3M', '6M', '1Y'].map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${timeRange === r ? 'bg-space-500/30 text-white' : 'text-ink-400'}`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button className="btn-ghost glass"><Filter size={16} /> {t('reports.filter')}</button>
            <button className="btn-primary"><Download size={16} /> {t('reports.export')}</button>
          </div>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.key}>
              <div className="flex items-center justify-between mb-2">
                <Icon size={18} className={k.color} />
                {k.trend > 0 ? <TrendingUp size={14} className="text-red-400" /> : <TrendingDown size={14} className="text-aqua-400" />}
              </div>
              <p className="text-xs text-ink-400 mb-1">{t(`reports.kpi.${k.key}`)}</p>
              <p className="text-xl font-bold text-white">{k.value}</p>
              <div className="flex items-center gap-1 mt-1.5">
                <span className={`text-xs ${k.trend > 0 ? 'text-red-400' : 'text-aqua-400'}`}>{Math.abs(k.trend)}{typeof k.value === 'string' && k.value.includes('%') ? '%' : ''}</span>
                <span className="text-xs text-ink-500 ml-auto">{t('reports.vs')} {k.target}</span>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* FPY Trend */}
        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <FileBarChart size={18} className="text-space-300" /> {t('reports.fpyTrend')}
          </h3>
          <svg viewBox="0 0 500 200" className="w-full">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="40" y1={20 + i * 40} x2="490" y2={20 + i * 40} stroke="rgba(255,255,255,0.05)" />
            ))}
            <path
              d={monthlyData.map((d, i) => {
                const x = 40 + (i / (monthlyData.length - 1)) * 450;
                const y = 180 - ((d.value - minVal) / (maxVal - minVal)) * 140;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#598dff"
              strokeWidth="2.5"
            />
            <path
              d={monthlyData.map((d, i) => {
                const x = 40 + (i / (monthlyData.length - 1)) * 450;
                const y = 180 - ((d.value - minVal) / (maxVal - minVal)) * 140;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ') + ` L 490 180 L 40 180 Z`}
              fill="url(#trend-grad)"
              opacity="0.3"
            />
            {monthlyData.map((d, i) => {
              const x = 40 + (i / (monthlyData.length - 1)) * 450;
              const y = 180 - ((d.value - minVal) / (maxVal - minVal)) * 140;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="4" fill="#34d89e" />
                  <text x={x} y="195" fill="#b1b8d6" fontSize="10" textAnchor="middle">{d.month}</text>
                  <text x={x} y={y - 10} fill="#fff" fontSize="9" textAnchor="middle">{d.value}%</text>
                </g>
              );
            })}
            <defs>
              <linearGradient id="trend-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#598dff" />
                <stop offset="100%" stopColor="#598dff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </Card>

        {/* Defect pie */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <PieChart size={18} className="text-aqua-400" /> {t('reports.defectDistribution')}
          </h3>
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              {defectData.map((d, i) => {
                const angle = (d.value / totalDefects) * 360;
                const startAngle = cumAngle;
                cumAngle += angle;
                const startRad = (startAngle - 90) * Math.PI / 180;
                const endRad = (cumAngle - 90) * Math.PI / 180;
                const x1 = 100 + 80 * Math.cos(startRad);
                const y1 = 100 + 80 * Math.sin(startRad);
                const x2 = 100 + 80 * Math.cos(endRad);
                const y2 = 100 + 80 * Math.sin(endRad);
                const largeArc = angle > 180 ? 1 : 0;
                return (
                  <path
                    key={i}
                    d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={d.color}
                    opacity="0.85"
                    className="hover:opacity-100 transition-opacity"
                  />
                );
              })}
              <circle cx="100" cy="100" r="45" fill="#0f172a" />
              <text x="100" y="95" fill="#fff" fontSize="14" fontWeight="700" textAnchor="middle">{totalDefects}</text>
              <text x="100" y="110" fill="#6770a3" fontSize="9" textAnchor="middle">{t('reports.defects')}</text>
            </svg>
          </div>
          <div className="space-y-1.5 mt-3">
            {defectData.map((d) => (
              <div key={d.label} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded" style={{ background: d.color }} />
                <span className="text-ink-200 flex-1">{d.label}</span>
                <span className="text-ink-400">{d.value} ({Math.round(d.value / totalDefects * 100)}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Department performance */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-space-300" /> {t('reports.departmentScores')}
          </h3>
          <div className="space-y-3">
            {departmentData.map((d) => (
              <div key={d.dept}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-ink-200">{d.dept}</span>
                  <span className="text-ink-400">{d.score}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-space-500 to-aqua-400 transition-all duration-500"
                    style={{ width: `${d.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Report list */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <FileText size={18} className="text-aqua-400" /> {t('reports.recentReports')}
          </h3>
          <div className="space-y-2">
            {reports.map((r, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${r.type === 'PDF' ? 'bg-red-500/15' : 'bg-aqua-500/15'}`}>
                  {r.type === 'PDF' ? <FileText size={16} className="text-red-400" /> : <FileSpreadsheet size={16} className="text-aqua-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{r.name}</p>
                  <p className="text-xs text-ink-400">{r.type} · {r.size} · {r.date}</p>
                </div>
                <button className="text-ink-400 hover:text-white"><Download size={15} /></button>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button className="btn-secondary flex-1 text-sm"><FileText size={14} /> {t('reports.exportPdf')}</button>
            <button className="btn-secondary flex-1 text-sm"><FileSpreadsheet size={14} /> {t('reports.exportExcel')}</button>
          </div>
        </Card>
      </div>
    </div>
  );
}
