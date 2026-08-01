import type { CSSProperties } from "react";

const particles = Array.from({ length: 72 }, (_, index) => ({
  id: index,
  x: (index * 37 + 11 + Math.floor(index / 6) * 13) % 100,
  y: (index * 53 + 17 + Math.floor(index / 8) * 19) % 100,
  size: .7 + (index % 7) * .28,
  duration: 7 + (index % 9) * .8,
  delay: -((index * .41) % 8),
  alpha: .14 + (index % 5) * .06,
}));

export function SilverAtmosphere() {
  return (
    <>
      <svg className="silver-filter" aria-hidden="true">
        <defs>
          <filter id="silver-turbulence" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency=".018" numOctaves="5" result="noise" seed="4">
              <animate attributeName="baseFrequency" values=".014;.022;.014" dur="9s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>
      <div className="silver-atmosphere" aria-hidden="true">
        <div className="silver-grid" />
        <div className="silver-orbit silver-orbit-one" />
        <div className="silver-orbit silver-orbit-two" />
        <div className="silver-particles">
          {particles.map((particle) => (
            <i
              key={particle.id}
              style={{
                "--silver-x": `${particle.x}%`,
                "--silver-y": `${particle.y}%`,
                "--silver-size": `${particle.size}px`,
                "--silver-duration": `${particle.duration}s`,
                "--silver-delay": `${particle.delay}s`,
                "--silver-alpha": particle.alpha,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="silver-sheen" />
      </div>
    </>
  );
}
