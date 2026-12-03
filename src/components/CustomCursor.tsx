import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

interface ClickPing {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [clickPings, setClickPings] = useState<ClickPing[]>([]);

  const isVisibleRef = useRef(false);
  const lastXRef = useRef(0);
  const pingIdRef = useRef(0);

  // Instant coordinates for pinpoint click accuracy
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring follow for the UAV drone airframe
  const droneX = useSpring(cursorX, { damping: 28, stiffness: 380, mass: 0.35 });
  const droneY = useSpring(cursorY, { damping: 28, stiffness: 380, mass: 0.35 });
  const rawTilt = useMotionValue(0);
  const droneTilt = useSpring(rawTilt, { damping: 20, stiffness: 260, mass: 0.4 });

  useEffect(() => {
    // Skip pure touch-only devices (phones/tablets without a fine pointer)
    const isCoarseOnly =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(any-pointer: fine)').matches;
    if (isCoarseOnly) return;

    document.body.classList.add('custom-cursor-active');

    let tiltResetTimer: number | undefined;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (isVisibleRef.current) {
          isVisibleRef.current = false;
          setIsVisible(false);
        }
        return;
      }

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }

      // Subtle aerodynamic bank angle based on horizontal velocity
      const dx = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      const clampedTilt = Math.max(-18, Math.min(18, dx * 0.9));
      rawTilt.set(clampedTilt);

      window.clearTimeout(tiltResetTimer);
      tiltResetTimer = window.setTimeout(() => {
        rawTilt.set(0);
      }, 90);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target &&
          (target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.closest('button') ||
            target.closest('a') ||
            target.getAttribute('role') === 'button' ||
            target.classList.contains('interactive-hover') ||
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA')
      );
      setIsHovered(interactive);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setIsPressed(true);
      const id = ++pingIdRef.current;
      setClickPings((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setClickPings((prev) => prev.filter((p) => p.id !== id));
      }, 550);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.clearTimeout(tiltResetTimer);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, rawTilt]);

  if (!isVisible) return null;

  const rotorDuration = isHovered ? '0.24s' : '0.48s';

  return (
    <>
      {/* Click LiDAR / Telemetry Ping Ripples */}
      <AnimatePresence>
        {clickPings.map((ping) => (
          <motion.div
            key={ping.id}
            initial={{ scale: 0.3, opacity: 0.85 }}
            animate={{ scale: 1.9, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="pointer-events-none fixed top-0 left-0 z-[9999] h-10 w-10 rounded-full border border-[var(--color-electric)]"
            style={{
              left: ping.x - 20,
              top: ping.y - 20,
              boxShadow: '0 0 12px var(--color-electric-glow)',
            }}
          />
        ))}
      </AnimatePresence>

      {/* Autonomous Quadcopter Drone Frame (smooth follow + bank tilt) */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] h-9 w-9"
        style={{
          x: droneX,
          y: droneY,
          rotate: droneTilt,
          marginLeft: -18,
          marginTop: -18,
        }}
        animate={{
          scale: isPressed ? 0.86 : isHovered ? 1.2 : 1,
        }}
        transition={{
          scale: { type: 'spring', damping: 24, stiffness: 360 },
        }}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible drop-shadow-[0_0_8px_rgba(56,189,248,0.35)]"
        >
          {/* Target-Lock HUD Brackets (tighten & brighten on hover) */}
          <g
            stroke="var(--color-electric)"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity={isHovered ? 0.95 : 0.25}
          >
            <path d="M5 10V5H10" />
            <path d="M35 10V5H30" />
            <path d="M5 30V35H10" />
            <path d="M35 30V35H30" />
          </g>

          {/* X-Configuration Carbon Arms */}
          <g stroke="var(--color-bg)" strokeWidth="3.2" strokeLinecap="round">
            <line x1="20" y1="20" x2="9" y2="9" />
            <line x1="20" y1="20" x2="31" y2="9" />
            <line x1="20" y1="20" x2="9" y2="31" />
            <line x1="20" y1="20" x2="31" y2="31" />
          </g>
          <g stroke="var(--color-electric)" strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
            <line x1="20" y1="20" x2="9" y2="9" />
            <line x1="20" y1="20" x2="31" y2="9" />
            <line x1="20" y1="20" x2="9" y2="31" />
            <line x1="20" y1="20" x2="31" y2="31" />
          </g>

          {/* 4 Spinning Propellers & Motor Hubs */}
          {[
            { cx: 9, cy: 9, led: '#10b981' },
            { cx: 31, cy: 9, led: '#10b981' },
            { cx: 9, cy: 31, led: 'var(--color-electric)' },
            { cx: 31, cy: 31, led: 'var(--color-electric)' },
          ].map((motor, idx) => (
            <g key={idx} transform={`translate(${motor.cx}, ${motor.cy})`}>
              {/* Rotor guard / blur ring */}
              <circle
                cx="0"
                cy="0"
                r="5.5"
                stroke="var(--color-electric)"
                strokeWidth="0.75"
                strokeDasharray="2 2"
                opacity={isHovered ? 0.85 : 0.45}
              />
              {/* Spinning blades around local (0,0) */}
              <g
                className="animate-spin"
                style={{ animationDuration: rotorDuration }}
              >
                <line
                  x1="-5.2"
                  y1="0"
                  x2="5.2"
                  y2="0"
                  stroke="var(--color-text-primary)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <line
                  x1="0"
                  y1="-5.2"
                  x2="0"
                  y2="5.2"
                  stroke="var(--color-electric-light)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
              {/* Motor hub + nav LED */}
              <circle cx="0" cy="0" r="1.9" fill="var(--color-bg)" stroke="var(--color-electric)" strokeWidth="0.8" />
              <circle cx="0" cy="0" r="0.9" fill={motor.led} />
            </g>
          ))}

          {/* Central Fuselage / Avionics Core */}
          <polygon
            points="20,14 25,18 25,22 20,26 15,22 15,18"
            fill="var(--color-bg-elevated)"
            stroke="var(--color-electric)"
            strokeWidth="1.25"
          />
          {/* Nose Heading Chevron */}
          <polygon points="20,12.5 21.8,15.5 18.2,15.5" fill="var(--color-electric)" />
        </svg>
      </motion.div>

      {/* Instant Center Precision Targeting Crosshair (exact click hotspot) */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10001] h-1.5 w-1.5"
        style={{
          x: cursorX,
          y: cursorY,
          marginLeft: -3,
          marginTop: -3,
        }}
      >
        <div
          className="h-full w-full rounded-full bg-[var(--color-electric)] transition-transform duration-150"
          style={{
            transform: isHovered ? 'scale(1.35)' : 'scale(1)',
            boxShadow: '0 0 6px var(--color-electric)',
          }}
        />
      </motion.div>
    </>
  );
};
