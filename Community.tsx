import { useState } from 'react';
import { Users, MessageCircle, Heart, Share2, Plus, UserCheck, Hash } from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';
import { useAuth } from '../auth';

const posts = [
  { author: 'Sara Khaled', role: 'Quality Engineer', avatar: 'SK', time: '2h ago', text: 'Just completed my ISO 9001 Lead Auditor certification through QUALIO Academy. The AI assistant was incredibly helpful for understanding complex clauses!', likes: 24, comments: 8, tags: ['ISO9001', 'Certification'] },
  { author: 'Ahmed Ramadan', role: 'Quality Manager', avatar: 'AR', time: '5h ago', text: 'Has anyone used the FMEA tool in Quality Lab? Looking for best practices on RPN thresholds for our automotive line.', likes: 12, comments: 15, tags: ['FMEA', 'Automotive'] },
  { author: 'Lisa Thompson', role: 'Auditor', avatar: 'LT', time: '1d ago', text: 'The Pareto chart feature saved me hours of analysis. Identified that 80% of our defects come from just 2 processes. Highly recommend!', likes: 38, comments: 12, tags: ['Pareto', 'Analysis'] },
];

const groups = [
  { name: 'ISO 9001 Professionals', members: 12400, icon: '📋' },
  { name: 'Six Sigma Practitioners', members: 8200, icon: '📊' },
  { name: 'Quality Auditors Network', members: 5600, icon: '🔍' },
  { name: 'Lean Manufacturing', members: 4300, icon: '⚡' },
];

const experts = [
  { name: 'Dr. James Chen', role: 'Quality Director', company: 'TechCorp', followers: '12.4K', avatar: 'JC' },
  { name: 'Maria Garcia', role: 'Six Sigma Master BB', company: 'AutoMfg', followers: '8.7K', avatar: 'MG' },
  { name: 'Hassan Megahed', role: 'Founder & CEO', company: 'QUALIO', followers: '24.1K', avatar: 'HM' },
];

export default function Community() {
  const { t } = useI18n();
  const { user } = useAuth();
  const displayName = (user?.user_metadata?.full_name as string) || user?.email?.split('@')[0] || 'User';
  const initials = displayName.split(' ').map((p) => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  const [tab, setTab] = useState<'feed' | 'groups' | 'experts'>('feed');
  const [liked, setLiked] = useState<number[]>([]);

  const toggleLike = (i: number) => setLiked((l) => l.includes(i) ? l.filter((x) => x !== i) : [...l, i]);

  const tabLabel = (tb: 'feed' | 'groups' | 'experts') =>
    tb === 'feed' ? t('community.tabFeed') : tb === 'groups' ? t('community.tabGroups') : t('community.tabExperts');

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('community.title')}
        subtitle={t('community.subtitle')}
        action={<button className="btn-primary"><Plus size={18} /> {t('community.newPost')}</button>}
      />

      <div className="flex gap-2 mb-6">
        {(['feed', 'groups', 'experts'] as const).map((tb) => (
          <button key={tb} onClick={() => setTab(tb)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === tb ? 'glass-strong text-white' : 'glass text-ink-300'}`}>
            {tabLabel(tb)}
          </button>
        ))}
      </div>

      {tab === 'feed' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {/* Composer */}
            <Card>
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-semibold shrink-0">{initials}</div>
                <input placeholder={t('community.composerPlaceholder')} className="input-field flex-1" />
              </div>
            </Card>
            {posts.map((p, i) => (
              <Card key={i}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-semibold shrink-0">{p.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-white">{p.author}</p>
                      <Badge color="space">{p.role}</Badge>
                    </div>
                    <p className="text-xs text-ink-400">{p.time}</p>
                  </div>
                </div>
                <p className="text-ink-100 mb-3">{p.text}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((tag) => (
                    <span key={tag} className="text-xs text-space-300 flex items-center gap-0.5"><Hash size={11} />{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                  <button onClick={() => toggleLike(i)} className={`flex items-center gap-1.5 text-sm transition-colors ${liked.includes(i) ? 'text-red-400' : 'text-ink-400 hover:text-white'}`}>
                    <Heart size={16} fill={liked.includes(i) ? 'currentColor' : 'none'} /> {p.likes + (liked.includes(i) ? 1 : 0)}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-ink-400 hover:text-white"><MessageCircle size={16} /> {p.comments}</button>
                  <button className="flex items-center gap-1.5 text-sm text-ink-400 hover:text-white ml-auto"><Share2 size={16} /></button>
                </div>
              </Card>
            ))}
          </div>
          <div className="space-y-4">
            <Card>
              <h3 className="font-semibold text-white mb-3">{t('community.trendingTopics')}</h3>
              <div className="space-y-2">
                {['ISO 9001:2015', 'Six Sigma', 'CAPA', 'FMEA', 'Lean Manufacturing'].map((tg) => (
                  <div key={tg} className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <Hash size={14} className="text-space-400" />
                    <span className="text-sm text-ink-200">{tg}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'groups' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groups.map((g) => (
            <Card key={g.name} className="flex items-center gap-4 hover:border-space-400/40 transition-all cursor-pointer">
              <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-2xl">{g.icon}</div>
              <div className="flex-1">
                <h3 className="font-medium text-white">{g.name}</h3>
                <p className="text-xs text-ink-400 flex items-center gap-1"><Users size={12} /> {g.members.toLocaleString()} {t('community.members')}</p>
              </div>
              <button className="btn-ghost glass text-sm"><Plus size={14} /> {t('community.join')}</button>
            </Card>
          ))}
        </div>
      )}

      {tab === 'experts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {experts.map((e) => (
            <Card key={e.name} className="text-center hover:border-space-400/40 transition-all">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">{e.avatar}</div>
              <h3 className="font-medium text-white">{e.name}</h3>
              <p className="text-xs text-ink-400">{e.role}</p>
              <p className="text-xs text-space-300 mt-1">{e.company}</p>
              <p className="text-xs text-ink-400 mt-2">{e.followers} {t('community.followers')}</p>
              <button className="btn-ghost glass w-full mt-3 text-sm"><UserCheck size={14} /> {t('community.follow')}</button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
