import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RELEVANT_COURSEWORK } from '../data/portfolioData';

const CourseBullet: React.FC<{ course: string }> = ({ course }) => (
  <div className="group/bullet flex flex-shrink-0 items-center select-none cursor-default">
    {/* Propellant tracer tail behind the bullet */}
    <span className="h-[1.5px] w-5 bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-[#38bdf8]/80 transition-all duration-300 group-hover/bullet:w-7 group-hover/bullet:to-[#38bdf8]" />
    {/* Streamlined projectile capsule */}
    <span className="relative flex items-center gap-2 rounded-l-md rounded-r-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-1.5 font-mono text-xs text-[var(--color-text-secondary)] transition-all duration-200 group-hover/bullet:border-[#38bdf8] group-hover/bullet:text-[#38bdf8] group-hover/bullet:bg-[#38bdf8]/10 group-hover/bullet:shadow-[0_0_12px_rgba(56,189,248,0.2)]">
      <span>{course}</span>
      {/* Pointed nose cone tip */}
      <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#38bdf8]/60 transition-colors group-hover/bullet:bg-[#38bdf8]" />
    </span>
  </div>
);

export const AboutSection: React.FC = () => {
  const [burstCount, setBurstCount] = useState(0);
  const [isRecoiling, setIsRecoiling] = useState(false);

  const lane1 = RELEVANT_COURSEWORK.filter((_, idx) => idx % 2 === 0);
  const lane2 = RELEVANT_COURSEWORK.filter((_, idx) => idx % 2 === 1);

  const handleRocketFire = () => {
    setIsRecoiling(true);
    setBurstCount((c) => c + 1);
    window.setTimeout(() => setIsRecoiling(false), 380);
  };

  return (
    <section id="about" className="relative py-20 px-4 md:px-8 lg:px-12 border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-sans text-sm font-medium tracking-normal text-[#38bdf8]">
            01 <span className="mx-1 text-[#38bdf8]/60">/</span> About Me
          </span>
          <span className="h-px flex-1 bg-[var(--color-border)]" />
        </div>

        {/* Editorial Statement */}
        <div className="mb-14">
          <h2 className="font-clash text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-snug tracking-tight text-[var(--color-text-primary)] max-w-5xl">
            I <span className="font-semibold text-[#38bdf8]">design</span>,{' '}
            <span className="font-semibold text-[#38bdf8]">build</span>, and{' '}
            <span className="font-semibold text-[#38bdf8]">deploy</span> intelligent systems that bridge low-level embedded hardware and high-level autonomous intelligence.{' '}
            From <span className="text-[var(--color-text-primary)] font-medium">embedded development and sensor integration</span> to{' '}
            <span className="text-[var(--color-text-primary)] font-medium">autonomous platforms, computer vision, and wireless communication</span> — I focus on developing practical engineering solutions that bring hardware and software together.
          </h2>
        </div>

        {/* Relevant Coursework — Rocket Payload Launcher */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[var(--color-border)]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8]">
                Curriculum & Foundation
              </span>
              <h3 className="font-clash text-lg font-semibold text-[var(--color-text-primary)] mt-1">
                Relevant Engineering Coursework
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)] hidden sm:inline">
                Hover lane to pause • Click rocket to pulse
              </span>
              <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
                CUSAT &amp; IIT Madras
              </span>
            </div>
          </div>

          {/* Rocket Launcher + 2 Ballistic Curriculum Lanes */}
          <div className="relative flex items-center">
            {/* Left Anchored Rocket Launcher */}
            <div className="relative z-20 flex flex-shrink-0 items-center pr-4 sm:pr-6 py-2 bg-[var(--color-bg-elevated)]">
              {/* Soft fade gradient so bullets visually emerge right out of the launcher tip */}
              <div className="pointer-events-none absolute top-0 bottom-0 -right-10 w-10 bg-gradient-to-r from-[var(--color-bg-elevated)] to-transparent" />

              <button
                type="button"
                onClick={handleRocketFire}
                title="Fire telemetry pulse"
                aria-label="Fire rocket curriculum pulse"
                className="group/rocket relative flex items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-2.5 sm:p-3.5 transition-colors hover:border-[#38bdf8]/60 focus:outline-none"
              >
                {/* Muzzle shockwave pulse on click */}
                <AnimatePresence>
                  {burstCount > 0 && (
                    <motion.span
                      key={burstCount}
                      initial={{ scale: 0.4, opacity: 0.9 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="pointer-events-none absolute right-0 h-8 w-8 rounded-full border border-[#38bdf8]"
                    />
                  )}
                </AnimatePresence>

                <motion.div
                  animate={{
                    x: isRecoiling ? -6 : [0, 2, 0],
                  }}
                  transition={
                    isRecoiling
                      ? { duration: 0.18, ease: 'easeOut' }
                      : { repeat: Infinity, duration: 1.8, ease: 'easeInOut' }
                  }
                >
                  {/* Custom Horizontal Aerospace Rocket SVG pointing right */}
                  <svg
                    className="h-11 w-16 sm:h-12 sm:w-20 overflow-visible"
                    viewBox="0 0 84 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="thrusterFlame" x1="22" y1="24" x2="2" y2="24" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
                        <stop offset="60%" stopColor="#7dd3fc" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Animated Ion Thruster Plume */}
                    <motion.path
                      d="M22 19 L4 24 L22 29 Z"
                      fill="url(#thrusterFlame)"
                      animate={{
                        scaleX: isRecoiling ? [1, 1.5, 1] : [0.85, 1.18, 0.85],
                        opacity: isRecoiling ? 1 : [0.7, 1, 0.7],
                      }}
                      transition={{ repeat: Infinity, duration: 0.32, ease: 'easeInOut' }}
                      style={{ transformOrigin: '22px 24px' }}
                    />

                    {/* Top & Bottom Stabilizer Fins */}
                    <path d="M25 16 L18 7 L33 15 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
                    <path d="M25 32 L18 41 L33 33 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />

                    {/* Rocket Fuselage Body */}
                    <path
                      d="M24 16 H52 C62 16 70 20 75 24 C70 28 62 32 52 32 H24 Z"
                      fill="var(--color-bg-elevated)"
                      stroke="#38bdf8"
                      strokeWidth="1.6"
                    />

                    {/* Rear Nozzle Bell */}
                    <rect x="20" y="18.5" width="4.5" height="11" rx="1" fill="#1c2128" stroke="#38bdf8" strokeWidth="1.2" />

                    {/* Avionics Viewport */}
                    <circle cx="46" cy="24" r="4" fill="#0d1117" stroke="#38bdf8" strokeWidth="1.4" />
                    <circle cx="46" cy="24" r="1.6" fill="#38bdf8" className="animate-pulse" />

                    {/* Nose Firing Tip Beacon */}
                    <circle cx="76" cy="24" r="2.2" fill="#38bdf8" />
                  </svg>
                </motion.div>
              </button>
            </div>

            {/* Right Ballistic Lanes (bullets shoot rightward from rocket) */}
            <div
              className="flex-1 overflow-hidden space-y-3 py-1"
              style={{
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 92%, transparent 100%)',
                maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 92%, transparent 100%)',
              }}
            >
              {/* Lane 1 */}
              <div className="overflow-hidden w-full">
                <div
                  className="flex gap-3 w-max"
                  style={{
                    animation: 'marquee 26s linear infinite reverse',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = 'paused')}
                  onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = 'running')}
                >
                  {[0, 1, 2].map((copy) => (
                    <div key={copy} className="flex gap-3 flex-shrink-0" aria-hidden={copy > 0 || undefined}>
                      {lane1.map((course, idx) => (
                        <CourseBullet key={`l1-${copy}-${idx}`} course={course} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Lane 2 */}
              <div className="overflow-hidden w-full">
                <div
                  className="flex gap-3 w-max"
                  style={{
                    animation: 'marquee 32s linear infinite reverse',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = 'paused')}
                  onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = 'running')}
                >
                  {[0, 1, 2].map((copy) => (
                    <div key={copy} className="flex gap-3 flex-shrink-0" aria-hidden={copy > 0 || undefined}>
                      {lane2.map((course, idx) => (
                        <CourseBullet key={`l2-${copy}-${idx}`} course={course} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
