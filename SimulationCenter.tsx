import { useState } from 'react';
import {
  Factory, ScanLine, Warehouse, ClipboardCheck, Building2,
  Activity, Gauge, ShieldAlert, Zap, Search, Trophy,
  Star, Lock, CheckCircle2, Play, Bot, ChevronRight,
  TrendingUp, Target, Flame, Crown,
} from 'lucide-react';
import { Card, PageHeader, Badge, ProgressBar } from '../components/ui';
import { useI18n } from '../i18n';

const simulations = [
  { id: 'factory', icon: Factory, title: 'Factory Simulation', desc: 'Run a virtual production line, manage quality at each station', level: 5, xp: 500, difficulty: 'Intermediate', color: 'from-space-500 to-sky-500', unlocked: true, progress: 60 },
  { id: 'inspection', icon: ScanLine, title: 'Inspection Simulation', desc: 'Perform incoming, in-process & final inspections', level: 4, xp: 400, difficulty: 'Beginner', color: 'from-aqua-500 to-emerald-500', unlocked: true, progress: 75 },
  { id: 'warehouse', icon: Warehouse, title: 'Warehouse Simulation', desc: 'Manage inventory quality, FIFO & storage conditions', level: 3, xp: 350, difficulty: 'Beginner', color: 'from-amber-500 to-orange-500', unlocked: true, progress: 40 },
  { id: 'audit', icon: ClipboardCheck, title: 'Audit Simulation', desc: 'Conduct internal QMS audits, find nonconformities', level: 7, xp: 700, difficulty: 'Advanced', color: 'from-purple-500 to-space-600', unlocked: true, progress: 25 },
  { id: 'supplier', icon: Building2, title: 'Supplier Audit', desc: 'Evaluate supplier quality systems & score performance', level: 6, xp: 600, difficulty: 'Advanced', color: 'from-sky-500 to-space-600', unlocked: false, progress: 0 },
  { id: 'production', icon: Factory, title: 'Production Line', desc: 'Optimize throughput while maintaining quality standards', level: 8, xp: 800, difficulty: 'Advanced', color: 'from-space-600 to-purple-600', unlocked: false, progress: 0 },
  { id: 'complaint', icon: ShieldAlert, title: 'Customer Complaint', desc: 'Handle complaints, root cause & CAPA workflow', level: 5, xp: 500, difficulty: 'Intermediate', color: 'from-red-500 to-rose-600', unlocked: true, progress: 50 },
  { id: 'spc', icon: Activity, title: 'SPC Simulation', desc: 'Monitor control charts, identify special causes', level: 6, xp: 600, difficulty: 'Intermediate', color: 'from-aqua-600 to-space-600', unlocked: true, progress: 30 },
  { id: 'msa', icon: Gauge, title: 'MSA Simulation', desc: 'Conduct Gage R&R studies, assess measurement systems', level: 7, xp: 700, difficulty: 'Advanced', color: 'from-space-500 to-aqua-600', unlocked: false, progress: 0 },
  { id: 'fmea', icon: ShieldAlert, title: 'FMEA Workshop', desc: 'Identify failure modes, calculate RPN & prioritize actions', level: 6, xp: 600, difficulty: 'Intermediate', color: 'from-amber-600 to-red-500', unlocked: true, progress: 15 },
  { id: 'lean', icon: Zap, title: 'Lean Simulation', desc: 'Reduce waste, implement 5S & value stream mapping', level: 4, xp: 400, difficulty: 'Beginner', color: 'from-emerald-500 to-aqua-500', unlocked: true, progress: 80 },
  { id: 'rootcause', icon: Search, title: 'Root Cause Challenge', desc: 'Use 5-Why & fishbone to find root causes', level: 5, xp: 500, difficulty: 'Intermediate', color: 'from-purple-500 to-amber-500', unlocked: true, progress: 45 },
];

const leaderboard = [
  { rank: 1, name: 'Sarah Chen', xp: 12400, avatar: 'SC', badge: Crown },
  { rank: 2, name: 'Ahmed Hassan', xp: 11200, avatar: 'AH', badge: Trophy },
  { rank: 3, name: 'Lisa Park', xp: 10800, avatar: 'LP', badge: Star },
  { rank: 4, name: 'Hassan Megahed', xp: 9800, avatar: 'HM', badge: null, isYou: true },
  { rank: 5, name: 'Carlos Ruiz', xp: 9200, avatar: 'CR', badge: null },
];

