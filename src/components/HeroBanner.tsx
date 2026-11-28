import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Send, Building2 } from 'lucide-react';
import heroImage from '../assets/images/madagascar_orange_solvapact_1795242743504.jpg';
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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Column: Proposition Madagascar */}
          <div className="md:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-1 rounded-full bg-orange-500" />
                <span className="text-xs font-bold tracking-wider uppercase text-orange-400">
                  {t.hero.eyebrow}
                </span>
              </div>
              <p className="text-sm sm:text-base font-extrabold tracking-tight text-emerald-400">
                {t.hero.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                <span>{t.hero.subline1}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.subline2}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.subline3}</span>
              </div>
            </div>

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

          {/* Right Column: SolvaPact in Madagascar colors above the photo */}
          <div className="md:col-span-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-5 overflow-hidden rounded-[3px] border border-white/25 shadow-xs shrink-0"
                >
                  <span className="w-1.5 bg-white" />
                  <span className="flex-1 flex flex-col">
                    <span className="h-1/2 bg-[#FC3D32]" />
                    <span className="h-1/2 bg-[#007E3A]" />
                  </span>
                </span>
                <p className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                  <span className="text-white">Sol</span>
                  <span className="text-[#FC3D32]">va</span>
                  <span className="text-[#00A651]">Pact</span>
                </p>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300/90">
                Madagascar
              </span>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-orange-400/30 shadow-2xl bg-slate-900">
              {!imageError ? (
                <img
                  src={heroImage}
                  alt="Paysage de Madagascar aux couleurs orange avec le signe SolvaPact en arrière-plan"
                  onError={() => setImageError(true)}
                  className="w-full aspect-[4/3] object-cover object-center"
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
              {/* Clean caption bar under the hero photo */}
              <div className="bg-white text-slate-900 px-4 py-3 flex items-center justify-between gap-2 text-xs border-t border-slate-100">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>{t.hero.captionLeft}</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  {t.hero.captionRight}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
