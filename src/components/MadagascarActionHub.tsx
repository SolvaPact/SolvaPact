import React from 'react';
import {
  ArrowRight,
  Calculator,
  FileCheck2,
  FilePlus2,
  HelpCircle,
  Send,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MadagascarActionHubProps {
  onOpenCreateDossier: () => void;
  onOpenSimulateur: () => void;
  onOpenContactInvestors: () => void;
  onOpenHelp: () => void;
}

export const MadagascarActionHub: React.FC<MadagascarActionHubProps> = ({
  onOpenCreateDossier,
  onOpenSimulateur,
  onOpenContactInvestors,
  onOpenHelp,
}) => {
  const { t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 block mb-1">
            {t.hub.eyebrow}
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t.hub.title}
          </h2>
          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed max-w-3xl">
            {t.hub.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900">{t.hub.step1Title}</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {t.hub.step1Desc}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900">{t.hub.step2Title}</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {t.hub.step2Desc}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold text-slate-900">{t.hub.step3Title}</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {t.hub.step3Desc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            <button
              type="button"
              onClick={onOpenCreateDossier}
              className="p-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white border border-orange-600 shadow-xs transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <FilePlus2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs font-extrabold">{t.hub.createDossierTitle}</p>
                  <p className="text-[11px] text-orange-100">{t.hub.createDossierSub}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenContactInvestors}
              className="p-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border border-emerald-200 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-emerald-950">{t.hub.connectTitle}</p>
                  <p className="text-[11px] text-emerald-800">{t.hub.connectSub}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-700 shrink-0" />
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSimulateur}
            className="px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-orange-400" />
            <span>{t.hub.openSimulator}</span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-slate-600" />
            <span>{t.hub.askSolva}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

