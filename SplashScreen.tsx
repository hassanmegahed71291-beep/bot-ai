import { useState, useEffect, useMemo } from 'react';
import { Rocket } from 'lucide-react';
import Logo from './Logo';

export default function SplashScreen({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<'logo' | 'tagline' | 'enter'>('logo');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('tagline'), 1400);
    const t2 = setTimeout(() => setPhase('enter'), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 2,
        duration: Math.random() * 3 + 2,
      })),
    [],
  );

  const handleEnter = () => {
    setExiting(true);
    setTimeout(onEnter, 600);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space-radial overflow-hidden transition-opacity duration-600 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Particle field */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: i % 3 === 0 ? '#2563eb' : i % 3 === 1 ? '#10b981' : '#0ea5e9',
              opacity: 0,
              animation: `splashParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Aurora glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      {/* Logo with glow */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          className="relative transition-all duration-700"
          style={{
            transform: phase === 'logo' ? 'scale(0.8)' : 'scale(1)',
            opacity: 1,
          }}
        >
          {/* Glow ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500/30 to-emerald-500/30 blur-2xl animate-pulse-slow" />
          </div>

          {/* Orbiting ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-36 h-36 rounded-full border border-blue-400/20 animate-[orbit_8s_linear_infinite]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 shadow-glow-aqua" />
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-44 h-44 rounded-full border border-emerald-400/10 animate-[orbit_12s_linear_infinite_reverse]" style={{ animationDelay: '1s' }}>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-400" />
            </div>
          </div>

          <div className="relative p-4">
            <Logo size={80} variant="icon" showText={false} />
          </div>
        </div>

        {/* QUALIO text */}
        <h1
          className="font-display font-bold text-5xl md:text-6xl tracking-tight mt-8 transition-all duration-700"
          style={{
            opacity: phase === 'logo' ? 0 : 1,
            transform: phase === 'logo' ? 'translateY(10px)' : 'translateY(0)',
          }}
        >
          <span className="text-white">QUAL</span>
          <span className="gradient-text glow-text">IO</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-lg md:text-xl text-ink-200 mt-4 transition-all duration-700"
          style={{
            opacity: phase === 'enter' ? 1 : 0,
            transform: phase === 'enter' ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          Where Quality Meets Intelligence
        </p>

        {/* Enter button */}
        <button
          onClick={handleEnter}
          className={`group btn-primary text-lg px-10 py-4 mt-10 transition-all duration-700 ${
            phase === 'enter' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5 pointer-events-none'
          }`}
        >
          <Rocket size={20} className="group-hover:translate-x-1 transition-transform" />
          Enter Platform
        </button>
      </div>

      {/* Founder credit */}
      <div className="absolute bottom-8 text-center text-sm text-ink-400 transition-opacity duration-700" style={{ opacity: phase === 'enter' ? 1 : 0 }}>
        Founded by Hassan Megahed · © 2026 QUALIO
      </div>

      <style>{`
        @keyframes splashParticle {
          0%, 100% { opacity: 0; transform: translateY(0) scale(0.5); }
          50% { opacity: 0.8; transform: translateY(-20px) scale(1); }
        }
      `}</style>
    </div>
  );
}
