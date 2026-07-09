import { useState } from 'react';
import {
  FileText, Download, Search, FileCheck, ClipboardList,
  ShieldAlert, Activity, Gauge, BookOpen, FileSpreadsheet,
  Star, Eye, Filter,
} from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const templates = [
  { title: 'ISO 9001:2015 Quality Manual', category: 'ISO', type: 'Word', downloads: 4200, rating: 4.9, icon: FileText, color: 'from-space-500 to-space-700', premium: true },
  { title: 'FMEA Template (AIAG-VDA)', category: 'Risk', type: 'Excel', downloads: 3800, rating: 4.8, icon: ShieldAlert, color: 'from-red-500 to-rose-600', premium: true },
  { title: 'Control Plan Template', category: 'Process', type: 'Excel', downloads: 3100, rating: 4.7, icon: ClipboardList, color: 'from-aqua-500 to-aqua-700', premium: false },
  { title: 'SPC Control Chart Template', category: 'Statistics', type: 'Excel', downloads: 2900, rating: 4.8, icon: Activity, color: 'from-sky-500 to-space-600', premium: false },
  { title: 'Gage R&R Study Template', category: 'MSA', type: 'Excel', downloads: 2400, rating: 4.6, icon: Gauge, color: 'from-amber-500 to-orange-500', premium: true },
  { title: 'Internal Audit Checklist', category: 'Audit', type: 'Word', downloads: 5100, rating: 4.9, icon: FileCheck, color: 'from-purple-500 to-space-600', premium: false },
  { title: 'CAPA Report Template', category: 'Quality', type: 'Word', downloads: 3600, rating: 4.7, icon: ShieldAlert, color: 'from-emerald-500 to-aqua-500', premium: false },
  { title: 'Nonconformance Report (NCR)', category: 'Quality', type: 'Word', downloads: 2800, rating: 4.6, icon: FileText, color: 'from-red-500 to-amber-500', premium: false },
  { title: 'PPAP Submission Package', category: 'Automotive', type: 'Excel', downloads: 1900, rating: 4.8, icon: FileCheck, color: 'from-space-600 to-purple-600', premium: true },
  { title: 'APQP Project Plan', category: 'Automotive', type: 'Excel', downloads: 1700, rating: 4.7, icon: ClipboardList, color: 'from-aqua-600 to-space-600', premium: true },
  { title: '5-Why Analysis Worksheet', category: 'Root Cause', type: 'Word', downloads: 4300, rating: 4.9, icon: FileText, color: 'from-amber-500 to-red-500', premium: false },
  { title: '8D Problem Solving Template', category: 'Root Cause', type: 'Word', downloads: 3900, rating: 4.8, icon: ShieldAlert, color: 'from-space-500 to-sky-500', premium: false },
  { title: 'Supplier Quality Manual', category: 'Supplier', type: 'Word', downloads: 2200, rating: 4.5, icon: BookOpen, color: 'from-emerald-500 to-space-500', premium: true },
  { title: 'Inspection Report Template', category: 'Inspection', type: 'Word', downloads: 3400, rating: 4.7, icon: FileCheck, color: 'from-sky-500 to-aqua-500', premium: false },
  { title: 'Process Flow Diagram Template', category: 'Process', type: 'Excel', downloads: 2100, rating: 4.6, icon: Activity, color: 'from-purple-500 to-amber-500', premium: false },
  { title: 'Quality Objectives Tracker', category: 'Management', type: 'Excel', downloads: 2600, rating: 4.7, icon: FileSpreadsheet, color: 'from-space-500 to-aqua-500', premium: false },
];

const categories = ['All', 'ISO', 'Risk', 'Process', 'Statistics', 'MSA', 'Audit', 'Quality', 'Automotive', 'Root Cause', 'Supplier', 'Inspection', 'Management'];

export default function Templates() {
  const { t } = useI18n();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = templates.filter((tpl) => {
    const matchCat = filter === 'All' || tpl.category === filter;
    const matchSearch = tpl.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('templates.title')}
        subtitle={t('templates.subtitle')}
        action={
          <button className="btn-primary">
            <Download size={16} /> {t('templates.downloadAll')}
          </button>
        }
      />

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('templates.searchPlaceholder')}
            className="input-field pl-9"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter size={15} className="text-ink-400 shrink-0" />
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${filter === c ? 'tab-active' : 'tab-inactive'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Templates grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((tpl, i) => {
          const Icon = tpl.icon;
          return (
            <Card key={i} className="group hover:border-space-400/40 transition-all duration-300">
              <div className={`h-28 rounded-xl bg-gradient-to-br ${tpl.color} relative overflow-hidden mb-4 flex items-center justify-center`}>
                <Icon size={36} className="text-white/70" />
                {tpl.premium && (
                  <div className="absolute top-2.5 right-2.5">
                    <Badge color="amber">{t('templates.premium')}</Badge>
                  </div>
                )}
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-xs font-medium text-white/80 bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-md">{tpl.type}</span>
                </div>
              </div>
              <h3 className="font-medium text-white text-sm mb-1 line-clamp-2 min-h-[2.5rem]">{tpl.title}</h3>
              <div className="flex items-center gap-2 text-xs text-ink-400 mb-3">
                <span className="flex items-center gap-0.5"><Star size={12} className="text-amber-400" fill="currentColor" /> {tpl.rating}</span>
                <span>·</span>
                <span className="flex items-center gap-0.5"><Download size={12} /> {tpl.downloads.toLocaleString()}</span>
                <span>·</span>
                <span>{tpl.category}</span>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary flex-1 text-sm py-2">
                  <Eye size={14} /> {t('templates.preview')}
                </button>
                <button className="btn-primary text-sm py-2 px-3">
                  <Download size={14} />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <FileText size={40} className="text-ink-500 mx-auto mb-3" />
          <p className="text-ink-300">{t('templates.noResults')}</p>
        </div>
      )}
    </div>
  );
}
