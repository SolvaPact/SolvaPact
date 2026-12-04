import React, { useState } from 'react';
import { ArrowRight, Send, Building2 } from 'lucide-react';
import heroImage from '../assets/images/madagascar_baobabs_clean_1795965201028.jpg';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroBannerProps {
  onExplore: () => void;
  onDeposit: () => void;
  onOpenContactInvestors?: () => void;
  totalVolume: string;
  activeCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExplore,
  onDeposit,
  onOpenContactInvestors,
  totalVolume,
  activeCount,
}) => {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  return (
    <div className="relative bg-slate-950/20 text-white border-b border-orange-500/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Logo SolvaPact transparent en haut à gauche */}
        <div className="inline-flex items-center gap-3 opacity-70 select-none mb-5" aria-label="SolvaPact">
          <svg
            viewBox="0 0 120 120"
            className="w-12 h-12 shrink-0"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="solvaHeroTransparentGrad" x1="16" y1="16" x2="104" y2="104" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#fde68a" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {/* Upper S arc */}
            <path
              d="M34 52 C24 38, 30 18, 56 18 L92 18 L66 44"
              stroke="url(#solvaHeroTransparentGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lower S arc */}
            <path
              d="M86 68 C96 82, 90 102, 64 102 L28 102 L54 76"
              stroke="url(#solvaHeroTransparentGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Central handshake clasp */}
            <path
              d="M42 56 L55 43 C58 40, 63 40, 66 43 L80 57 C83 60, 83 65, 80 68 L74 74"
              stroke="url(#solvaHeroTransparentGrad)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M34 52 L48 66 M48 66 L55 59 M54 72 L61 65 M60 78 L67 71 M66 84 L74 74"
              stroke="url(#solvaHeroTransparentGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-lg sm:text-xl font-extrabold tracking-[0.18em] text-white/80 uppercase">
            SolvaPact
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Proposition Madagascar */}
          <div className="md:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance leading-tight">
              {t.hero.headline}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onDeposit}
                className="min-h-[44px] px-5 py-3 text-sm font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-xl transition-colors shadow-lg shadow-orange-950/40 flex items-center gap-2 cursor-pointer"
              >
                <span>{t.hero.depositBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {onOpenContactInvestors && (
                <button
                  onClick={onOpenContactInvestors}
                  className="min-h-[44px] px-5 py-3 text-sm font-bold text-emerald-100 bg-emerald-700/80 hover:bg-emerald-600 border border-emerald-400/30 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.hero.connectBtn}</span>
                </button>
              )}

              <button
                onClick={onExplore}
                className="min-h-[44px] px-5 py-3 text-sm font-semibold text-slate-100 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>{t.hero.exploreBtn} ({activeCount})</span>
              </button>
            </div>

            {/* Proof Points Strip */}
            <div className="pt-5 border-t border-white/10 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white tabular-nums">
                  {totalVolume}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {t.hero.stat1Label}
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums">
                  {t.hero.stat2Value}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {t.hero.stat2Label}
                </p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-bold text-orange-400 tabular-nums">
                  {t.hero.stat3Value}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {t.hero.stat3Label}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean compact Madagascar sunset baobabs visual */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[400px] rounded-2xl overflow-hidden border border-orange-400/30 shadow-2xl bg-slate-900">
              {!imageError ? (
                <img
                  src={heroImage}
                  alt="Paysage de baobabs à Madagascar au coucher du soleil"
                  onError={() => setImageError(true)}
                  className="w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full aspect-[4/3] bg-gradient-to-br from-orange-950 via-amber-900 to-slate-900 flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-400/30 text-orange-300 flex items-center justify-center">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-white">SolvaPact Madagascar</p>
                  <p className="text-xs text-slate-300 max-w-xs">
                    {t.hero.fallbackDesc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
