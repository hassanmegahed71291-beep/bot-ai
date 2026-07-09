import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard, GraduationCap, Bot, FlaskConical, ScanLine,
  FileBarChart, Award, Users, Briefcase, ShoppingBag, Settings, User,
  Menu, X, Search, Bell, Sun, Moon, Monitor, Globe, ChevronDown, LogOut,
  Factory, FileText, ChevronLeft,
} from 'lucide-react';
import Starfield from './Starfield';
import Logo from './Logo';
import { useI18n, LANGS, type Lang } from '../i18n';
import { useTheme } from '../theme';
import { useAuth } from '../auth';

export type PageId =
  | 'dashboard' | 'academy' | 'simulation' | 'ai' | 'lab' | 'inspection'
  | 'reports' | 'certificates' | 'community' | 'career'
  | 'marketplace' | 'templates' | 'settings' | 'profile';

const NAV: { id: PageId; icon: typeof LayoutDashboard; key: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, key: 'nav.dashboard' },
  { id: 'academy', icon: GraduationCap, key: 'nav.academy' },
  { id: 'simulation', icon: Factory, key: 'nav.simulation' },
  { id: 'ai', icon: Bot, key: 'nav.ai' },
  { id: 'lab', icon: FlaskConical, key: 'nav.lab' },
  { id: 'inspection', icon: ScanLine, key: 'nav.inspection' },
  { id: 'reports', icon: FileBarChart, key: 'nav.reports' },
  { id: 'certificates', icon: Award, key: 'nav.certificates' },
  { id: 'community', icon: Users, key: 'nav.community' },
  { id: 'career', icon: Briefcase, key: 'nav.career' },
  { id: 'marketplace', icon: ShoppingBag, key: 'nav.marketplace' },
  { id: 'templates', icon: FileText, key: 'nav.templates' },
  { id: 'settings', icon: Settings, key: 'nav.settings' },
  { id: 'profile', icon: User, key: 'nav.profile' },
];

const MOBILE_NAV: PageId[] = ['dashboard', 'academy', 'simulation', 'ai', 'lab'];

export default function AppShell({
  page,
  onNavigate,
  onExit,
  children,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  onExit: () => void;
  children: ReactNode;
}) {
  const { t, lang, setLang } = useI18n();
  const { theme, setTheme } = useTheme();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const current = LANGS.find((l) => l.code === lang)!;

  const displayName = (user?.user_metadata?.full_name as string) || user?.email?.split('@')[0] || 'User';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSignOut = async () => {
    setProfileOpen(false);
    await signOut();
    onExit();
  };

  const sidebarWidth = collapsed ? 'lg:pl-20' : 'lg:pl-64';

  const Sidebar = (
    <div className="flex flex-col h-full">
      <div className={`px-5 py-5 flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <button onClick={onExit} className="hover:opacity-80 transition-opacity">
          {collapsed ? <Logo size={32} variant="icon" showText={false} /> : <Logo size={32} />}
        </button>
        <button onClick={() => setMobileOpen(false)} className="lg:hidden text-ink-300 hover:text-white">
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`nav-item w-full ${active ? 'nav-item-active' : ''} ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? t(item.key) : undefined}
            >
              <Icon size={18} className={`shrink-0 ${active ? 'text-aqua-400' : ''}`} />
              {!collapsed && <span>{t(item.key)}</span>}
              {!collapsed && active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-aqua-400 animate-pulse" />}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5">
        <button
          onClick={() => setCollapsed((v) => !v)}
          className={`hidden lg:flex nav-item w-full ${collapsed ? 'justify-center' : ''}`}
        >
          <ChevronLeft size={18} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          {!collapsed && <span>{t('common.collapse')}</span>}
        </button>
        <div className={`glass-card p-3 flex items-center gap-3 ${collapsed ? 'lg:justify-center lg:px-0' : ''} mt-2`}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-semibold text-sm shrink-0">
            {initials}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{displayName}</p>
              <p className="text-xs text-ink-400 truncate">{user?.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-space-radial">
      <Starfield count={60} />

      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex fixed inset-y-0 left-0 z-30 glass border-r border-white/5 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
        {Sidebar}
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 glass-strong border-r border-white/10 animate-slide-up">
            {Sidebar}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className={`${sidebarWidth} relative z-10 transition-all duration-300`}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 glass border-b border-white/5 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-ink-200 hover:text-white">
            <Menu size={22} />
          </button>

          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              placeholder={t('common.search')}
              className="input-field pl-9 py-2 text-sm"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Theme toggle */}
            <div className="flex items-center glass rounded-lg p-0.5">
              {(['light', 'auto', 'dark'] as const).map((th) => {
                const Icon = th === 'light' ? Sun : th === 'dark' ? Moon : Monitor;
                return (
                  <button
                    key={th}
                    onClick={() => setTheme(th)}
                    className={`p-1.5 rounded-md transition-all ${theme === th ? 'bg-space-500/30 text-white' : 'text-ink-400 hover:text-white'}`}
                    title={t(`theme.${th}`)}
                  >
                    <Icon size={15} />
                  </button>
                );
              })}
            </div>

            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg glass text-sm text-ink-100 hover:bg-white/10 transition-all"
              >
                <Globe size={15} />
                <span className="hidden sm:inline">{current.flag}</span>
                <ChevronDown size={12} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 glass-strong rounded-xl p-1.5 shadow-glass animate-scale-in origin-top-right">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code as Lang);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                        lang === l.code ? 'bg-space-500/20 text-white' : 'text-ink-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg glass text-ink-200 hover:text-white hover:bg-white/10 transition-all">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-aqua-400 animate-pulse" />
            </button>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="w-9 h-9 rounded-full bg-gradient-to-br from-space-500 to-aqua-500 flex items-center justify-center text-white font-semibold text-sm hover:shadow-glow-blue transition-all"
              >
                {initials}
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 glass-strong rounded-xl p-1.5 shadow-glass animate-scale-in origin-top-right">
                  <div className="px-3 py-2.5 border-b border-white/5">
                    <p className="text-sm font-medium text-white">{displayName}</p>
                    <p className="text-xs text-ink-400">{user?.email}</p>
                  </div>
                  <button onClick={() => { onNavigate('profile'); setProfileOpen(false); }} className="nav-item w-full mt-1">
                    <User size={16} /> {t('nav.profile')}
                  </button>
                  <button onClick={() => { onNavigate('settings'); setProfileOpen(false); }} className="nav-item w-full">
                    <Settings size={16} /> {t('nav.settings')}
                  </button>
                  <button onClick={handleSignOut} className="nav-item w-full text-red-400 hover:text-red-300">
                    <LogOut size={16} /> {t('auth.logout')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto pb-24 lg:pb-8">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-strong border-t border-white/10 px-2 py-2 flex items-center justify-around">
        {MOBILE_NAV.map((id) => {
          const item = NAV.find((n) => n.id === id)!;
          const Icon = item.icon;
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all ${active ? 'text-aqua-400' : 'text-ink-400'}`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{t(item.key).split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