const achievements = [
  { icon: Factory, title: 'Factory Master', desc: 'Complete all factory levels', earned: true, color: 'text-space-300' },
  { icon: ScanLine, title: 'Inspector Pro', desc: '100 inspections passed', earned: true, color: 'text-aqua-300' },
  { icon: Activity, title: 'SPC Champion', desc: 'Identify 50 special causes', earned: false, color: 'text-emerald-300' },
  { icon: ShieldAlert, title: 'CAPA Hero', desc: 'Close 25 CAPAs on time', earned: true, color: 'text-amber-300' },
  { icon: Zap, title: 'Lean Wizard', desc: 'Reduce waste by 80%', earned: false, color: 'text-purple-300' },
  { icon: Trophy, title: 'Quality Master', desc: 'Reach Level 20', earned: false, color: 'text-red-300' },
];

export default function SimulationCenter() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<typeof simulations[0] | null>(null);
  const [tab, setTab] = useState<'simulations' | 'leaderboard' | 'achievements'>('simulations');

  if (selected) {
    return (
      <div className="animate-fade-in max-w-4xl mx-auto">
        <button onClick={() => setSelected(null)} className="btn-ghost mb-4">
          <ChevronRight size={16} className="rotate-180" /> {t('simulation.back')}
        </button>

        <div className="relative overflow-hidden glass-strong rounded-2xl mb-6">
          <div className={`h-48 bg-gradient-to-br ${selected.color} relative`}>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <selected.icon size={40} className="text-white" />
              </div>
            </div>
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge color="space">{selected.difficulty}</Badge>
              <Badge color="aqua">{t('simulation.level')} {selected.level}</Badge>
            </div>
          </div>
          <div className="p-6">
            <h1 className="font-display font-bold text-2xl text-white mb-2">{selected.title}</h1>
            <p className="text-ink-300 mb-4">{selected.desc}</p>
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center gap-1.5 text-sm text-ink-200"><Target size={15} className="text-aqua-400" /> {selected.xp} XP</span>
              <span className="flex items-center gap-1.5 text-sm text-ink-200"><TrendingUp size={15} className="text-space-300" /> {selected.progress}% {t('simulation.complete')}</span>
            </div>
            <ProgressBar value={selected.progress} className="mb-5" />
            <button className="btn-primary w-full text-lg py-4">
              <Play size={20} fill="white" /> {selected.progress > 0 ? t('simulation.continue') : t('simulation.start')}
            </button>
          </div>
        </div>

        {/* Simulation levels */}
        <Card>
          <h3 className="font-display font-semibold text-lg text-white mb-4">{t('simulation.levels')}</h3>
          <div className="space-y-2">
            {Array.from({ length: selected.level }, (_, i) => {
              const completed = i < Math.floor(selected.progress / 20);
              const current = i === Math.floor(selected.progress / 20);
              return (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  current ? 'glass-strong border-space-400/40' : completed ? 'glass' : 'glass opacity-50'
                }`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    completed ? 'bg-aqua-500/20' : current ? 'bg-space-500/20' : 'glass'
                  }`}>
                    {completed ? <CheckCircle2 size={18} className="text-aqua-400" /> : <span className="text-sm font-bold text-ink-300">{i + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{t('simulation.level')} {i + 1}: {['Setup', 'Calibration', 'Production', 'Inspection', 'Optimization', 'Audit', 'Mastery'][i] || 'Challenge'}</p>
                    <p className="text-xs text-ink-400">{completed ? t('simulation.completed') : current ? t('simulation.inProgress') : t('simulation.locked')}</p>
                  </div>
                  {completed && <Badge color="aqua">{t('simulation.done')}</Badge>}
                  {current && <Badge color="space">{t('simulation.active')}</Badge>}
                </div>
              );
            })}
          </div>
        </Card>

        {/* AI Mentor */}
        <Card className="mt-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-space-600 flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-white">{t('simulation.aiMentor')}</h3>
              <p className="text-xs text-ink-400">{t('simulation.aiMentorDesc')}</p>
            </div>
          </div>
          <div className="glass rounded-xl p-4 text-sm text-ink-100">
            <p className="mb-2">Welcome to {selected.title}! I'll guide you through each step:</p>
            <ul className="space-y-1.5 text-ink-300">
              <li className="flex items-start gap-2"><CheckCircle2 size={15} className="text-aqua-400 mt-0.5 shrink-0" /> I'll explain each scenario before you start</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={15} className="text-aqua-400 mt-0.5 shrink-0" /> I'll analyze your decisions in real-time</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={15} className="text-aqua-400 mt-0.5 shrink-0" /> I'll explain mistakes and suggest improvements</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={15} className="text-aqua-400 mt-0.5 shrink-0" /> You'll earn XP for each correct decision</li>
            </ul>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('simulation.title')}
        subtitle={t('simulation.subtitle')}
        action={
          <div className="flex items-center gap-3">
            <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-2">
              <Zap size={16} className="text-amber-400" />
              <span className="text-sm font-semibold text-white">9,800 XP</span>
            </div>
            <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-2">
              <Flame size={16} className="text-orange-400" />
              <span className="text-sm font-semibold text-white">Level 12</span>
            </div>
          </div>
        }
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(['simulations', 'leaderboard', 'achievements'] as const).map((tb) => (
          <button key={tb} onClick={() => setTab(tb)} className={`tab-btn capitalize ${tab === tb ? 'tab-active' : 'tab-inactive'}`}>
            {tb === 'simulations' ? t('simulation.tabSimulations') : tb === 'leaderboard' ? t('simulation.tabLeaderboard') : t('simulation.tabAchievements')}
          </button>
        ))}
      </div>

      {tab === 'simulations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {simulations.map((sim) => {
            const Icon = sim.icon;
            return (
              <Card
                key={sim.id}
                className={`group cursor-pointer hover:border-space-400/40 transition-all duration-300 ${!sim.unlocked ? 'opacity-60' : ''}`}
              >
                <div onClick={() => sim.unlocked && setSelected(sim)}>
                  <div className={`h-32 rounded-xl bg-gradient-to-br ${sim.color} relative overflow-hidden mb-4`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <Icon size={48} className="absolute right-3 bottom-2 text-white/20" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Play size={20} className="text-white ml-0.5" fill="white" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge color="space">{sim.difficulty}</Badge>
                    </div>
                    {!sim.unlocked && (
                      <div className="absolute top-3 right-3">
                        <div className="w-7 h-7 rounded-lg bg-black/40 backdrop-blur-md flex items-center justify-center">
                          <Lock size={14} className="text-ink-300" />
                        </div>
                      </div>
                    )}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white mb-1">{sim.title}</h3>
                  <p className="text-sm text-ink-400 mb-3 line-clamp-2">{sim.desc}</p>
                  <div className="flex items-center justify-between text-xs text-ink-400 mb-3">
                    <span className="flex items-center gap-1"><Target size={12} className="text-aqua-400" /> {sim.xp} XP</span>
                    <span className="flex items-center gap-1"><TrendingUp size={12} className="text-space-300" /> Lv {sim.level}</span>
                  </div>
                  {sim.unlocked && sim.progress > 0 && (
                    <div>
                      <ProgressBar value={sim.progress} />
                      <p className="text-xs text-aqua-300 mt-1">{sim.progress}% {t('simulation.complete')}</p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'leaderboard' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Top 3 podium */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {leaderboard.slice(0, 3).map((p, i) => {
              const Badge2 = p.badge;
              return (
                <div key={p.rank} className={`text-center ${i === 0 ? 'mt-0' : i === 1 ? 'mt-8' : 'mt-4'}`}>
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-bold text-xl md:text-2xl mx-auto mb-2 ${
                    i === 0 ? 'shadow-glow-aqua' : ''
                  }`}>
                    {p.avatar}
                  </div>
                  {Badge2 && <Badge2 size={20} className={`mx-auto mb-1 ${i === 0 ? 'text-amber-400' : i === 1 ? 'text-ink-300' : 'text-orange-400'}`} />}
                  <p className="text-sm font-medium text-white truncate">{p.name}</p>
                  <p className="text-xs text-ink-400">{p.xp.toLocaleString()} XP</p>
                </div>
              );
            })}
          </div>

          {/* Full leaderboard */}
          <Card>
            <div className="space-y-2">
              {leaderboard.map((p) => (
                <div key={p.rank} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${p.isYou ? 'glass-strong border-space-400/40' : 'hover:bg-white/5'}`}>
                  <span className={`w-8 text-center font-bold ${p.rank <= 3 ? 'text-amber-400' : 'text-ink-400'}`}>#{p.rank}</span>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-semibold text-sm">
                    {p.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{p.name} {p.isYou && <span className="text-aqua-400 text-xs">({t('simulation.you')})</span>}</p>
                    <p className="text-xs text-ink-400">{p.xp.toLocaleString()} XP</p>
                  </div>
                  {p.rank <= 3 && <Trophy size={16} className={p.rank === 1 ? 'text-amber-400' : p.rank === 2 ? 'text-ink-300' : 'text-orange-400'} />}
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a) => {
            const Icon = a.icon;
            return (
              <Card key={a.title} className={`text-center ${!a.earned ? 'opacity-50' : ''}`}>
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-3">
                  <Icon size={28} className={a.color} />
                </div>
                <h3 className="font-display font-semibold text-white mb-1">{a.title}</h3>
                <p className="text-sm text-ink-400 mb-2">{a.desc}</p>
                {a.earned ? <Badge color="aqua"><CheckCircle2 size={11} className="mr-1" /> {t('simulation.earned')}</Badge> : <Badge color="space">{t('simulation.locked')}</Badge>}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
