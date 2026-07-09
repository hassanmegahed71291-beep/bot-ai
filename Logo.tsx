import { useId } from 'react';

type LogoVariant = 'full' | 'icon' | 'mono-light' | 'mono-dark';

export default function Logo({
  size = 40,
  className = '',
  variant = 'full',
  showText = true,
}: {
  size?: number;
  className?: string;
  variant?: LogoVariant;
  showText?: boolean;
}) {
  const gid = useId();
  const isMono = variant === 'mono-light' || variant === 'mono-dark';
  const monoColor = variant === 'mono-light' ? '#ffffff' : '#0c0e1a';

  const gradStart = isMono ? monoColor : '#2563eb';
  const gradMid = isMono ? monoColor : '#0ea5e9';
  const gradEnd = isMono ? monoColor : '#10b981';
  const strokeColor = isMono ? monoColor : 'url(#' + gid + '-grad)';
  const accentColor = isMono ? monoColor : '#10b981';

  const icon = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gid + '-grad'} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gradStart} />
          <stop offset="50%" stopColor={gradMid} />
          <stop offset="100%" stopColor={gradEnd} />
        </linearGradient>
        <linearGradient id={gid + '-shield'} x1="24" y1="3" x2="24" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isMono ? monoColor : '#2563eb'} stopOpacity={isMono ? 0.12 : 0.18} />
          <stop offset="100%" stopColor={isMono ? monoColor : '#10b981'} stopOpacity={isMono ? 0.06 : 0.08} />
        </linearGradient>
        <filter id={gid + '-glow'} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Shield outline - represents trust & quality */}
      <path
        d="M24 3 L42 10 L42 24 C42 34 34 42 24 45 C14 42 6 34 6 24 L6 10 Z"
        fill={'url(#' + gid + '-shield)'}
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Hexagon core - represents digital precision */}
      <path
        d="M24 12 L33 17 L33 27 L24 32 L15 27 L15 17 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
        opacity="0.7"
      />

      {/* Neural network nodes - represents AI */}
      <circle cx="24" cy="17" r="1.8" fill={accentColor} />
      <circle cx="15" cy="27" r="1.8" fill={accentColor} />
      <circle cx="33" cy="27" r="1.8" fill={accentColor} />
      <circle cx="24" cy="32" r="1.8" fill={accentColor} />

      {/* Neural connections */}
      <line x1="24" y1="17" x2="15" y2="27" stroke={strokeColor} strokeWidth="0.8" opacity="0.5" />
      <line x1="24" y1="17" x2="33" y2="27" stroke={strokeColor} strokeWidth="0.8" opacity="0.5" />
      <line x1="15" y1="27" x2="24" y2="32" stroke={strokeColor} strokeWidth="0.8" opacity="0.5" />
      <line x1="33" y1="27" x2="24" y2="32" stroke={strokeColor} strokeWidth="0.8" opacity="0.5" />
      <line x1="15" y1="27" x2="33" y2="27" stroke={strokeColor} strokeWidth="0.8" opacity="0.3" />

      {/* Central check mark - represents quality verification */}
      <path
        d="M20 22.5 L23 25.5 L28.5 19.5"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={'url(#' + gid + '-glow)'}
      />
    </svg>
  );

  if (variant === 'icon' || !showText) {
    return <div className={className}>{icon}</div>;
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {icon}
      <span className="font-display font-bold text-xl tracking-tight leading-none">
        <span className="text-white">QUAL</span>
        <span className="gradient-text">IO</span>
      </span>
    </div>
  );
}
