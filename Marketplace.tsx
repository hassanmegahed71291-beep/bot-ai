import { useState } from 'react';
import { ShoppingBag, BookOpen, FileText, Book, Bot, Star, ShoppingCart, Search } from 'lucide-react';
import { Card, PageHeader, Badge } from '../components/ui';
import { useI18n } from '../i18n';

const products = [
  { title: 'ISO 9001 Complete Course Bundle', type: 'Course', price: 199, rating: 4.9, sales: 1240, icon: BookOpen, color: 'from-space-500 to-space-700' },
  { title: 'Quality Audit Checklist Templates (50+)', type: 'Template', price: 49, rating: 4.8, sales: 890, icon: FileText, color: 'from-aqua-500 to-aqua-700' },
  { title: 'Six Sigma: The Complete Guide', type: 'Book', price: 29, rating: 4.7, sales: 2100, icon: Book, color: 'from-amber-500 to-orange-600' },
  { title: 'AI Defect Analyzer Pro', type: 'AI Tool', price: 99, rating: 4.9, sales: 560, icon: Bot, color: 'from-purple-500 to-space-700' },
  { title: 'FMEA Template Suite', type: 'Template', price: 39, rating: 4.6, sales: 720, icon: FileText, color: 'from-red-500 to-rose-700' },
  { title: 'SPC Control Chart Generator', type: 'AI Tool', price: 79, rating: 4.8, sales: 430, icon: Bot, color: 'from-space-400 to-aqua-500' },
  { title: 'Lean Manufacturing Handbook', type: 'Book', price: 35, rating: 4.7, sales: 1850, icon: Book, color: 'from-aqua-600 to-space-700' },
  { title: 'CAPA Management System Template', type: 'Template', price: 59, rating: 4.9, sales: 670, icon: FileText, color: 'from-space-600 to-purple-700' },
];

const typeColor = { Course: 'space', Template: 'aqua', Book: 'amber', 'AI Tool': 'space' } as const;

export default function Marketplace() {
  const { t } = useI18n();
  const [cart, setCart] = useState<number[]>([]);
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? products : products.filter((p) => p.type === filter);
  const types = ['all', 'Course', 'Template', 'Book', 'AI Tool'];

  const toggleCart = (i: number) => setCart((c) => c.includes(i) ? c.filter((x) => x !== i) : [...c, i]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('marketplace.title')}
        subtitle={t('marketplace.subtitle')}
        action={
          <button className="btn-primary relative">
            <ShoppingCart size={18} /> {t('common.cart')}
            {cart.length > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-aqua-400 text-ink-950 text-xs font-bold flex items-center justify-center">{cart.length}</span>}
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input placeholder={t('marketplace.searchPlaceholder')} className="input-field pl-9" />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {types.map((ty) => (
            <button key={ty} onClick={() => setFilter(ty)} className={`px-3.5 py-2 rounded-xl text-sm font-medium capitalize whitespace-nowrap transition-all ${filter === ty ? 'glass-strong text-white' : 'glass text-ink-300'}`}>
              {ty === 'all' ? t('common.all') : ty}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((p, i) => {
          const Icon = p.icon;
          const inCart = cart.includes(i);
          return (
            <Card key={i} className="group hover:border-space-400/40 transition-all">
              <div className={`h-32 rounded-xl bg-gradient-to-br ${p.color} relative overflow-hidden mb-4 flex items-center justify-center`}>
                <Icon size={40} className="text-white/70" />
                <div className="absolute top-3 left-3">
                  <Badge color={typeColor[p.type as keyof typeof typeColor]}>{p.type}</Badge>
                </div>
              </div>
              <h3 className="font-medium text-white text-sm mb-1 line-clamp-2 min-h-[2.5rem]">{p.title}</h3>
              <div className="flex items-center gap-2 text-xs text-ink-400 mb-3">
                <span className="flex items-center gap-0.5"><Star size={12} className="text-amber-400" fill="currentColor" /> {p.rating}</span>
                <span>·</span>
                <span>{p.sales} {t('marketplace.sales')}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-white">${p.price}</span>
                <button onClick={() => toggleCart(i)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${inCart ? 'bg-aqua-500/20 text-aqua-300 border border-aqua-500/30' : 'glass text-ink-200 hover:text-white'}`}>
                  {inCart ? `✓ ${t('common.added')}` : <span className="flex items-center gap-1"><ShoppingBag size={14} /> {t('common.add')}</span>}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
