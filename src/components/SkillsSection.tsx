import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import Folder, { FolderItem } from './Folder';

interface FolderDomainConfig {
  shortLabel: string;
  color: string;
  pages: Array<{ title: string; description: string }>;
}

const FOLDER_DOMAINS: FolderDomainConfig[] = [
  {
    shortLabel: 'Robotics',
    color: '#38bdf8',
    pages: [
      { title: 'ROS & Gazebo', description: 'Middleware, URDF & physics sim' },
      { title: 'Visual-Inertial SLAM', description: 'Monocular VO + 6-DoF IMU fusion' },
      { title: 'ToF LiDAR Fusion', description: 'GPS-denied indoor occupancy maps' },
      { title: 'UAVs & Avionics', description: 'Flight controllers, telemetry, PDB' },
      { title: 'Control Systems', description: 'State estimation & PID loops' },
      { title: 'Cyber-Physical', description: 'Path planning & edge autonomy' },
    ],
  },
  {
    shortLabel: 'Embedded',
    color: '#0ea5e9',
    pages: [
      { title: 'Raspberry Pi 5', description: 'Edge compute & real-time Linux' },
      { title: 'ESP8266 & ARM', description: 'MCUs, UART/SPI/I2C & firmware' },
      { title: 'Embedded Systems', description: 'Microprocessors & interfacing' },
      { title: 'KiCad PCB Design', description: 'Schematics, routing & SMD' },
      { title: 'VLSI SoC Verilog', description: 'RTL synthesis & digital design' },
      { title: 'CAD & Simulation', description: 'SolidWorks, Proteus, HFSS, Spice' },
    ],
  },
  {
    shortLabel: 'SDR & RF',
    color: '#38bdf8',
    pages: [
      { title: 'GNU Radio', description: 'Real-time DSP flowgraphs' },
      { title: 'Ettus USRP B210', description: 'Full-duplex RF & RTL-SDR' },
      { title: 'DSP & Signals', description: 'Fourier transforms & filtering' },
      { title: 'Anti-Jamming', description: 'Adaptive SNR interference recovery' },
      { title: 'Modulation', description: 'FSK modems & NBFM links' },
      { title: 'RF & Networking', description: 'Spectrum sensing & data comms' },
    ],
  },
  {
    shortLabel: 'Software',
    color: '#0ea5e9',
    pages: [
      { title: 'Python & OOP C++', description: 'Algorithms, C, Java & bindings' },
      { title: 'Computer Vision', description: 'OpenCV & Digital Image Proc.' },
      { title: 'Linear Algebra', description: 'Transforms, matrices & math' },
      { title: 'Web Backends', description: 'Flask, Django & SQL databases' },
      { title: 'Linux & Bash', description: 'Ubuntu/Debian CLI & tooling' },
      { title: 'MATLAB & Git', description: 'Prototyping, LaTeX & workflows' },
    ],
  },
];

/* ─── single skill pill ─────────────────────────────────────────── */
const SkillPill: React.FC<{ skill: string; highlight?: boolean }> = ({ skill, highlight }) => (
  <span
    className={`flex-shrink-0 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300 select-none cursor-default
      ${highlight
        ? 'border-[#38bdf8]/60 bg-[#38bdf8]/10 text-[#38bdf8]'
        : 'border-[var(--color-border)] bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] hover:border-[#38bdf8]/60 hover:text-[#38bdf8] hover:bg-[#38bdf8]/10'
      }`}
  >
    {skill}
  </span>
);

/* ─── category label chip ───────────────────────────────────────── */
const CategoryChip: React.FC<{ symbol: string; title: string }> = ({ symbol, title }) => (
  <span className="flex-shrink-0 flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-4 py-2 font-mono text-xs font-semibold text-[#38bdf8] select-none cursor-default">
    <span>{symbol}</span>
    <span>{title}</span>
  </span>
);

