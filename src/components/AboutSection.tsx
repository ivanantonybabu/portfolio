import React from 'react';

export const AboutSection: React.FC = () => {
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
        <div>
          <h2 className="font-clash text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-snug tracking-tight text-[var(--color-text-primary)] max-w-5xl">
            I <span className="font-semibold text-[#38bdf8]">design</span>,{' '}
            <span className="font-semibold text-[#38bdf8]">build</span>, and{' '}
            <span className="font-semibold text-[#38bdf8]">deploy</span> intelligent systems that bridge low-level embedded hardware and high-level autonomous intelligence.{' '}
            From <span className="text-[var(--color-text-primary)] font-medium">embedded development and sensor integration</span> to{' '}
            <span className="text-[var(--color-text-primary)] font-medium">autonomous platforms, computer vision, and wireless communication</span> — I focus on developing practical engineering solutions that bring hardware and software together.
          </h2>
        </div>
      </div>
    </section>
  );
};
