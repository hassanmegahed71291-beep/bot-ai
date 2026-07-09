import { useMemo } from 'react';

export default function Starfield({ count = 120 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2,
      })),
    [count],
  );

  return (
    <div className="starfield">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
      {/* Aurora blobs */}
      <div className="aurora-blob w-[500px] h-[500px] bg-space-500 -top-40 -left-40 animate-pulse-slow" />
      <div className="aurora-blob w-[400px] h-[400px] bg-aqua-500 top-1/2 -right-32 animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="aurora-blob w-[350px] h-[350px] bg-space-400 bottom-0 left-1/3 animate-pulse-slow" style={{ animationDelay: '4s' }} />
    </div>
  );
}
