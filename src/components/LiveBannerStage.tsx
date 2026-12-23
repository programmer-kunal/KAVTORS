import React, { useEffect, useRef } from 'react';

const REST_ROTATE_Y = -5;
const REST_ROTATE_X = 1.5;

export const LiveBannerStage: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const currentTilt = useRef({ x: REST_ROTATE_X, y: REST_ROTATE_Y });
  const targetTilt = useRef({ x: REST_ROTATE_X, y: REST_ROTATE_Y });
  const rafId = useRef<number | null>(null);
  const interactiveEnabled = useRef(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');

    const syncMode = () => {
      interactiveEnabled.current = mq.matches;
      if (!mq.matches) {
        if (rafId.current !== null) {
          cancelAnimationFrame(rafId.current);
          rafId.current = null;
        }
        el.style.transform = 'none';
      } else {
        currentTilt.current = { x: REST_ROTATE_X, y: REST_ROTATE_Y };
        targetTilt.current = { x: REST_ROTATE_X, y: REST_ROTATE_Y };
        el.style.transform = `perspective(1400px) rotateY(${REST_ROTATE_Y}deg) rotateX(${REST_ROTATE_X}deg)`;
      }
    };

    syncMode();
    mq.addEventListener('change', syncMode);

    return () => {
      mq.removeEventListener('change', syncMode);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  const stepTilt = () => {
    const el = frameRef.current;
    if (!el || !interactiveEnabled.current) {
      rafId.current = null;
      return;
    }

    const dx = targetTilt.current.x - currentTilt.current.x;
    const dy = targetTilt.current.y - currentTilt.current.y;

    currentTilt.current.x += dx * 0.14;
    currentTilt.current.y += dy * 0.14;

    el.style.transform = `perspective(1400px) rotateY(${currentTilt.current.y.toFixed(3)}deg) rotateX(${currentTilt.current.x.toFixed(3)}deg)`;

    if (Math.abs(dx) > 0.015 || Math.abs(dy) > 0.015) {
      rafId.current = requestAnimationFrame(stepTilt);
    } else {
      currentTilt.current.x = targetTilt.current.x;
      currentTilt.current.y = targetTilt.current.y;
      el.style.transform = `perspective(1400px) rotateY(${targetTilt.current.y}deg) rotateX(${targetTilt.current.x}deg)`;
      rafId.current = null;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);

    if (!interactiveEnabled.current) return;

    // Smoothly interpolate +/- 4.5 deg around resting angle
    targetTilt.current = {
      x: REST_ROTATE_X + (0.5 - ny) * 4.5,
      y: REST_ROTATE_Y + (nx - 0.5) * 5.0,
    };

    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(stepTilt);
    }
  };

  const handleMouseLeave = () => {
    if (!interactiveEnabled.current) return;
    targetTilt.current = { x: REST_ROTATE_X, y: REST_ROTATE_Y };
    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(stepTilt);
    }
  };

  return (
    <div className="w-full max-w-[680px] lg:ml-auto">
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative p-1.5 sm:p-2 rounded-[20px] bg-[#0B1C38]/85 border border-white/15 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.68)] select-none will-change-transform"
      >
        {/* Inner artwork frame — full brightness, zero text/tint overlay */}
        <div className="relative w-full aspect-[16/9] rounded-[14px] overflow-hidden bg-white">
          <img
            src="/assets/brand/KAVTORS_Banner.png"
            alt="KAVTORS — Building Modern Digital Products"
            className="w-full h-full object-cover object-center opacity-100 block"
          />

          {/* 1. Warm Sunrise Horizon Glow (top-left bright sky area, gentle breath) */}
          <div
            aria-hidden="true"
            className="banner-sunrise-glow pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{
              background:
                'radial-gradient(ellipse 42% 46% at 6% 12%, rgba(255, 248, 230, 0.62) 0%, rgba(186, 230, 253, 0.22) 45%, transparent 75%)',
            }}
          />

          {/* 2. Orbital Arc Glint (masked to right sphere & horizon, leaves wordmark crisp) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              maskImage:
                'radial-gradient(ellipse 52% 72% at 84% 48%, black 0%, rgba(0,0,0,0.45) 48%, transparent 78%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 52% 72% at 84% 48%, black 0%, rgba(0,0,0,0.45) 48%, transparent 78%)',
            }}
          >
            <div
              className="banner-horizon-sweep absolute inset-y-0 w-1/3"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(224, 242, 254, 0.5) 50%, transparent 100%)',
              }}
            />
          </div>

          {/* 3. Lake Water Shimmer (strictly masked to bottom ~15% lake reflection band) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 35%, black 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 35%, black 100%)',
            }}
          >
            <div
              className="banner-water-shimmer absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 5%, rgba(255, 255, 255, 0.36) 28%, rgba(124, 196, 250, 0.28) 52%, rgba(255, 255, 255, 0.32) 76%, transparent 95%)',
              }}
            />
          </div>

          {/* 4. Pointer-Reactive Glass Specular Sheen (desktop hover, max ~10% opacity) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 motion-reduce:hidden"
            style={{
              background:
                'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.10), rgba(124, 196, 250, 0.04) 45%, transparent 72%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
