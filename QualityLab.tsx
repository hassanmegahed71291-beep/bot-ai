import { useState } from 'react';
import {
  BarChart3, Fish, Activity, Gauge, ShieldAlert,
  Grid3x3, FileCheck, ClipboardList, HelpCircle, Layers,
  FileText, AlertTriangle, CheckSquare, Rocket,
} from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const tools = [
  { id: 'pareto', icon: BarChart3, title: 'Pareto Analysis', desc: '80/20 defect prioritization' },
  { id: 'fishbone', icon: Fish, title: 'Fishbone (Ishikawa)', desc: 'Root cause diagram' },
  { id: 'spc', icon: Activity, title: 'SPC Control Chart', desc: 'Statistical process control' },
  { id: 'histogram', icon: Grid3x3, title: 'Histogram', desc: 'Distribution analysis' },
  { id: 'cpk', icon: Gauge, title: 'Cp / Cpk', desc: 'Process capability' },
  { id: 'fmea', icon: ShieldAlert, title: 'FMEA', desc: 'Failure mode effects analysis' },
  { id: 'msa', icon: FileCheck, title: 'MSA / Gage R&R', desc: 'Measurement system analysis' },
  { id: 'controlplan', icon: ClipboardList, title: 'Control Plan', desc: 'Process control documentation' },
  { id: '5why', icon: HelpCircle, title: '5-Why Analysis', desc: 'Root cause investigation' },
  { id: '8d', icon: Layers, title: '8D Problem Solving', desc: 'Eight disciplines methodology' },
  { id: 'capa', icon: CheckSquare, title: 'CAPA', desc: 'Corrective & Preventive Action' },
  { id: 'ncr', icon: AlertTriangle, title: 'NCR', desc: 'Nonconformance Report' },
  { id: 'apqp', icon: Rocket, title: 'APQP', desc: 'Advanced Product Quality Planning' },
  { id: 'ppap', icon: FileText, title: 'PPAP', desc: 'Production Part Approval Process' },
];

const paretoData = [
  { label: 'Scratches', count: 45, cum: 45 },
  { label: 'Dents', count: 28, cum: 73 },
  { label: 'Misalign', count: 15, cum: 88 },
  { label: 'Color', count: 8, cum: 96 },
  { label: 'Other', count: 4, cum: 100 },
];

const spcData = [10.1, 10.3, 9.9, 10.2, 10.0, 10.4, 10.1, 9.8, 10.2, 10.5, 10.3, 10.0, 9.7, 10.1, 10.4, 10.2, 10.6, 10.3, 10.1, 10.0];
const spcUCL = 10.6, spcLCL = 9.6, spcMean = 10.1;

const histBins = [
  { range: '9.6-9.8', count: 3 },
  { range: '9.8-10.0', count: 7 },
  { range: '10.0-10.2', count: 12 },
  { range: '10.2-10.4', count: 9 },
  { range: '10.4-10.6', count: 5 },
  { range: '10.6-10.8', count: 2 },
];

const fmeaData = [
  { process: 'Welding', failure: 'Incomplete penetration', effect: 'Joint failure', S: 9, O: 4, D: 5, rpn: 180, action: 'Adjust weld parameters' },
  { process: 'Assembly', failure: 'Missing fastener', effect: 'Structural weakness', S: 8, O: 6, D: 6, rpn: 288, action: 'Add Poka-Yoke sensor' },
  { process: 'Painting', failure: 'Uneven coating', effect: 'Corrosion risk', S: 5, O: 7, D: 3, rpn: 105, action: 'Calibrate spray nozzle' },
  { process: 'Testing', failure: 'False pass', effect: 'Field failure', S: 10, O: 2, D: 8, rpn: 160, action: 'Automate test sequence' },
];

const fiveWhys = [
  { why: 'Why did the customer receive a scratched product?', answer: 'The protective film was removed during packaging.' },
  { why: 'Why was the protective film removed?', answer: 'The packaging operator ran out of film stock.' },
  { why: 'Why did the operator run out of film stock?', answer: 'The inventory reorder point was set too low.' },
  { why: 'Why was the reorder point too low?', answer: 'The reorder calculation did not account for increased production volume.' },
  { why: 'Why was the production volume increase not reflected in reorder calculations?', answer: 'There is no automated link between production planning and inventory management.' },
];

