import { useState } from 'react';
import { Award, QrCode, Download, Share2, ShieldCheck, Search, Eye } from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';
import { useAuth } from '../auth';

const certificates = [
  { id: 'CERT-2026-0142', name: 'ISO 9001:2015 Lead Auditor', issuer: 'QUALIO Academy', date: 'Mar 15, 2026', grade: 'Distinction', color: 'from-space-500 to-space-700' },
  { id: 'CERT-2026-0098', name: 'Six Sigma Green Belt', issuer: 'QUALIO Academy', date: 'Feb 20, 2026', grade: 'Pass', color: 'from-aqua-500 to-aqua-700' },
  { id: 'CERT-2026-0067', name: 'Lean Manufacturing Specialist', issuer: 'QUALIO Academy', date: 'Jan 10, 2026', grade: 'Distinction', color: 'from-amber-500 to-orange-600' },
  { id: 'CERT-2025-0312', name: 'Root Cause Analysis Practitioner', issuer: 'QUALIO Academy', date: 'Dec 5, 2025', grade: 'Pass', color: 'from-purple-500 to-space-700' },
];

export default function Certificates() {
  const { t } = useI18n();
  const { user } = useAuth();
  const displayName = (user?.user_metadata?.full_name as string) || user?.email?.split('@')[0] || 'User';
  const [selected, setSelected] = useState<typeof certificates[0] | null>(null);
  const [verifyId, setVerifyId] = useState('');
  const [verifyResult, setVerifyResult] = useState<null | 'valid' | 'invalid'>(null);

  const verify = () => {
    if (!verifyId.trim()) return;
    const found = certificates.find((c) => c.id.toLowerCase() === verifyId.toLowerCase());
    setVerifyResult(found ? 'valid' : 'invalid');
  };

  if (selected) {
    return (
      <div className="animate-fade-in max-w-3xl mx-auto">
        <button onClick={() => setSelected(null)} className="btn-ghost mb-4 text-ink-200">← {t('common.back')}</button>
        <div className="relative overflow-hidden glass-strong rounded-2xl">
          {/* Certificate */}
          <div className={`relative p-8 md:p-12 bg-gradient-to-br ${selected.color}`}>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-4 border-2 border-white/20 rounded-xl" />
            <div className="relative text-center text-white">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Award size={32} />
                </div>
              </div>
              <p className="text-sm uppercase tracking-widest opacity-80 mb-2">{t('certificates.certOfAchievement')}</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-1">QUALIO Academy</h2>
              <p className="text-sm opacity-70 mb-6">{t('certificates.thisCertifies')}</p>
              <p className="font-display font-bold text-2xl mb-2">{displayName}</p>
              <p className="text-sm opacity-70 mb-4">{t('certificates.completedText')}</p>
              <p className="font-display font-semibold text-xl mb-6">{selected.name}</p>
              <div className="flex justify-center gap-8 text-sm">
                <div>
                  <p className="opacity-60 text-xs">{t('certificates.date')}</p>
                  <p className="font-medium">{selected.date}</p>
                </div>
                <div>
                  <p className="opacity-60 text-xs">{t('certificates.grade')}</p>
                  <p className="font-medium">{selected.grade}</p>
                </div>
                <div>
                  <p className="opacity-60 text-xs">{t('certificates.id')}</p>
                  <p className="font-mono text-xs">{selected.id}</p>
                </div>
              </div>
              <div className="mt-8 flex justify-center">
                <div className="w-24 h-24 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <QrCode size={48} />
                </div>
              </div>
            </div>
          </div>
          {/* Actions */}
          <div className="p-5 flex gap-2">
            <button className="btn-primary flex-1"><Download size={16} /> {t('certificates.downloadPdf')}</button>
            <button className="btn-ghost glass"><Share2 size={16} /> {t('certificates.share')}</button>
            <button className="btn-ghost glass"><Eye size={16} /> {t('certificates.verifyBtn')}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('certificates.title')} subtitle={t('certificates.subtitle')} />

      {/* Verification */}
      <Card className="mb-6">
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <ShieldCheck size={18} className="text-aqua-400" /> {t('certificates.publicVerification')}
        </h3>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={verifyId}
              onChange={(e) => setVerifyId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && verify()}
              placeholder={t('certificates.idPlaceholder')}
              className="input-field pl-9"
            />
          </div>
          <button onClick={verify} className="btn-primary">{t('certificates.verify')}</button>
        </div>
        {verifyResult && (
          <div className={`mt-3 p-3 rounded-xl flex items-center gap-2 text-sm ${
            verifyResult === 'valid' ? 'bg-aqua-500/15 text-aqua-300' : 'bg-red-500/15 text-red-300'
          }`}>
            <ShieldCheck size={16} />
            {verifyResult === 'valid' ? t('certificates.validMsg') : t('certificates.invalidMsg')}
          </div>
        )}
      </Card>

      {/* Certificate grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certificates.map((c) => (
          <Card key={c.id} className="group cursor-pointer hover:border-space-400/40 transition-all" >
            <div onClick={() => setSelected(c)}>
              <div className={`h-32 rounded-xl bg-gradient-to-br ${c.color} relative overflow-hidden mb-4`}>
                <div className="absolute inset-0 bg-black/20" />
                <Award size={56} className="absolute right-3 bottom-2 text-white/15" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Award size={32} className="mx-auto mb-1" />
                    <p className="text-xs uppercase tracking-widest opacity-80">{t('certificates.certificateLabel')}</p>
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-white mb-1">{c.name}</h3>
              <p className="text-xs text-ink-400 mb-3">{c.issuer} · {c.date}</p>
              <div className="flex items-center justify-between">
                <Badge color="aqua">{c.grade}</Badge>
                <span className="text-xs font-mono text-ink-400">{c.id}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