/* ─── section ───────────────────────────────────────────────────── */
export const SkillsSection: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState<Record<number, string>>({});
  const [activeFolderIdx, setActiveFolderIdx] = useState<number | null>(null);

  // Track root dark/light class for Folder shadows/glass tuning
  useEffect(() => {
    const syncTheme = () => {
      setIsDark(!document.documentElement.classList.contains('light'));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Responsive Folder layout & scale for narrow screens
  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 640);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const folderScale = isMobile ? 0.84 : 0.9;

  // Speeds alternated per row — different drift gives layered feel
  const rowSpeeds = [42, 36, 48, 34];
  // Odd rows go left, even rows go right
  const rowDirections: Array<'normal' | 'reverse'> = ['normal', 'reverse', 'normal', 'reverse'];

  const handleFolderItemClick = (catIdx: number, item: FolderItem) => {
    if (item && typeof item === 'object' && 'title' in item) {
      const typed = item as { title?: string; description?: string };
      setSelectedNotes((prev) => ({
        ...prev,
        [catIdx]: `${typed.title ?? ''}${typed.description ? ` — ${typed.description}` : ''}`,
      }));
    }
  };

  return (
    <section id="skills" className="relative py-20 border-t border-[var(--color-border)] overflow-x-clip">
      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl px-4 md:px-8 lg:px-12 mb-12"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#38bdf8]">
          02 // Technical Skills &amp; Stack
        </span>
        <h2 className="mt-4 font-clash text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)] max-w-3xl">
          From Silicon &amp; Transceivers to Autonomous Algorithms
        </h2>
        <p className="mt-3 font-sans text-sm text-[var(--color-text-secondary)] max-w-2xl">
          Click any glass folder to fan out core domains · drag pages around · click a page to zoom in
        </p>
      </motion.div>

      {/* ── Interactive React Bits Folder Grid ── */}
      <div className="mx-auto max-w-6xl px-4 md:px-8 lg:px-12 mb-14 overflow-visible">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 overflow-visible">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const domain = FOLDER_DOMAINS[idx] ?? {
              shortLabel: cat.title.split(' ')[0],
              color: '#38bdf8',
              pages: cat.skills.slice(0, 6).map((skill) => ({ title: skill, description: cat.title })),
            };

            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/85 p-6 md:p-7 overflow-visible transition-colors hover:border-[#38bdf8]/40 ${
                  activeFolderIdx === idx ? 'z-30' : 'z-10'
                }`}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--color-border)]/70">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-xs text-[#38bdf8]">
                      {cat.symbol}
                    </span>
                    <h3 className="font-clash text-base sm:text-lg font-semibold text-[var(--color-text-primary)]">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="flex-shrink-0 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-text-tertiary)]">
                    {cat.skills.length} skills
                  </span>
                </div>

                {/* Folder Stage (generous headroom for opened spread pages) */}
                <div className="relative flex min-h-[265px] sm:min-h-[290px] w-full items-end justify-center pt-20 pb-5 overflow-visible">
                  <Folder
                    label={domain.shortLabel}
                    items={domain.pages}
                    mode="flap"
                    variant="glass"
                    layout={isMobile ? 'stack' : 'spread'}
                    color={domain.color}
                    paperColor="#f0f6fc"
                    theme={isDark ? 'dark' : 'light'}
                    size={folderScale}
                    frost={0.25}
                    tilt={0.55}
                    bounce={0.42}
                    onOpenChange={(open) =>
                      setActiveFolderIdx((prev) => (open ? idx : prev === idx ? null : prev))
                    }
                    onItemClick={(item) => handleFolderItemClick(idx, item)}
                  />
                </div>

                {/* Bottom Interactive Readout */}
                <div className="pt-3 border-t border-[var(--color-border)]/60 flex items-center justify-between gap-3 font-mono text-[11px] text-[var(--color-text-tertiary)]">
                  <span className="truncate text-[#38bdf8]">
                    {selectedNotes[idx] || 'Click folder to explore • drag cards'}
                  </span>
                  <span className="flex-shrink-0 uppercase tracking-wider text-[10px]">
                    0{idx + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Marquee rows — one per skill category (all skills + merged curriculum topics) ── */}
      <div className="flex flex-col gap-4 overflow-hidden">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const items = cat.skills;
          const speed = rowSpeeds[idx] ?? 40;
          const direction = rowDirections[idx] ?? 'normal';

          return (
            <div key={idx} className="marquee-fade-left">
              <div className="overflow-hidden w-full">
                <div
                  className="flex gap-3 w-max"
                  style={{ animation: `marquee ${speed}s linear infinite ${direction}` }}
                  onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = 'paused')}
                  onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = 'running')}
                >
                  {[0, 1, 2].map((copy) => (
                    <React.Fragment key={copy}>
                      <CategoryChip symbol={cat.symbol} title={cat.title} />
                      <span className="flex-shrink-0 self-center h-4 w-px bg-[var(--color-border)]" />
                      {items.map((skill, sIdx) => (
                        <SkillPill key={`${copy}-${sIdx}`} skill={skill} highlight={sIdx === 0} />
                      ))}
                      <span className="flex-shrink-0 w-8" />
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Bottom info bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto max-w-6xl px-4 md:px-8 lg:px-12 mt-10"
      >
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38bdf8]">
              Languages &amp; Operating Systems
            </span>
            <div className="flex flex-wrap gap-2 pt-1 font-clash text-sm font-medium text-[var(--color-text-primary)]">
              <span>Python</span><span className="text-[#38bdf8]">•</span>
              <span>C++</span><span className="text-[#38bdf8]">•</span>
              <span>C</span><span className="text-[#38bdf8]">•</span>
              <span>Java</span><span className="text-[#38bdf8]">•</span>
              <span>Linux (Ubuntu/Debian)</span><span className="text-[#38bdf8]">•</span>
              <span>Windows</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-[#38bdf8]">
              Linguistic Proficiency
            </span>
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-[var(--color-text-secondary)]">
              <span>English (Professional)</span>
              <span className="text-[#38bdf8]">•</span>
              <span>Malayalam (Bilingual / Native)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