const eightD = [
  { d: 'D1', title: 'Form Team', desc: 'Assemble cross-functional team with subject matter expertise', status: 'done' },
  { d: 'D2', title: 'Describe Problem', desc: 'Define the problem using 5W2H methodology', status: 'done' },
  { d: 'D3', title: 'Interim Containment', desc: 'Implement temporary fix to protect the customer', status: 'done' },
  { d: 'D4', title: 'Root Cause', desc: 'Identify and verify root causes (5-Why, fishbone)', status: 'done' },
  { d: 'D5', title: 'Permanent Corrective Action', desc: 'Develop and verify permanent corrective actions', status: 'active' },
  { d: 'D6', title: 'Implement Action', desc: 'Implement and validate permanent corrective actions', status: 'pending' },
  { d: 'D7', title: 'Prevent Recurrence', desc: 'Modify systems, policies, and procedures', status: 'pending' },
  { d: 'D8', title: 'Recognize Team', desc: 'Document lessons learned and recognize the team', status: 'pending' },
];

const capaSteps = [
  { step: 'Problem Statement', desc: 'Customer reported 3 units with surface scratches on Batch #B-2026-0312', done: true },
  { step: 'Root Cause Analysis', desc: '5-Why: No automated link between production planning and inventory management', done: true },
  { step: 'Corrective Action', desc: 'Rework affected batch (3 units) — Owner: QA, Due: 3 days', done: true },
  { step: 'Preventive Action', desc: 'Implement automated reorder system linked to production schedule', done: false },
  { step: 'Verification', desc: 'Audit 3 subsequent batches for recurrence — Due: 30 days', done: false },
  { step: 'Closure', desc: 'Document effectiveness and close CAPA', done: false },
];

