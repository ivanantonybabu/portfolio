
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPhotoGuidance: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
}) => {
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setSearch('');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (selector: string) => {
    onClose();
    const el = document.querySelector(selector);

    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  interface CommandItem {
    label: string;
    action: () => void;
    tag: string;
    icon?: React.ReactNode;
  }

  interface CommandCategory {
    category: string;
    items: CommandItem[];
  }

  const actions: CommandCategory[] = [
    {
      category: 'Navigation',
      items: [
        { label: 'Jump to Top', action: () => navigateTo('#hero'), tag: 'Section' },
        { label: 'About & Core Disciplines', action: () => navigateTo('#about'), tag: 'Section' },
        { label: 'Technical Skills Matrix', action: () => navigateTo('#skills'), tag: 'Section' },
        { label: 'Engineering Projects', action: () => navigateTo('#projects'), tag: 'Section' },
        { label: 'Research & Publications', action: () => navigateTo('#publications'), tag: 'Section' },
        { label: 'Experience & Leadership Roles', action: () => navigateTo('#experience'), tag: 'Section' },
        { label: 'Education & Certifications', action: () => navigateTo('#education'), tag: 'Section' },
        { label: 'Contact Me', action: () => navigateTo('#contact'), tag: 'Section' },
      ],
    },
    {
      category: 'Quick Actions',
      items: [
        {
          label: 'Copy Email Address',
          action: () => copyText(PERSONAL_INFO.email, 'email'),
          tag: copied === 'email' ? 'Copied' : 'Copy',
          icon: copied === 'email'
            ? <Check className="w-4 h-4 text-emerald-400" />
            : <Copy className="w-4 h-4" />,
        },
        {
          label: 'Copy Phone Number',
          action: () => copyText(PERSONAL_INFO.phone, 'phone'),
          tag: copied === 'phone' ? 'Copied' : 'Copy',
          icon: copied === 'phone'
            ? <Check className="w-4 h-4 text-emerald-400" />
            : <Copy className="w-4 h-4" />,
        },
        {
          label: 'Download Curriculum Vitae ',
          action: () => {
            window.open(PERSONAL_INFO.resumePath, '_blank');
            onClose();
          },
          tag: 'PDF',
          icon: <FileText className="w-4 h-4 text-[#38bdf8]" />,
        },
        {
          label: 'Toggle Visual Theme',
          action: () => {
            onToggleTheme();
          },
          tag: isDark ? 'Light mode' : 'Dark mode',
          icon: isDark
            ? <Sun className="w-4 h-4" />
            : <Moon className="w-4 h-4" />,
        },
      ],
    },
    {
      category: 'External Links',
      items: [
        {
          label: 'GitHub Profile',
          action: () => {
            window.open(PERSONAL_INFO.github, '_blank');
            onClose();
          },
          tag: 'Website',
          icon: <Github className="w-4 h-4" />,
        },
        {
          label: 'LinkedIn Profile',
          action: () => {
            window.open(PERSONAL_INFO.linkedin, '_blank');
            onClose();
          },
          tag: 'Website',
          icon: <Linkedin className="w-4 h-4 text-[#38bdf8]" />,
        },
      ],
    },
  ];

  const filteredActions = actions
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.label.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[300] flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.98, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-2xl text-[var(--color-text-primary)]"
      >

        {/* Search Bar */}
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#38bdf8]" />

          <input
            type="text"
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sections, projects or actions..."
            className="flex-1 min-w-0 bg-transparent font-sans text-[15px] sm:text-base font-normal tracking-normal text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none"
          />

          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1.5 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-surface)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Results */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-5">

          {filteredActions.length === 0 ? (
            <div className="p-8 text-center font-sans text-[15px] text-[var(--color-text-secondary)]">
              No matching commands found.
            </div>
          ) : (
            filteredActions.map((group, gIdx) => (
              <div key={gIdx} className="space-y-1.5">

                {/* Category Title */}
                <div className="px-3 py-2">
                  <span className="font-sans text-sm font-semibold tracking-normal text-[var(--color-text-secondary)]">
                    {group.category}
                  </span>
                </div>

                {/* Individual Actions */}
                {group.items.map((item, iIdx) => (
                  <button
                    key={iIdx}
                    onClick={item.action}
                    className="w-full flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-left font-sans text-sm sm:text-[15px] font-normal tracking-normal text-[var(--color-text-primary)] hover:bg-[#38bdf8]/10 hover:text-[#38bdf8] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">

                      {item.icon && (
                        <span className="shrink-0 text-[var(--color-text-secondary)] group-hover:text-[#38bdf8] transition-colors">
                          {item.icon}
                        </span>
                      )}

                      <span className="truncate">
                        {item.label}
                      </span>
                    </div>

                    {/* Right-side Description */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-sans text-[13px] font-medium tracking-normal text-[var(--color-text-secondary)] group-hover:text-[#38bdf8] transition-colors">
                        {item.tag}
                      </span>

                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[var(--color-bg)]/50 px-5 py-3">

          <span className="font-sans text-[13px] font-normal tracking-normal text-[var(--color-text-secondary)]">
            Navigate using your mouse or keyboard
          </span>

          <span className="font-sans text-[13px] font-medium tracking-normal text-[var(--color-text-secondary)] whitespace-nowrap">
            Esc to close
          </span>

        </div>

      </motion.div>
    </div>
  );
};
