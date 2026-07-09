import { Award, BookOpen, Star, TrendingUp, Calendar, Edit3, Share2, Zap, Flame, Trophy } from 'lucide-react';
import { Card, PageHeader, Badge, ProgressBar } from '../components/ui';
import { useI18n } from '../i18n';
import { useAuth } from '../auth';

const achievements = [
  { icon: Flame, title: '30-Day Streak', desc: 'Learn 30 days in a row', color: 'text-orange-400', bg: 'bg-orange-500/10', earned: true },
  { icon: Award, title: 'ISO Certified', desc: 'Complete ISO 9001 path', color: 'text-space-300', bg: 'bg-space-500/10', earned: true },
  { icon: BookOpen, title: 'Bookworm', desc: 'Complete 10 courses', color: 'text-aqua-300', bg: 'bg-aqua-500/10', earned: true },
  { icon: Star, title: 'Top Contributor', desc: 'Post 50 community contributions', color: 'text-amber-300', bg: 'bg-amber-500/10', earned: true },
  { icon: Trophy, title: 'Quality Champion', desc: 'Earn 5 certificates', color: 'text-purple-300', bg: 'bg-purple-500/10', earned: false },
  { icon: Zap, title: 'AI Power User', desc: 'Use AI Assistant 100 times', color: 'text-space-300', bg: 'bg-space-500/10', earned: false },
];

const activity = [
  { action: 'Completed lesson', detail: 'ISO 9001 Clause 7.5', time: '2h ago' },
  { action: 'Earned certificate', detail: 'ISO 9001 Lead Auditor', time: '1d ago' },
  { action: 'Asked AI Assistant', detail: 'SOP for incoming inspection', time: '2d ago' },
  { action: 'Completed quiz', detail: 'SPC Knowledge Check', time: '3d ago' },
  { action: 'Posted in community', detail: 'FMEA best practices', time: '4d ago' },
];

export default function Profile() {
  const { t } = useI18n();
  const { user } = useAuth();
  const displayName = (user?.user_metadata?.full_name as string) || user?.email?.split('@')[0] || 'User';
  const initials = displayName.split(' ').map((p) => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('profile.title')}
        action={
          <div className="flex gap-2">
            <button className="btn-ghost glass"><Share2 size={16} /> {t('profile.share')}</button>
            <button className="btn-primary"><Edit3 size={16} /> {t('profile.editProfile')}</button>
          </div>
        }
      />

      {/* Profile header */}
      <div className="relative overflow-hidden glass-strong rounded-2xl mb-6">
        <div className="h-32 bg-gradient-to-r from-space-600 via-space-500 to-aqua-500 relative">
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-bold text-3xl border-4 border-ink-900 shrink-0">
              {initials}
            </div>
            <div className="flex-1">
              <h2 className="font-display font-bold text-2xl text-white">{displayName}</h2>
              <p className="text-ink-300">Senior Quality Engineer · QUALIO</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <Badge color="aqua">Level 12</Badge>
                <Badge color="space">Quality Pro</Badge>
                <span className="text-xs text-ink-400 flex items-center gap-1"><Calendar size={12} /> {t('profile.joined')} Jan 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Flame, label: t('profile.dayStreak'), value: '24', color: 'text-orange-400', bg: 'bg-orange-500/10' },
          { icon: Star, label: t('profile.xpPoints'), value: '4,820', color: 'text-amber-300', bg: 'bg-amber-500/10' },
          { icon: Award, label: t('profile.certificates'), value: '4', color: 'text-aqua-300', bg: 'bg-aqua-500/10' },
          { icon: TrendingUp, label: t('profile.globalRank'), value: '#142', color: 'text-space-300', bg: 'bg-space-500/10' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-2`}>
                <Icon size={20} className={s.color} />
              </div>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-ink-400">{s.label}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements */}
        <div className="lg:col-span-2">
          <Card>
            <h3 className="font-semibold text-white mb-4">{t('profile.achievements')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {achievements.map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.title} className={`p-4 rounded-xl text-center transition-all ${a.earned ? 'glass hover:bg-white/5' : 'glass opacity-40'}`}>
                    <div className={`w-12 h-12 rounded-xl ${a.bg} flex items-center justify-center mx-auto mb-2`}>
                      <Icon size={22} className={a.color} />
                    </div>
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{a.desc}</p>
                    {a.earned && <Badge color="aqua">{t('profile.earned')}</Badge>}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Activity */}
          <Card className="mt-6">
            <h3 className="font-semibold text-white mb-4">{t('profile.recentActivity')}</h3>
            <div className="space-y-3">
              {activity.map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all">
                  <div className="w-2 h-2 rounded-full bg-aqua-400 mt-2 shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-white">{a.action}</p>
                    <p className="text-xs text-ink-400">{a.detail}</p>
                  </div>
                  <span className="text-xs text-ink-500">{a.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Skills */}
        <div>
          <Card>
            <h3 className="font-semibold text-white mb-4">{t('profile.skills')}</h3>
            <div className="space-y-3">
              {[
                { skill: 'ISO 9001', level: 90 },
                { skill: 'Six Sigma', level: 75 },
                { skill: 'Auditing', level: 85 },
                { skill: 'FMEA', level: 70 },
                { skill: 'SPC', level: 65 },
                { skill: 'Lean Mfg', level: 80 },
              ].map((s) => (
                <div key={s.skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-ink-200">{s.skill}</span>
                    <span className="text-ink-400">{s.level}%</span>
                  </div>
                  <ProgressBar value={s.level} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