function ParetoChart() {
  const maxCount = Math.max(...paretoData.map((d) => d.count));
  const barWidth = 100 / paretoData.length;
  return (
    <div>
      <svg viewBox="0 0 500 280" className="w-full">
        {[0, 25, 50, 75, 100].map((y) => (
          <line key={y} x1="40" y1={230 - (y * 1.8)} x2="490" y2={230 - (y * 1.8)} stroke="rgba(255,255,255,0.05)" />
        ))}
        {[0, 25, 50, 75, 100].map((y) => (
          <text key={y} x="32" y={234 - (y * 1.8)} fill="#6770a3" fontSize="9" textAnchor="end">{y}</text>
        ))}
        {paretoData.map((d, i) => {
          const h = (d.count / maxCount) * 180;
          const x = 40 + i * (barWidth * 4.5);
          return (
            <g key={i}>
              <rect x={x} y={230 - h} width={barWidth * 4} height={h} rx="2" fill={`url(#bar-${i})`} />
              <text x={x + (barWidth * 2)} y="245" fill="#b1b8d6" fontSize="9" textAnchor="middle">{d.label}</text>
              <text x={x + (barWidth * 2)} y={225 - h} fill="#fff" fontSize="9" textAnchor="middle">{d.count}</text>
            </g>
          );
        })}
        <path d={paretoData.map((d, i) => {
          const x = 40 + i * (barWidth * 4.5) + (barWidth * 2);
          const y = 230 - (d.cum * 1.8);
          return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
        }).join(' ')} fill="none" stroke="#34d89e" strokeWidth="2" />
        {paretoData.map((d, i) => {
          const x = 40 + i * (barWidth * 4.5) + (barWidth * 2);
          const y = 230 - (d.cum * 1.8);
          return <circle key={i} cx={x} cy={y} r="3" fill="#34d89e" />;
        })}
        <defs>
          {paretoData.map((_, i) => (
            <linearGradient key={i} id={`bar-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={i < 2 ? '#598dff' : '#3366ff'} stopOpacity="0.9" />
              <stop offset="100%" stopColor={i < 2 ? '#3366ff' : '#192db6'} stopOpacity="0.6" />
            </linearGradient>
          ))}
        </defs>
      </svg>
      <p className="text-xs text-ink-400 mt-2 text-center">80% of defects come from Scratches & Dents — prioritize these first.</p>
    </div>
  );
}

function FishboneDiagram() {
  const categories = [
    { name: 'Machine', items: ['Worn tool', 'Calibration drift', 'Software bug'] },
    { name: 'Method', items: ['No SOP', 'Rushed process', 'Skip steps'] },
    { name: 'Material', items: ['Bad batch', 'Wrong spec', 'Supplier change'] },
    { name: 'Manpower', items: ['Untrained', 'Fatigue', 'High turnover'] },
  ];
  return (
    <svg viewBox="0 0 600 320" className="w-full">
      <line x1="40" y1="160" x2="500" y2="160" stroke="#598dff" strokeWidth="2.5" />
      <rect x="500" y="140" width="80" height="40" rx="8" fill="rgba(20,189,130,0.15)" stroke="#34d89e" strokeWidth="1.5" />
      <text x="540" y="165" fill="#34d89e" fontSize="12" fontWeight="600" textAnchor="middle">Defect</text>
      {categories.map((cat, i) => {
        const top = i < 2;
        const x = 100 + (i % 2) * 200;
        const yStart = top ? 40 : 280;
        return (
          <g key={cat.name}>
            <line x1={x} y1={yStart} x2={x + 80} y2="160" stroke="#8eb6ff" strokeWidth="1.5" />
            <text x={x + 5} y={top ? 30 : 295} fill="#8eb6ff" fontSize="11" fontWeight="600">{cat.name}</text>
            {cat.items.map((item, j) => {
              const iy = top ? 60 + j * 25 : 250 - j * 25;
              return (
                <g key={j}>
                  <line x1={x + 10} y1={iy} x2={x + 50} y2={iy} stroke="rgba(142,182,255,0.4)" strokeWidth="1" />
                  <text x={x + 12} y={iy - 3} fill="#b1b8d6" fontSize="9">{item}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function SPCChart() {
  const w = 500, h = 220, pad = 40;
  const range = spcUCL - spcLCL;
  const yScale = (v: number) => h - pad - ((v - spcLCL) / range) * (h - pad * 2);
  const xScale = (i: number) => pad + (i / (spcData.length - 1)) * (w - pad * 2);
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
        <line x1={pad} y1={yScale(spcUCL)} x2={w - pad} y2={yScale(spcUCL)} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" />
        <line x1={pad} y1={yScale(spcLCL)} x2={w - pad} y2={yScale(spcLCL)} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" />
        <line x1={pad} y1={yScale(spcMean)} x2={w - pad} y2={yScale(spcMean)} stroke="#34d89e" strokeWidth="1.5" strokeDasharray="5,3" />
        <text x={w - pad + 4} y={yScale(spcUCL) + 3} fill="#ef4444" fontSize="9">UCL</text>
        <text x={w - pad + 4} y={yScale(spcMean) + 3} fill="#34d89e" fontSize="9">Mean</text>
        <text x={w - pad + 4} y={yScale(spcLCL) + 3} fill="#ef4444" fontSize="9">LCL</text>
        <path d={spcData.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(v)}`).join(' ')} fill="none" stroke="#598dff" strokeWidth="2" />
        {spcData.map((v, i) => (
          <circle key={i} cx={xScale(i)} cy={yScale(v)} r="3" fill={v > spcUCL || v < spcLCL ? '#ef4444' : '#598dff'} />
        ))}
      </svg>
      <div className="flex justify-center gap-6 mt-2 text-xs">
        <span className="text-red-400">● Out of control</span>
        <span className="text-space-300">● In control</span>
        <span className="text-aqua-300">--- Mean (10.1)</span>
      </div>
    </div>
  );
}

function HistogramChart() {
  const maxCount = Math.max(...histBins.map((b) => b.count));
  return (
    <div>
      <svg viewBox="0 0 500 240" className="w-full">
        {histBins.map((b, i) => {
          const h = (b.count / maxCount) * 160;
          const x = 40 + i * 75;
          return (
            <g key={i}>
              <rect x={x} y={210 - h} width="65" height={h} rx="3" fill="url(#hist-grad)" />
              <text x={x + 32} y="225" fill="#b1b8d6" fontSize="8" textAnchor="middle">{b.range}</text>
              <text x={x + 32} y={205 - h} fill="#fff" fontSize="10" textAnchor="middle">{b.count}</text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="hist-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d89e" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#08996a" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
      <p className="text-xs text-ink-400 mt-2 text-center">Distribution appears approximately normal, slightly right-skewed.</p>
    </div>
  );
}

function CpkGauge() {
  const cp = 1.33, cpk = 1.21;
  const pct = Math.min(cpk / 2, 1) * 100;
  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <div className="relative w-48 h-24">
          <svg viewBox="0 0 200 100" className="w-full">
            <path d="M 20 90 A 80 80 0 0 1 180 90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round" />
            <path d="M 20 90 A 80 80 0 0 1 180 90" fill="none" stroke={cpk >= 1.33 ? '#34d89e' : cpk >= 1.0 ? '#fbbf24' : '#ef4444'} strokeWidth="12" strokeLinecap="round" strokeDasharray="251" strokeDashoffset={251 - (251 * pct) / 100} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
            <span className="text-3xl font-bold text-white">{cpk}</span>
            <span className="text-xs text-ink-400">Cpk</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-space-300">{cp}</p>
          <p className="text-xs text-ink-400">Cp (Potential)</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-aqua-300">{cpk}</p>
          <p className="text-xs text-ink-400">Cpk (Actual)</p>
        </div>
      </div>
      <div className="glass rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-ink-200">Process Status</span>
          <Badge color="amber">Marginal</Badge>
        </div>
        <p className="text-xs text-ink-400">Cpk ≥ 1.33 is desired. Current process is marginally capable. Center the process to improve Cpk.</p>
      </div>
    </div>
  );
}

function FMEATable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ink-400 border-b border-white/10">
            <th className="py-2 px-3 font-medium">Process</th>
            <th className="py-2 px-3 font-medium">Failure Mode</th>
            <th className="py-2 px-3 font-medium">Effect</th>
            <th className="py-2 px-3 font-medium text-center">S</th>
            <th className="py-2 px-3 font-medium text-center">O</th>
            <th className="py-2 px-3 font-medium text-center">D</th>
            <th className="py-2 px-3 font-medium text-center">RPN</th>
            <th className="py-2 px-3 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {fmeaData.sort((a, b) => b.rpn - a.rpn).map((r, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-all">
              <td className="py-2.5 px-3 text-ink-100">{r.process}</td>
              <td className="py-2.5 px-3 text-ink-100">{r.failure}</td>
              <td className="py-2.5 px-3 text-ink-300">{r.effect}</td>
              <td className="py-2.5 px-3 text-center text-ink-200">{r.S}</td>
              <td className="py-2.5 px-3 text-center text-ink-200">{r.O}</td>
              <td className="py-2.5 px-3 text-center text-ink-200">{r.D}</td>
              <td className="py-2.5 px-3 text-center">
                <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${r.rpn >= 200 ? 'bg-red-500/20 text-red-300' : r.rpn >= 100 ? 'bg-amber-500/20 text-amber-300' : 'bg-aqua-500/20 text-aqua-300'}`}>{r.rpn}</span>
              </td>
              <td className="py-2.5 px-3 text-ink-300 text-xs">{r.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FiveWhyView() {
  return (
    <div className="space-y-3">
      {fiveWhys.map((w, i) => (
        <div key={i} className="glass rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {i + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white mb-1">{w.why}</p>
              <p className="text-sm text-ink-300">{w.answer}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="glass-strong rounded-xl p-4 border-aqua-500/30">
        <div className="flex items-center gap-2 mb-2">
          <CheckSquare size={18} className="text-aqua-400" />
          <span className="font-semibold text-white">Root Cause Identified</span>
        </div>
        <p className="text-sm text-ink-200">No automated link between production planning and inventory management. Implement integrated system to prevent recurrence.</p>
      </div>
    </div>
  );
}

function EightDView() {
  return (
    <div className="space-y-2">
      {eightD.map((d, i) => (
        <div key={i} className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
          d.status === 'done' ? 'glass' : d.status === 'active' ? 'glass-strong border-space-400/40' : 'glass opacity-50'
        }`}>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm ${
            d.status === 'done' ? 'bg-aqua-500/20 text-aqua-400' : d.status === 'active' ? 'bg-space-500/20 text-space-300' : 'glass text-ink-400'
          }`}>
            {d.status === 'done' ? '✓' : d.d}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">{d.title}</p>
            <p className="text-xs text-ink-400 mt-0.5">{d.desc}</p>
          </div>
          {d.status === 'active' && <Badge color="space">Active</Badge>}
          {d.status === 'done' && <Badge color="aqua">Done</Badge>}
        </div>
      ))}
    </div>
  );
}

function CAPAView() {
  return (
    <div className="space-y-3">
      <div className="glass-strong rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">CAPA-2026-0047</p>
            <p className="text-xs text-ink-400">Surface scratches on Batch #B-2026-0312</p>
          </div>
          <Badge color="amber">In Progress</Badge>
        </div>
      </div>
      {capaSteps.map((s, i) => (
        <div key={i} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              s.done ? 'bg-aqua-500/20 border-2 border-aqua-400' : 'glass border-2 border-white/10'
            }`}>
              {s.done ? <CheckSquare size={14} className="text-aqua-400" /> : <span className="text-xs text-ink-400">{i + 1}</span>}
            </div>
            {i < capaSteps.length - 1 && <div className="w-0.5 h-8 bg-white/10 mt-1" />}
          </div>
          <div className="flex-1 pb-4">
            <p className={`text-sm font-medium ${s.done ? 'text-white' : 'text-ink-200'}`}>{s.step}</p>
            <p className="text-xs text-ink-400 mt-0.5">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function NCRView() {
  return (
    <div className="space-y-4">
      <div className="glass-strong rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold text-white">NCR-2026-0156</p>
            <p className="text-xs text-ink-400">Nonconformance Report</p>
          </div>
          <Badge color="red">Open</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><span className="text-ink-400">Part:</span> <span className="text-white">Valve Assembly A-200</span></div>
          <div><span className="text-ink-400">Batch:</span> <span className="text-white">B-2026-0312</span></div>
          <div><span className="text-ink-400">Quantity:</span> <span className="text-white">3 units</span></div>
          <div><span className="text-ink-400">Severity:</span> <span className="text-amber-300">Major</span></div>
        </div>
      </div>
      <div className="glass rounded-xl p-4">
        <h4 className="text-sm font-medium text-white mb-2">Description</h4>
        <p className="text-sm text-ink-200">Surface scratches detected on 3 units during final inspection. Scratches range from 2-5mm on the outer casing.</p>
      </div>
      <div className="glass rounded-xl p-4">
        <h4 className="text-sm font-medium text-white mb-2">Disposition</h4>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm">Rework</button>
          <button className="btn-secondary text-sm">Scrap</button>
          <button className="btn-secondary text-sm">Use As Is</button>
          <button className="btn-secondary text-sm">Return to Supplier</button>
        </div>
      </div>
    </div>
  );
}

function APQPView() {
  const phases = [
    { name: 'Plan & Define Program', status: 'done', color: 'bg-aqua-500/20' },
    { name: 'Product Design & Development', status: 'done', color: 'bg-aqua-500/20' },
    { name: 'Process Design & Development', status: 'active', color: 'bg-space-500/20' },
    { name: 'Product & Process Validation', status: 'pending', color: 'glass' },
    { name: 'Feedback & Continuous Improvement', status: 'pending', color: 'glass' },
  ];
  return (
    <div className="space-y-3">
      {phases.map((p, i) => (
        <div key={i} className={`flex items-center gap-3 p-4 rounded-xl ${p.status === 'active' ? 'glass-strong border-space-400/40' : 'glass'} ${p.status === 'pending' ? 'opacity-50' : ''}`}>
          <div className={`w-10 h-10 rounded-xl ${p.color} flex items-center justify-center font-bold text-sm text-white shrink-0`}>
            {p.status === 'done' ? '✓' : i + 1}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">{p.name}</p>
            <p className="text-xs text-ink-400">{p.status === 'done' ? 'Completed' : p.status === 'active' ? 'In progress' : 'Not started'}</p>
          </div>
          {p.status === 'active' && <Badge color="space">Active</Badge>}
        </div>
      ))}
    </div>
  );
}

function PPAPView() {
  const levels = [
    { name: 'Design Record', submitted: true },
    { name: 'Engineering Change Documents', submitted: true },
    { name: 'Customer Engineering Approval', submitted: true },
    { name: 'Design FMEA', submitted: true },
    { name: 'Process Flow Diagram', submitted: true },
    { name: 'Process FMEA', submitted: false },
    { name: 'Control Plan', submitted: false },
    { name: 'Measurement System Analysis', submitted: false },
    { name: 'Qualified Laboratory Results', submitted: false },
    { name: 'Initial Process Studies', submitted: false },
    { name: 'Part Submission Warrant', submitted: false },
  ];
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-ink-300">PPAP Level 3 — 5 of 11 documents submitted</p>
        <Badge color="amber">45% Complete</Badge>
      </div>
      {levels.map((l, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass">
          {l.submitted ? <CheckSquare size={18} className="text-aqua-400 shrink-0" /> : <div className="w-[18px] h-[18px] rounded border-2 border-ink-500 shrink-0" />}
          <span className={`text-sm flex-1 ${l.submitted ? 'text-ink-400 line-through' : 'text-ink-100'}`}>{l.name}</span>
          {l.submitted ? <Badge color="aqua">Submitted</Badge> : <Badge color="space">Pending</Badge>}
        </div>
      ))}
    </div>
  );
}

export default function QualityLab() {
  const { t } = useI18n();
  const [active, setActive] = useState('pareto');
  const activeTool = tools.find((tl) => tl.id === active)!;

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('qualitylab.title')} subtitle={t('qualitylab.subtitle')} />

      <div className="flex flex-wrap gap-2 mb-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = active === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActive(tool.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${isActive ? 'glass-strong border-space-400/40 text-white' : 'glass text-ink-300 hover:text-white'}`}
            >
              <Icon size={15} className={isActive ? 'text-aqua-400' : ''} />
              {tool.title}
            </button>
          );
        })}
      </div>

      <Card>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center">
              <activeTool.icon size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-lg text-white">{activeTool.title}</h2>
              <p className="text-xs text-ink-400">{activeTool.desc}</p>
            </div>
          </div>
          <Badge color="space">Live Demo</Badge>
        </div>

        <div className="mt-4">
          {active === 'pareto' && <ParetoChart />}
          {active === 'fishbone' && <FishboneDiagram />}
          {active === 'spc' && <SPCChart />}
          {active === 'histogram' && <HistogramChart />}
          {active === 'cpk' && <CpkGauge />}
          {active === 'fmea' && <FMEATable />}
          {active === '5why' && <FiveWhyView />}
          {active === '8d' && <EightDView />}
          {active === 'capa' && <CAPAView />}
          {active === 'ncr' && <NCRView />}
          {active === 'apqp' && <APQPView />}
          {active === 'ppap' && <PPAPView />}
          {active === 'msa' && (
            <div className="text-center py-12">
              <FileCheck size={40} className="text-space-400 mx-auto mb-3" />
              <p className="text-ink-200">Gage R&R Study</p>
              <p className="text-sm text-ink-400 mt-1">10 parts × 3 operators × 3 trials</p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-6">
                <div className="glass rounded-xl p-3"><p className="text-xl font-bold text-aqua-300">4.2%</p><p className="text-xs text-ink-400">Repeatability</p></div>
                <div className="glass rounded-xl p-3"><p className="text-xl font-bold text-space-300">3.8%</p><p className="text-xs text-ink-400">Reproducibility</p></div>
                <div className="glass rounded-xl p-3"><p className="text-xl font-bold text-amber-300">8.0%</p><p className="text-xs text-ink-400">Total GRR</p></div>
              </div>
              <p className="text-xs text-aqua-300 mt-4">GRR &lt; 10% — Measurement system acceptable</p>
            </div>
          )}
          {active === 'controlplan' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-ink-400 border-b border-white/10">
                    <th className="py-2 px-3 font-medium">Process</th>
                    <th className="py-2 px-3 font-medium">Characteristic</th>
                    <th className="py-2 px-3 font-medium">Spec</th>
                    <th className="py-2 px-3 font-medium">Method</th>
                    <th className="py-2 px-3 font-medium">Frequency</th>
                    <th className="py-2 px-3 font-medium">Reaction Plan</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Welding', 'Penetration depth', '2.5±0.3mm', 'Ultrasonic test', 'Every 50 pcs', 'Stop & adjust'],
                    ['Assembly', 'Torque', '45±2 Nm', 'Torque wrench', '100%', 'Re-torque'],
                    ['Painting', 'Coating thickness', '50±5μm', 'Gauge', 'Hourly', 'Recoat'],
                    ['Testing', 'Dielectric', '>500V', 'Hi-pot tester', '100%', 'Quarantine'],
                  ].map((r, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                      {r.map((c, j) => <td key={j} className="py-2.5 px-3 text-ink-100">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
