interface SteamOverlayProps {
  intensity?: 'subtle' | 'rich';
  className?: string;
}

export function SteamOverlay({ intensity = 'subtle', className = '' }: SteamOverlayProps) {
  const baseOpacity = intensity === 'rich' ? 'opacity-85' : 'opacity-55';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-4/5 overflow-hidden ${baseOpacity} ${className}`}
    >
      <div
        className="steam-wisp absolute left-[18%] bottom-[12%] h-44 w-28 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246,240,229,0.24) 0%, rgba(246,240,229,0.06) 55%, transparent 78%)',
          animationDelay: '0s',
        }}
      />
      <div
        className="steam-wisp-alt absolute left-[42%] bottom-[16%] h-56 w-32 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246,240,229,0.28) 0%, rgba(246,240,229,0.08) 55%, transparent 80%)',
          animationDelay: '1.8s',
        }}
      />
      <div
        className="steam-wisp absolute left-[62%] bottom-[10%] h-48 w-28 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246,240,229,0.2) 0%, rgba(246,240,229,0.05) 55%, transparent 78%)',
          animationDelay: '3.9s',
        }}
      />
      <div
        className="steam-wisp-alt absolute left-[30%] bottom-[14%] h-40 w-24 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246,240,229,0.18) 0%, rgba(246,240,229,0.04) 55%, transparent 78%)',
          animationDelay: '5.5s',
        }}
      />
    </div>
  );
}

const MOTES = [
  { left: '8%', bottom: '12%', size: 4, delay: '0s', duration: '10s' },
  { left: '19%', bottom: '28%', size: 3, delay: '2.1s', duration: '12.5s' },
  { left: '33%', bottom: '16%', size: 5, delay: '4.2s', duration: '11.5s' },
  { left: '48%', bottom: '24%', size: 3, delay: '1.1s', duration: '13.5s' },
  { left: '61%', bottom: '14%', size: 4, delay: '3.4s', duration: '10.8s' },
  { left: '74%', bottom: '29%', size: 5, delay: '5.2s', duration: '12.8s' },
  { left: '86%', bottom: '18%', size: 3, delay: '2.8s', duration: '11.2s' },
  { left: '93%', bottom: '32%', size: 4, delay: '6.3s', duration: '13.2s' },
];

export function FloatingSpices({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {MOTES.map((mote, index) => (
        <span
          key={index}
          className="spice-mote absolute rounded-full blur-[0.5px]"
          style={{
            left: mote.left,
            bottom: mote.bottom,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            background:
              index % 2 === 0
                ? 'radial-gradient(circle, rgba(232,202,104,0.92) 0%, rgba(212,175,55,0.2) 75%, transparent 100%)'
                : 'radial-gradient(circle, rgba(214,132,52,0.8) 0%, rgba(166,100,25,0.14) 75%, transparent 100%)',
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}

interface AmbientGlowProps {
  className?: string;
}

export function AmbientGlow({ className = '' }: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={`float-orbit pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={{
        background:
          'radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(166,132,33,0.05) 55%, transparent 75%)',
      }}
    />
  );
}
