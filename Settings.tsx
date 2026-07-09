import { useState } from 'react';
import { Globe, Moon, Bell, Shield, Smartphone, Palette, Check } from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n, LANGS, type Lang } from '../i18n';
import { useTheme } from '../theme';

export default function Settings() {
  const { t, lang, setLang } = useI18n();
  const { theme, setTheme } = useTheme();
  const [notif, setNotif] = useState({ email: true, push: true, weekly: false, product: true });
  const [twoFA, setTwoFA] = useState(true);

  const Toggle = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
    <button onClick={onClick} className={`w-11 h-6 rounded-full transition-colors ${on ? 'bg-aqua-500' : 'bg-ink-700'}`}>
      <div className={`w-5 h-5 rounded-full bg-white transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'} mt-0.5`} />
    </button>
  );

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('nav.settings')} subtitle="Manage your account, preferences & security" />

      <div className="space-y-6 max-w-3xl">
        {/* Language */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Globe size={18} className="text-space-300" /> Language</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {LANGS.map((l) => (
              <button key={l.code} onClick={() => setLang(l.code as Lang)} className={`flex items-center gap-2 p-3 rounded-xl transition-all ${lang === l.code ? 'glass-strong border-space-400/40' : 'glass hover:bg-white/5'}`}>
                <span className="text-lg">{l.flag}</span>
                <span className="text-sm text-ink-100">{l.label}</span>
                {lang === l.code && <Check size={15} className="ml-auto text-aqua-400" />}
              </button>
            ))}
          </div>
        </Card>

        {/* Theme */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Palette size={18} className="text-aqua-400" /> Theme</h3>
          <div className="grid grid-cols-3 gap-3">
            {(['light', 'auto', 'dark'] as const).map((th) => {
              const Icon = th === 'light' ? Globe : th === 'dark' ? Moon : Smartphone;
              return (
                <button key={th} onClick={() => setTheme(th)} className={`p-4 rounded-xl transition-all ${theme === th ? 'glass-strong border-space-400/40' : 'glass hover:bg-white/5'}`}>
                  <Icon size={22} className={`mx-auto mb-2 ${theme === th ? 'text-aqua-400' : 'text-ink-400'}`} />
                  <p className={`text-sm ${theme === th ? 'text-white' : 'text-ink-300'}`}>{t(`theme.${th}`)}</p>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Bell size={18} className="text-amber-400" /> Notifications</h3>
          <div className="space-y-3">
            {[
              { key: 'email', label: 'Email notifications', desc: 'Receive updates via email' },
              { key: 'push', label: 'Push notifications', desc: 'Browser push alerts' },
              { key: 'weekly', label: 'Weekly digest', desc: 'Summary of your week' },
              { key: 'product', label: 'Product updates', desc: 'New features & announcements' },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between p-3 rounded-lg glass">
                <div>
                  <p className="text-sm text-white">{n.label}</p>
                  <p className="text-xs text-ink-400">{n.desc}</p>
                </div>
                <Toggle on={notif[n.key as keyof typeof notif]} onClick={() => setNotif((s) => ({ ...s, [n.key]: !s[n.key as keyof typeof notif] }))} />
              </div>
            ))}
          </div>
        </Card>

        {/* Security */}
        <Card>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Shield size={18} className="text-red-400" /> Security</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg glass">
              <div>
                <p className="text-sm text-white">Two-Factor Authentication</p>
                <p className="text-xs text-ink-400">Extra security for your account</p>
              </div>
              <div className="flex items-center gap-2">
                {twoFA && <Badge color="aqua">Enabled</Badge>}
                <Toggle on={twoFA} onClick={() => setTwoFA((v) => !v)} />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg glass">
              <div>
                <p className="text-sm text-white">Change Password</p>
                <p className="text-xs text-ink-400">Last changed 3 months ago</p>
              </div>
              <button className="btn-ghost glass text-sm">Change</button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg glass">
              <div>
                <p className="text-sm text-white">Active Devices</p>
                <p className="text-xs text-ink-400">2 devices connected</p>
              </div>
              <button className="btn-ghost glass text-sm">Manage</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
