import { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, FileText, Video, TrendingUp, Plus, Building2, Star } from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const jobs = [
  { title: 'Quality Manager', company: 'TechCorp Industries', location: 'Dubai, UAE', type: 'Full-time', salary: '$80K-$120K', remote: true, posted: '2d ago', match: 92 },
  { title: 'Senior Quality Engineer', company: 'AutoMfg Co.', location: 'Stuttgart, Germany', type: 'Full-time', salary: '$70K-$95K', remote: false, posted: '5h ago', match: 88 },
  { title: 'ISO 9001 Lead Auditor', company: 'CertifyGlobal', location: 'Remote', type: 'Contract', salary: '$60/hr', remote: true, posted: '1d ago', match: 85 },
  { title: 'Six Sigma Black Belt', company: 'AeroSystems', location: 'Toulouse, France', type: 'Full-time', salary: '$90K-$130K', remote: 'Hybrid', posted: '3d ago', match: 79 },
];

const careerPath = [
  { level: 'Quality Inspector', current: false, done: true },
  { level: 'Quality Engineer', current: false, done: true },
  { level: 'Senior Quality Engineer', current: true, done: false },
  { level: 'Quality Manager', current: false, done: false },
  { level: 'Quality Director', current: false, done: false },
];

export default function Career() {
  const { t } = useI18n();
  const [tab, setTab] = useState<'jobs' | 'cv' | 'path'>('jobs');

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('career.title')} subtitle={t('career.subtitle')} />

      <div className="flex gap-2 mb-6">
        {(['jobs', 'cv', 'path'] as const).map((tb) => (
          <button key={tb} onClick={() => setTab(tb)} className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${tab === tb ? 'glass-strong text-white' : 'glass text-ink-300'}`}>
            {tb === 'cv' ? t('career.tabCv') : tb === 'path' ? t('career.tabPath') : t('career.tabJobs')}
          </button>
        ))}
      </div>

      {tab === 'jobs' && (
        <div className="space-y-4">
          {jobs.map((j, i) => (
            <Card key={i} className="hover:border-space-400/40 transition-all cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center shrink-0">
                  <Building2 size={22} className="text-space-300" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-white">{j.title}</h3>
                    <Badge color="aqua">{j.match}% {t('career.match')}</Badge>
                  </div>
                  <p className="text-sm text-ink-300">{j.company}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-ink-400">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {j.location}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {j.type}</span>
                    <span className="flex items-center gap-1"><DollarSign size={12} /> {j.salary}</span>
                    {j.remote && <Badge color="space">{t('common.remote')}</Badge>}
                    <span>· {j.posted}</span>
                  </div>
                </div>
                <button className="btn-primary text-sm">{t('career.apply')}</button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'cv' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><FileText size={18} className="text-space-300" /> {t('career.cvBuilder')}</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-ink-300 mb-1.5 block">{t('career.summaryLabel')}</label>
                <textarea className="input-field min-h-[100px]" placeholder={t('career.summaryPlaceholder')} defaultValue="Quality professional with 8+ years of experience in ISO 9001, Six Sigma, and lean manufacturing. Proven track record of reducing defects by 40% and improving FPY to 96%." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-ink-300 mb-1.5 block">{t('career.yearsLabel')}</label>
                  <input className="input-field" defaultValue="8" />
                </div>
                <div>
                  <label className="text-sm text-ink-300 mb-1.5 block">{t('career.titleLabel')}</label>
                  <input className="input-field" defaultValue="Senior Quality Engineer" />
                </div>
              </div>
              <div>
                <label className="text-sm text-ink-300 mb-1.5 block">{t('career.skillsLabel')}</label>
                <div className="flex flex-wrap gap-2">
                  {['ISO 9001', 'Six Sigma', 'FMEA', 'SPC', 'Auditing', 'CAPA', 'Lean'].map((s) => (
                    <Badge key={s} color="space">{s}</Badge>
                  ))}
                  <button className="text-xs text-space-300 hover:text-space-200">{t('career.addSkill')}</button>
                </div>
              </div>
              <button className="btn-primary"><Plus size={16} /> {t('career.addSection')}</button>
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold text-white mb-3">{t('career.aiInterviewPrep')}</h3>
            <p className="text-sm text-ink-300 mb-4">{t('career.aiInterviewDesc')}</p>
            <button className="btn-primary w-full mb-3"><Video size={16} /> {t('career.startMockInterview')}</button>
            <div className="space-y-2">
              {['Tell me about your experience with ISO 9001.', 'How do you handle a nonconformance?', 'Describe a successful CAPA you led.'].map((q) => (
                <div key={q} className="glass rounded-lg p-3 text-sm text-ink-200">{q}</div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'path' && (
        <Card>
          <h3 className="font-semibold text-white mb-6 flex items-center gap-2"><TrendingUp size={18} className="text-aqua-400" /> {t('career.yourCareerPath')}</h3>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-white/10" />
            {careerPath.map((p, i) => (
              <div key={i} className="relative flex items-center gap-4 pb-8 last:pb-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ${
                  p.done ? 'bg-aqua-500/20 border-2 border-aqua-400' : p.current ? 'bg-space-500/20 border-2 border-space-400 animate-pulse' : 'glass border-2 border-white/10'
                }`}>
                  {p.done && <Star size={16} className="text-aqua-400" fill="currentColor" />}
                  {p.current && <Briefcase size={16} className="text-space-300" />}
                </div>
                <div>
                  <p className={`font-medium ${p.current ? 'text-white' : p.done ? 'text-ink-300' : 'text-ink-400'}`}>{p.level}</p>
                  {p.current && <Badge color="space">{t('career.current')}</Badge>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
