import { useState, useEffect } from 'react';
import {
  Rocket, Globe, ChevronDown, Sparkles, ShieldCheck, Brain,
  Factory, Award, Users, Zap, ArrowRight, CheckCircle2,
} from 'lucide-react';
import Starfield from '../components/Starfield';
import Logo from '../components/Logo';
import { useI18n, LANGS, type Lang } from '../i18n';

const featureDefs = [
  { key: 'ai', icon: Brain, color: 'from-space-500 to-sky-500' },
  { key: 'sim', icon: Factory, color: 'from-aqua-500 to-emerald-500' },
  { key: 'lab', icon: ShieldCheck, color: 'from-sky-500 to-space-600' },
  { key: 'cert', icon: Award, color: 'from-amber-500 to-orange-500' },
  { key: 'community', icon: Users, color: 'from-purple-500 to-space-600' },
  { key: 'xp', icon: Zap, color: 'from-emerald-500 to-aqua-600' },
];

const statDefs = [
  { value: '50K+', key: 'learners' },
  { value: '200+', key: 'courses' },
  { value: '15+', key: 'simulations' },
  { value: '98%', key: 'satisfaction' },
];

export default function Landing({ onEnter }: { onEnter: () => void }) {
  const { t, lang, setLang } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = LANGS.find((l) => l.code === lang)!;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-space-radial">
      <Starfield count={120} />

      {/* Nav bar */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-glass' : 'bg-transparent'}`}>
        <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
          <Logo size={36} />
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm font-medium text-ink-100 hover:bg-white/10 transition-all"
              >
                <Globe size={16} />
                <span className="hidden sm:inline">{current.flag} {current.label}</span>
                <ChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-44 glass-strong rounded-xl p-1.5 shadow-glass animate-scale-in origin-top-right">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code as Lang); setLangOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${lang === l.code ? 'bg-space-500/20 text-white' : 'text-ink-200 hover:bg-white/5'}`}
                    >
                      <span className="text-base">{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={onEnter} className="btn-primary text-sm px-5 py-2.5">
              {t('app.enter')}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        {/* Floating logo orb */}
        <div className="relative mb-10 animate-float">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-space-500/40 to-aqua-500/40 blur-3xl scale-150" />
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-space-800 via-space-900 to-ink-950 shadow-glow-blue flex items-center justify-center border border-white/10">
            <div className="absolute inset-0 rounded-full border-2 border-white/5" />
            <div className="absolute -inset-4 rounded-full border border-aqua-400/20 animate-[orbit_8s_linear_infinite]" />
            <div className="absolute -inset-8 rounded-full border border-space-400/10" />
            <Logo size={64} variant="icon" showText={false} />
          </div>
        </div>

        <div className="animate-fade-in max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-aqua-300 mb-6">
            <Sparkles size={13} />
            {t('app.tagline')}
          </div>

          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6">
            <span className="text-white">QUAL</span>
            <span className="gradient-text glow-text">IO</span>
          </h1>

          <p className="text-lg md:text-2xl text-ink-200 max-w-2xl mx-auto mb-4 leading-relaxed">
            {t('landing.heroSubtitle')}
          </p>
          <p className="text-base md:text-lg text-ink-400 max-w-xl mx-auto mb-10">
            {t('app.welcome')}
          </p>

          <button
            onClick={onEnter}
            className="group btn-primary text-lg px-10 py-4 animate-pulse-slow"
          >
            <Rocket size={20} className="group-hover:translate-x-1 transition-transform" />
            {t('app.enter')}
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {statDefs.map((s) => (
            <div key={s.key} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold gradient-text">{s.value}</div>
              <div className="text-sm text-ink-400 mt-1">{t(`landing.stat.${s.key}`)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white mb-4">
            {t('landing.featuresTitle1')} <span className="gradient-text">{t('landing.featuresTitle2')}</span>
          </h2>
          <p className="text-lg text-ink-300 max-w-2xl mx-auto">
            {t('landing.featuresSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureDefs.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.key}
                className="premium-card group animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-xl text-white mb-2">{t(`landing.feature.${f.key}.title`)}</h3>
                <p className="text-sm text-ink-300 leading-relaxed">{t(`landing.feature.${f.key}.desc`)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative overflow-hidden glass-strong rounded-3xl p-12">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-space-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-aqua-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                {t('landing.ctaTitle')}
              </h2>
              <p className="text-lg text-ink-300 mb-8">
                {t('landing.ctaSubtitle')}
              </p>
              <button onClick={onEnter} className="group btn-primary text-lg px-10 py-4">
                <Rocket size={20} className="group-hover:translate-x-1 transition-transform" />
                {t('app.enter')}
              </button>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-ink-400">
                {['landing.ctaItem1', 'landing.ctaItem2', 'landing.ctaItem3'].map((key) => (
                  <span key={key} className="flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-aqua-400" />
                    {t(key)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-sm text-ink-400 border-t border-white/5">
        {t('app.founder')} · © 2026 QUALIO · {t('landing.footerTag')}
      </footer>
    </div>
  );
}
