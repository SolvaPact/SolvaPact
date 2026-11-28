import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { AppLanguage, useLanguage } from '../contexts/LanguageContext';

interface LanguageSwitcherProps {
  dark?: boolean;
}

const FlagIcon: React.FC<{ lang: AppLanguage }> = ({ lang }) => {
  if (lang === 'mg') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 w-5 overflow-hidden rounded-[3px] border border-slate-300/70 shrink-0"
      >
        <span className="w-1.5 bg-white" />
        <span className="flex-1 flex flex-col">
          <span className="h-1/2 bg-[#FC3D32]" />
          <span className="h-1/2 bg-[#007E3A]" />
        </span>
      </span>
    );
  }
  if (lang === 'fr') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 w-5 overflow-hidden rounded-[3px] border border-slate-300/70 shrink-0"
      >
        <span className="w-1/3 bg-[#0055A4]" />
        <span className="w-1/3 bg-white" />
        <span className="w-1/3 bg-[#EF4135]" />
      </span>
    );
  }
  // English (UK-inspired Union Flag stripes)
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center relative h-3.5 w-5 overflow-hidden rounded-[3px] border border-slate-300/70 bg-[#012169] shrink-0"
    >
      <span className="absolute inset-x-0 h-[5px] bg-white" />
      <span className="absolute inset-y-0 w-[5px] bg-white" />
      <span className="absolute inset-x-0 h-[3px] bg-[#C8102E]" />
      <span className="absolute inset-y-0 w-[3px] bg-[#C8102E]" />
    </span>
  );
};

const OPTIONS: { code: AppLanguage; label: string; short: string }[] = [
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'mg', label: 'Malagasy', short: 'MG' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ dark = false }) => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentOption = OPTIONS.find((o) => o.code === language) || OPTIONS[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={t.header.switchLanguage}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
          dark
            ? 'bg-slate-800/90 hover:bg-slate-700 text-white border-slate-700'
            : 'bg-white hover:bg-orange-50 text-slate-800 border-slate-200 hover:border-orange-300 shadow-2xs'
        }`}
      >
        <Globe className={`w-3.5 h-3.5 ${dark ? 'text-orange-400' : 'text-orange-600'}`} />
        <FlagIcon lang={language} />
        <span>{currentOption.short}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.header.switchLanguage}
          className="absolute right-0 mt-1.5 w-40 rounded-xl bg-white border border-orange-200/80 shadow-xl py-1 z-50"
        >
          {OPTIONS.map((opt) => {
            const isSelected = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLanguage(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-orange-50 text-orange-800 font-bold'
                    : 'text-slate-700 hover:bg-slate-50 font-medium'
                }`}
              >
                <span className="flex items-center gap-2">
                  <FlagIcon lang={opt.code} />
                  <span>{opt.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
