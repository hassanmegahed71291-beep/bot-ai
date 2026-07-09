import { useState } from 'react';
import {
  Flame, BookOpen, Clock, Star, Trophy, Send, Sparkles,
  Play, Award, Bell, Calendar, Target, TrendingUp, ChevronRight,
  CheckCircle2, Circle, Zap, ArrowRight, Factory, FlaskConical,
  Bot, Users, Activity, Brain,
} from 'lucide-react';
import { Card, SectionTitle, ProgressBar, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const stats = [
  { icon: Flame, label: 'dash.streak', value: '24', color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { icon: BookOpen, label: 'dash.courses', value: '12', color: 'text-space-300', bg: 'bg-space-500/10' },
  { icon: Clock, label: 'dash.hours', value: '86', color: 'text-aqua-300', bg: 'bg-aqua-500/10' },
  { icon: Star, label: 'dash.pts', value: '4,820', color: 'text-amber-300', bg: 'bg-amber-500/10' },
  { icon: Trophy, label: 'dash.rank', value: '#142', color: 'text-purple-300', bg: 'bg-purple-500/10' },
];

const inProgressCourses = [
  { title: 'ISO 9001:2015 Foundations', progress: 72, module: 'Module 4 of 6', color: 'from-space-500 to-space-700' },
  { title: 'Root Cause Analysis', progress: 45, module: 'Module 2 of 5', color: 'from-aqua-500 to-aqua-700' },
  { title: 'Statistical Process Control', progress: 88, module: 'Module 7 of 8', color: 'from-space-400 to-aqua-500' },
];

const quickActions = [
  { icon: BookOpen, label: 'Continue Learning', color: 'from-space-500 to-sky-500' },
  { icon: Factory, label: 'Simulation', color: 'from-aqua-500 to-emerald-500' },
  { icon: FlaskConical, label: 'Quality Lab', color: 'from-sky-500 to-space-600' },
  { icon: Bot, label: 'Ask AI', color: 'from-purple-500 to-space-600' },
];

const notifications = [
  { text: 'New certificate issued: ISO 9001 Lead Auditor', time: '2h ago', type: 'success' },
  { text: 'AI Assistant completed your SOP draft', time: '5h ago', type: 'info' },
  { text: 'Weekly quality report is ready', time: '1d ago', type: 'info' },
  { text: 'New course available: FMEA Advanced', time: '2d ago', type: 'new' },
];

const calendarEvents = [
  { day: 2, title: 'ISO Audit', color: 'bg-space-500' },
  { day: 8, title: 'SPC Review', color: 'bg-aqua-500' },
  { day: 15, title: 'Team Training', color: 'bg-amber-500' },
  { day: 22, title: 'QBR Meeting', color: 'bg-purple-500' },
  { day: 28, title: 'Certification', color: 'bg-red-500' },
];

const missions = [
  { text: 'Complete 1 lesson in ISO 9001', done: false, xp: 50 },
  { text: 'Ask AI Assistant 1 question', done: true, xp: 20 },
  { text: 'Review 1 inspection report', done: false, xp: 30 },
  { text: 'Complete 1 simulation challenge', done: false, xp: 75 },
];

const aiSuggestions = [
  'Explain ISO 9001:2015 Clause 7.5',
  'Create a CAPA for customer complaint',
  'Generate an inspection checklist',
  'Analyze defect trends',
];

const recentActivity = [
  { icon: BookOpen, text: 'Completed lesson: ISO 9001 Clause 7.5', time: '2h ago', color: 'text-space-300' },
  { icon: Award, text: 'Earned certificate: ISO 9001 Lead Auditor', time: '1d ago', color: 'text-amber-300' },
  { icon: Bot, text: 'Asked AI: SOP for incoming inspection', time: '2d ago', color: 'text-aqua-300' },
  { icon: Factory, text: 'Completed Factory Simulation Level 3', time: '3d ago', color: 'text-emerald-300' },
  { icon: Users, text: 'Posted in community: FMEA best practices', time: '4d ago', color: 'text-purple-300' },
];

export default function Dashboard() {
  const { t } = useI18n();
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [missionsState, setMissionsState] = useState(missions);

  const sendAi = () => {
    if (!aiInput.trim()) return;
    setAiMessages((m) => [
      ...m,
      { role: 'user', text: aiInput },
      { role: 'ai', text: `I can help with "${aiInput}". Here's a structured approach: First, identify the scope and applicable standards. Then gather relevant data and documentation. Finally, generate a compliant output with traceability. Would you like me to draft this?` },
    ]);
    setAiInput('');
  };

  const toggleMission = (i: number) => {
    setMissionsState((ms) => ms.map((m, idx) => (idx === i ? { ...m, done: !m.done } : m)));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome banner */}
      <div className="relative overflow-hidden glass-strong rounded-2xl p-6 md:p-8">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-space-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-aqua-500/20 rounded-full blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-aqua-300 text-sm font-medium mb-2">
              <Sparkles size={15} /> {t('dash.today')}
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-white mb-1">
              {t('dash.welcome')}, Hassan
            </h1>
            <p className="text-ink-300">You're on a 24-day streak. Keep the momentum going!</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center px-5 py-3 glass rounded-xl">
              <div className="text-3xl font-bold gradient-text">24</div>
              <div className="text-xs text-ink-400 mt-0.5">{t('dash.streak')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((a) => {
          const Icon = a.icon;
          return (
            <button key={a.label} className="premium-card group text-left">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon size={22} className="text-white" />
              </div>
              <p className="text-sm font-medium text-white">{a.label}</p>
              <div className="flex items-center gap-1 text-xs text-ink-400 mt-1 group-hover:text-aqua-300 transition-colors">
                Open <ArrowRight size={11} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="hover:border-space-400/40 transition-all duration-300">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <Icon size={20} className={s.color} />
              </div>
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-ink-400 mt-0.5">{t(s.label)}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <SectionTitle
              title={t('dash.continueLearning')}
              icon={<Play size={18} className="text-aqua-400" />}
              action={<button className="text-sm text-space-300 hover:text-space-200 flex items-center gap-1">{t('dash.viewAll')} <ChevronRight size={14} /></button>}
            />
            <div className="space-y-3">
              {inProgressCourses.map((c) => (
                <div key={c.title} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shrink-0`}>
                    <BookOpen size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-medium text-white truncate">{c.title}</h3>
                      <span className="text-sm font-semibold text-aqua-300 shrink-0">{c.progress}%</span>
                    </div>
                    <p className="text-xs text-ink-400 mb-2">{c.module}</p>
                    <ProgressBar value={c.progress} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Assistant */}
          <Card>
            <SectionTitle title={t('dash.aiAssistant')} icon={<Sparkles size={18} className="text-space-300" />} />
            <div className="space-y-3 mb-3 max-h-48 overflow-y-auto">
              {aiMessages.length === 0 ? (
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setAiInput(s)}
                      className="px-3 py-1.5 rounded-lg glass text-sm text-ink-200 hover:text-white hover:bg-white/10 transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : (
                aiMessages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm ${
                      m.role === 'user' ? 'bg-space-500/30 text-white' : 'glass text-ink-100'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex gap-2">
              <input
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendAi()}
                placeholder={t('dash.askAi')}
                className="input-field flex-1 text-sm"
              />
              <button onClick={sendAi} className="btn-primary px-4 py-3">
                <Send size={16} />
              </button>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card>
            <SectionTitle title="Recent Activity" icon={<Activity size={18} className="text-aqua-400" />} />
            <div className="space-y-2">
              {recentActivity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all">
                    <div className="w-9 h-9 rounded-lg glass flex items-center justify-center shrink-0">
                      <Icon size={16} className={a.color} />
                    </div>
                    <p className="flex-1 text-sm text-ink-100">{a.text}</p>
                    <span className="text-xs text-ink-500">{a.time}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Daily Mission */}
          <Card>
            <SectionTitle title={t('dash.dailyMission')} icon={<Target size={18} className="text-amber-400" />} />
            <p className="text-sm text-ink-300 mb-3">{t('dash.mission')}</p>
            <div className="space-y-2">
              {missionsState.map((m, i) => (
                <button
                  key={i}
                  onClick={() => toggleMission(i)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all text-left"
                >
                  {m.done ? <CheckCircle2 size={18} className="text-aqua-400 shrink-0" /> : <Circle size={18} className="text-ink-500 shrink-0" />}
                  <span className={`flex-1 text-sm ${m.done ? 'text-ink-400 line-through' : 'text-ink-100'}`}>{m.text}</span>
                  <span className="flex items-center gap-1 text-xs text-amber-300 font-medium">
                    <Zap size={12} /> {m.xp}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <SectionTitle title="AI Recommendations" icon={<Brain size={18} className="text-purple-300" />} />
            <div className="space-y-2">
              {[
                { text: 'Review FMEA basics before advancing', icon: BookOpen },
                { text: 'Try the SPC simulation challenge', icon: Factory },
                { text: 'Join the Six Sigma community group', icon: Users },
              ].map((r, i) => {
                const Icon = r.icon;
                return (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg glass hover:bg-white/5 transition-all cursor-pointer">
                    <Icon size={16} className="text-purple-300 shrink-0" />
                    <p className="flex-1 text-sm text-ink-100">{r.text}</p>
                    <ArrowRight size={14} className="text-ink-400" />
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Notifications */}
          <Card>
            <SectionTitle title={t('dash.notifications')} icon={<Bell size={18} className="text-space-300" />} />
            <div className="space-y-2">
              {notifications.map((n, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-all">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    n.type === 'success' ? 'bg-aqua-400' : n.type === 'new' ? 'bg-amber-400' : 'bg-space-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink-100">{n.text}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom row: Progress + Calendar + Certificates */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <SectionTitle title={t('dash.progress')} icon={<TrendingUp size={18} className="text-aqua-400" />} />
          <div className="space-y-4">
            {[
              { label: 'ISO 9001', value: 72 },
              { label: 'Six Sigma', value: 54 },
              { label: 'Lean Mfg', value: 88 },
              { label: 'Auditing', value: 33 },
            ].map((p) => (
              <div key={p.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-ink-200">{p.label}</span>
                  <span className="text-ink-400">{p.value}%</span>
                </div>
                <ProgressBar value={p.value} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title={t('dash.calendar')} icon={<Calendar size={18} className="text-space-300" />} />
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="text-ink-500 font-medium py-1">{d}</div>
            ))}
            {Array.from({ length: 30 }, (_, i) => {
              const event = calendarEvents.find((e) => e.day === i + 1);
              return (
                <div
                  key={i}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm ${
                    event ? 'relative' : 'text-ink-300 hover:bg-white/5'
                  }`}
                >
                  {event && <div className={`absolute inset-0 ${event.color} opacity-20 rounded-lg`} />}
                  <span className={`relative ${event ? 'text-white font-medium' : ''}`}>{i + 1}</span>
                  {event && <div className={`absolute bottom-1 w-1 h-1 rounded-full ${event.color}`} />}
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <SectionTitle title={t('dash.certificates')} icon={<Award size={18} className="text-amber-400" />} />
          <div className="space-y-3">
            {[
              { name: 'ISO 9001 Lead Auditor', date: 'Mar 2026', verified: true },
              { name: 'Six Sigma Green Belt', date: 'Feb 2026', verified: true },
              { name: 'Lean Manufacturing', date: 'Jan 2026', verified: true },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-3 p-3 rounded-xl glass hover:bg-white/5 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-700/20 flex items-center justify-center shrink-0">
                  <Award size={18} className="text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{c.name}</p>
                  <p className="text-xs text-ink-400">{c.date}</p>
                </div>
                <Badge color="aqua">Verified</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
