import { useState } from 'react';
import { Mail, Lock, User, ArrowRight, ArrowLeft, Loader2, CheckCircle2, Globe, ChevronDown } from 'lucide-react';
import Starfield from '../components/Starfield';
import Logo from '../components/Logo';
import { useI18n, LANGS, type Lang } from '../i18n';
import { useAuth } from '../auth';

type Mode = 'signin' | 'signup';

export default function Login({ onBack }: { onBack: () => void }) {
  const { t, lang, setLang } = useI18n();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [langOpen, setLangOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const current = LANGS.find((l) => l.code === lang)!;

  const reset = () => {
    setError(null);
    setInfo(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    reset();

    if (mode === 'signup' && password !== confirmPassword) {
      setError(t('auth.errorPasswordMismatch'));
      return;
    }
    if (password.length < 6) {
      setError(t('auth.errorPasswordLength'));
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        const { error: err } = await signIn(email, password);
        if (err) setError(err || t('auth.errorGeneric'));
      } else {
        const { error: err, needsConfirmation } = await signUp(email, password, fullName);
        if (err) {
          setError(err || t('auth.errorGeneric'));
        } else if (needsConfirmation) {
          setInfo(t('auth.checkEmail'));
        }
      }
    } catch {
      setError(t('auth.errorGeneric'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-space-radial flex items-center justify-center px-4 py-10">
      <Starfield count={80} />

      {/* Top bar */}
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-ink-300 hover:text-white transition-colors">
          <ArrowLeft size={16} /> {t('auth.backToHome')}
        </button>
        <div className="relative">
          <button
            onClick={() => setLangOpen((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-sm text-ink-100 hover:bg-white/10 transition-all"
          >
            <Globe size={14} />
            <span>{current.flag}</span>
            <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
          </button>
          {langOpen && (
            <div className="absolute right-0 mt-2 w-40 glass-strong rounded-xl p-1.5 shadow-glass animate-scale-in origin-top-right">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code as Lang); setLangOpen(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${lang === l.code ? 'bg-space-500/20 text-white' : 'text-ink-200 hover:bg-white/5'}`}
                >
                  <span>{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <Logo size={40} />
          <p className="text-xs text-aqua-300 mt-3 uppercase tracking-widest">{t('auth.brandTag')}</p>
        </div>

        <div className="glass-strong rounded-3xl p-7 md:p-8 shadow-glass">
          <h1 className="font-display font-bold text-2xl text-white mb-1.5">
            {mode === 'signin' ? t('auth.welcomeBack') : t('auth.createAccount')}
          </h1>
          <p className="text-sm text-ink-400 mb-6">
            {mode === 'signin' ? t('auth.signInSubtitle') : t('auth.signUpSubtitle')}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="text-sm text-ink-300 mb-1.5 block">{t('auth.fullName')}</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t('auth.fullNamePlaceholder')}
                    className="input-field pl-9"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-sm text-ink-300 mb-1.5 block">{t('auth.email')}</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('auth.emailPlaceholder')}
                  className="input-field pl-9"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-ink-300 mb-1.5 block">{t('auth.password')}</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.passwordPlaceholder')}
                  className="input-field pl-9"
                />
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="text-sm text-ink-300 mb-1.5 block">{t('auth.confirmPassword')}</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
                  <input
                    required
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t('auth.passwordPlaceholder')}
                    className="input-field pl-9"
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-red-500/15 text-red-300 text-sm">{error}</div>
            )}
            {info && (
              <div className="p-3 rounded-xl bg-aqua-500/15 text-aqua-300 text-sm flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" /> {info}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3 mt-2 disabled:opacity-60">
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  {mode === 'signin' ? t('auth.signingIn') : t('auth.signingUp')}
                </>
              ) : (
                <>
                  {mode === 'signin' ? t('auth.signIn') : t('auth.signUp')}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-ink-400">
            {mode === 'signin' ? t('auth.noAccount') : t('auth.haveAccount')}{' '}
            <button
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); reset(); }}
              className="text-aqua-300 hover:text-aqua-200 font-medium"
            >
              {mode === 'signin' ? t('auth.switchToSignUp') : t('auth.switchToSignIn')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
