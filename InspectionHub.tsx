import { useState } from 'react';
import {
  ScanLine, QrCode, Barcode, Camera, FileText, PenTool,
  CheckCircle2, XCircle, Clock, MapPin, Plus,
} from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const inspections = [
  { id: 'INS-0042', item: 'Valve Assembly A-200', inspector: 'Hassan M.', status: 'passed', date: '2026-03-15', location: 'Plant 1 - Line 3' },
  { id: 'INS-0041', item: 'Circuit Board CB-55', inspector: 'Sara K.', status: 'failed', date: '2026-03-15', location: 'Plant 2 - Line 1' },
  { id: 'INS-0040', item: 'Steel Pipe P-12', inspector: 'Ahmed R.', status: 'pending', date: '2026-03-14', location: 'Warehouse A' },
  { id: 'INS-0039', item: 'Motor Housing M-8', inspector: 'Hassan M.', status: 'passed', date: '2026-03-14', location: 'Plant 1 - Line 2' },
  { id: 'INS-0038', item: 'Sensor Unit S-100', inspector: 'Lisa T.', status: 'passed', date: '2026-03-13', location: 'Plant 3 - Lab' },
];

const checklistItems = [
  { label: 'Visual inspection complete', checked: true },
  { label: 'Dimensions within tolerance', checked: true },
  { label: 'Surface finish acceptable', checked: true },
  { label: 'Material certification verified', checked: false },
  { label: 'Functional test passed', checked: false },
  { label: 'Documentation attached', checked: false },
];

export default function InspectionHub() {
  const { t } = useI18n();
  const [checklist, setChecklist] = useState(checklistItems);
  const [scanning, setScanning] = useState(false);

  const toggle = (i: number) => setChecklist((c) => c.map((item, idx) => idx === i ? { ...item, checked: !item.checked } : item));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('inspection.title')}
        subtitle={t('inspection.subtitle')}
        action={
          <button className="btn-primary">
            <Plus size={18} /> {t('inspection.newInspection')}
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scanner */}
        <Card className="lg:col-span-1">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <ScanLine size={18} className="text-aqua-400" /> {t('inspection.scanner')}
          </h3>
          <div className="relative aspect-square glass rounded-2xl flex items-center justify-center overflow-hidden">
            {scanning ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="absolute inset-x-8 top-8 bottom-8 border-2 border-aqua-400/50 rounded-2xl" />
                <div className="absolute inset-x-8 h-0.5 bg-aqua-400 shadow-glow-aqua animate-[float_2s_ease-in-out_infinite]" />
                <QrCode size={64} className="text-aqua-400/30" />
                <p className="text-sm text-ink-300 mt-4">{t('inspection.scanning')}</p>
              </div>
            ) : (
              <button onClick={() => { setScanning(true); setTimeout(() => setScanning(false), 2500); }} className="flex flex-col items-center gap-3 text-ink-300 hover:text-white transition-colors">
                <div className="flex gap-3">
                  <QrCode size={40} />
                  <Barcode size={40} />
                </div>
                <span className="text-sm">{t('inspection.tapToScan')}</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button className="btn-ghost glass text-sm"><Camera size={16} /> {t('inspection.photo')}</button>
            <button className="btn-ghost glass text-sm"><FileText size={16} /> {t('inspection.report')}</button>
          </div>
        </Card>

        {/* Active inspection */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <FileText size={18} className="text-space-300" /> {t('inspection.activeInspection')}
            </h3>
            <Badge color="amber">{t('inspection.inProgress')}</Badge>
          </div>
          <div className="glass rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-medium text-white">Valve Assembly A-200</p>
                <p className="text-xs text-ink-400 flex items-center gap-1 mt-0.5"><MapPin size={11} /> Plant 1 - Line 3</p>
              </div>
              <span className="text-xs text-ink-400 font-mono">INS-0042</span>
            </div>
          </div>
          <div className="space-y-2 mb-4">
            {checklist.map((item, i) => (
              <button key={i} onClick={() => toggle(i)} className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all text-left">
                {item.checked ? <CheckCircle2 size={18} className="text-aqua-400 shrink-0" /> : <div className="w-[18px] h-[18px] rounded-full border-2 border-ink-500 shrink-0" />}
                <span className={`text-sm ${item.checked ? 'text-ink-400 line-through' : 'text-ink-100'}`}>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn-primary flex-1"><PenTool size={16} /> {t('inspection.signSubmit')}</button>
            <button className="btn-ghost glass"><XCircle size={16} /></button>
          </div>
        </Card>
      </div>

      {/* Recent inspections */}
      <Card className="mt-6">
        <h3 className="font-semibold text-white mb-4">{t('inspection.recentInspections')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-400 border-b border-white/10">
                <th className="py-2 px-3 font-medium">{t('inspection.colId')}</th>
                <th className="py-2 px-3 font-medium">{t('inspection.colItem')}</th>
                <th className="py-2 px-3 font-medium">{t('inspection.colInspector')}</th>
                <th className="py-2 px-3 font-medium">{t('inspection.colLocation')}</th>
                <th className="py-2 px-3 font-medium">{t('inspection.colDate')}</th>
                <th className="py-2 px-3 font-medium">{t('inspection.colStatus')}</th>
              </tr>
            </thead>
            <tbody>
              {inspections.map((ins) => (
                <tr key={ins.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="py-2.5 px-3 font-mono text-xs text-ink-300">{ins.id}</td>
                  <td className="py-2.5 px-3 text-white">{ins.item}</td>
                  <td className="py-2.5 px-3 text-ink-200">{ins.inspector}</td>
                  <td className="py-2.5 px-3 text-ink-300 text-xs">{ins.location}</td>
                  <td className="py-2.5 px-3 text-ink-300 text-xs">{ins.date}</td>
                  <td className="py-2.5 px-3">
                    {ins.status === 'passed' && <Badge color="aqua"><CheckCircle2 size={11} className="mr-1" /> {t('inspection.passed')}</Badge>}
                    {ins.status === 'failed' && <Badge color="red"><XCircle size={11} className="mr-1" /> {t('inspection.failed')}</Badge>}
                    {ins.status === 'pending' && <Badge color="amber"><Clock size={11} className="mr-1" /> {t('inspection.pending')}</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
