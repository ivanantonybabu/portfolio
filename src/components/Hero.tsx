import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowDown, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC<{ onOpenCommandPalette: () => void }> = ({ onOpenCommandPalette }) => {
  const [istTime, setIstTime] = useState('');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Real-time IST clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setIstTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // 3D Portrait tilt on mouse move
  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 18, y: -y * 18 });
  };

  const handlePortraitMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-visible flex flex-col justify-between pt-24 pb-8 px-4 md:px-8 lg:px-12">
      {/* Background Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 70% 40%, rgba(56, 189, 248, 0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col justify-center my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-center gap-12 lg:gap-8">
          {/* Left Column: Monumental Kinetic Typography */}
          <div className="flex flex-col">
            {/* Top Sub-tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#38bdf8]">
                Portfolio 
              </span>
             
            </motion.div>

            
       

{/* Giant Name Typography */}
<div className="flex flex-col select-none py-1 gap-1 sm:gap-2">

  {/* Line 1: IVAN */}
  <div className="overflow-hidden py-1">
    <motion.h1
      initial={{ y: '100%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="font-clash text-[clamp(3rem,11.5vw,7.2rem)] font-bold tracking-[-0.045em] text-[var(--color-text-primary)] leading-[1]"
    >
      I VA N
    </motion.h1>
  </div>

  {/* Line 2: ANTONY */}
  <div className="overflow-hidden py-1">
    <motion.h1
      initial={{ y: '100%' }}
      animate={{ y: '0%' }}
      transition={{
        duration: 0.7,
        delay: 0.08,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="font-clash text-[clamp(3rem,11.5vw,7.2rem)] font-bold tracking-[-0.045em] text-[var(--color-text-primary)] leading-[1]"
    >
      A N T O N Y
    </motion.h1>
  </div>

  {/* Line 3: BABU */}
  <div className="overflow-hidden py-1">
    <motion.h1
      initial={{ y: '100%' }}
      animate={{ y: '0%' }}
      transition={{
        duration: 0.7,
        delay: 0.16,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="font-clash text-[clamp(3rem,11.5vw,7.2rem)] font-light tracking-[-0.045em] text-[#38bdf8] leading-[1] drop-shadow-[0_0_35px_rgba(0,102,255,0.25)]"
    >
      B A B U
    </motion.h1>
  </div>

  {/* Professional Subtitle */}
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.35 }}
    className="flex items-center gap-3 mt-3 sm:mt-4"
  >
    <span className="h-[1px] w-8 sm:w-10 bg-[#38bdf8]" />

    <span className="font-sans text-sm sm:text-base font-medium tracking-normal text-[var(--color-text-secondary)]">
      Robotics & Embedded Engineer
    </span>
  </motion.div>

</div>



            
{/* Word Stagger Description */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.35 }}
  className="mt-6 md:mt-8 max-w-2xl font-sans text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed"
>
  Designing and developing hardware-software systems across{' '}
  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[#38bdf8]/40 underline-offset-4">
    Robotics
  </span>
  ,{' '}
  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[#38bdf8]/40 underline-offset-4">
    Autonomous UAVs
  </span>
  ,{' '}
  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[#38bdf8]/40 underline-offset-4">
    Software-Defined Radio (SDR)
  </span>
  , and{' '}
  <span className="text-[var(--color-text-primary)] font-medium underline decoration-[#38bdf8]/40 underline-offset-4">
    Computer Vision
  </span>
  .
</motion.div>


            
{/* Meta Information Row */}
<motion.div
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.45 }}
  className="mt-8 flex flex-wrap items-center gap-5 md:gap-8"
>
  {/* Location */}
  <div className="flex items-center gap-2 font-sans text-sm font-medium text-[var(--color-text-secondary)]">
    <MapPin className="h-4 w-4 text-[#38bdf8]" />
    <span>Kochi, Kerala, India</span>
  </div>

  {/* Professional Availability */}
  <div className="flex items-center gap-2 font-sans text-sm font-medium text-[var(--color-text-secondary)]">
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
    </span>
    <span>Open for Research & Engineering Roles</span>
  </div>

  {/* Local Time */}
  <div className="flex items-center gap-2 font-sans text-sm font-medium text-[var(--color-text-secondary)]">
    <Clock className="h-4 w-4 text-[var(--color-text-tertiary)]" />
    <span className="tabular-nums">{istTime || '19:59'} IST</span>
  </div>
</motion.div>
</div>


          {/* Right Column: 3D Interactive Tilt Portrait Card */}
          <div className="flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
              style={{ perspective: 1000 }}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
            >
              {/* Conic Glow Backing */}
              <div
                className="absolute inset-[-15%] -z-10 opacity-60 blur-3xl transition-all duration-700 pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(56, 189, 248, 0.4), rgba(0, 200, 255, 0.15), rgba(70, 0, 255, 0.25), rgba(56, 189, 248, 0.4))',
                  borderRadius: '35%',
                }}
              />

              {/* 3D Tilted Card Container */}
              <motion.div
                className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-2 shadow-2xl transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Image Wrapper */}
                <div className="relative aspect-[3/4] w-64 sm:w-72 md:w-80 overflow-hidden rounded-2xl bg-[#141414]">
                  <img
                    src={PERSONAL_INFO.profilePhoto}
                    alt={PERSONAL_INFO.name}
                    className="h-full w-full object-cover object-center filter contrast-105 brightness-95 transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      // Fallback if image path has issue
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />

                  {/* Gradient overlays */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_70%,rgba(0,102,255,0.18),transparent_65%)]" />

                 
                </div>

                {/* Subtle corner tech accent */}
                <div className="absolute top-4 right-4 h-6 w-6 pointer-events-none opacity-40">
                  <div className="absolute top-0 right-0 h-full w-px bg-[#38bdf8]" />
                  <div className="absolute top-0 right-0 h-px w-full bg-[#38bdf8]" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

     
{/* Hero Bottom Bar */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.6, duration: 0.6 }}
  className="relative z-10 flex items-end justify-between pt-10"
>
  

 

         </motion.div>
    </section>
  );
};
