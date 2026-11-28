import React from 'react';
import { Dossier, DossierType } from '../types';
import { formatAriaryApprox, formatEuro, formatPct, getLoyaltyNameColorClass } from '../utils/finance';
import {
  FolderOpen,
  Inbox,
  MessageSquare,
  PiggyBank,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import { LoyaltyVerifiedBadge } from './LoyaltyVerifiedBadge';
import { useLanguage } from '../contexts/LanguageContext';

interface MarketTrustSectionProps {
  dossiers: Dossier[];
  onSelectDossier: (dossier: Dossier) => void;
  onStartNegotiation: (dossier: Dossier) => void;
  onOpenDepositWithType: (type: DossierType) => void;
  canDelete?: (dossier: Dossier) => boolean;
  onDeleteDossier?: (dossierId: string) => void;
}

interface ColumnConfig {
  type: DossierType;
  title: string;
  subtitle: string;
  accentBorder: string;
  headerBg: string;
  titleColor: string;
  badgeClass: string;
  stripColor: string;
  Icon: React.ComponentType<{ className?: string }>;
}

export const MarketTrustSection: React.FC<MarketTrustSectionProps> = ({
  dossiers,
  onSelectDossier,
  onStartNegotiation,
  onOpenDepositWithType,
  canDelete,
  onDeleteDossier,
}) => {
  const { t } = useLanguage();
  const [confirmDeleteId, setConfirmDeleteId] = React.useState<string | null>(null);

  const columns: ColumnConfig[] = [
    {
      type: 'investissement',
      title: t.market.investTitle,
      subtitle: t.market.investSubtitle,
      accentBorder: 'border-emerald-200',
      headerBg: 'bg-emerald-50/70',
      titleColor: 'text-emerald-900',
      badgeClass: 'bg-emerald-100 text-emerald-800',
      stripColor: 'bg-emerald-600',
      Icon: PiggyBank,
    },
    {
      type: 'autre',
      title: t.market.otherTitle,
      subtitle: t.market.otherSubtitle,
      accentBorder: 'border-orange-200',
      headerBg: 'bg-orange-50/80',
      titleColor: 'text-orange-900',
      badgeClass: 'bg-orange-100 text-orange-800',
      stripColor: 'bg-orange-600',
      Icon: FolderOpen,
    },
  ];

  return (
    <section id="market-lanes-section" className="bg-transparent border-b border-white/10 py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* 2 Scrollable Dossier Lanes: Investissement | Autre */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {columns.map((col) => {
            const list = dossiers
              .filter((d) => d.type === col.type)
              .sort((a, b) => {
                const aPriority = a.isDiamondPriority || a.applicant.loyaltyTier === 'diamond' ? 1 : 0;
                const bPriority = b.isDiamondPriority || b.applicant.loyaltyTier === 'diamond' ? 1 : 0;
                return bPriority - aPriority;
              });
            const Icon = col.Icon;

            return (
              <div
                key={col.type}
                className={`bg-white/95 backdrop-blur-md rounded-2xl border ${col.accentBorder} shadow-xl flex flex-col overflow-hidden`}
              >
                {/* Column Header */}
                <div className={`p-4 border-b border-slate-100 ${col.headerBg} flex items-center justify-between gap-2`}>
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <Icon className={`w-4 h-4 ${col.titleColor}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={`text-sm font-extrabold truncate ${col.titleColor}`}>
                          {col.title}
                        </h3>
                        <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${col.badgeClass}`}>
                          {list.length}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{col.subtitle}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenDepositWithType(col.type)}
                    title={`${t.market.depositBtn} (${col.title})`}
                    className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-800 flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>{t.market.depositBtn}</span>
                  </button>
                </div>

                {/* Vertically Scrollable Dossier Feed */}
                <div className="p-4 space-y-3 overflow-y-auto thin-scrollbar max-h-[380px] min-h-[240px] flex-1 bg-slate-50/40">
                  {list.length > 0 ? (
                    list.map((dossier) => {
                      const isDiamond = Boolean(
                        dossier.isDiamondPriority || dossier.applicant.loyaltyTier === 'diamond'
                      );
                      return (
                        <div
                          key={dossier.id}
                          className={`bg-white rounded-xl border overflow-hidden transition-all shadow-xs ${
                            isDiamond
                              ? 'border-cyan-300 hover:border-cyan-400'
                              : 'border-slate-200 hover:border-orange-300'
                          }`}
                        >
                          <div className="p-3.5 space-y-2.5">
                            <div className="flex items-center justify-between text-[11px] text-slate-500 gap-2">
                              <span className="inline-flex items-center gap-1 min-w-0">
                                <span className={`${getLoyaltyNameColorClass(dossier.applicant.loyaltyTier, false)} truncate`}>
                                  {dossier.applicant.pseudonym}
                                </span>
                                <LoyaltyVerifiedBadge tier={dossier.applicant.loyaltyTier} size="xs" />
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                                    dossier.status === 'agreement_reached'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : dossier.status === 'in_negotiation'
                                      ? 'bg-amber-50 text-amber-800'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {dossier.status === 'agreement_reached'
                                    ? t.market.statusAgreement
                                    : dossier.status === 'in_negotiation'
                                    ? t.market.statusNegotiation
                                    : t.market.statusOpen}
                                </span>
                                <span className="font-semibold text-slate-700">
                                  {dossier.projectDetails?.projectCity || dossier.applicant.city}
                                  {dossier.applicant.nationality
                                    ? ` · ${dossier.applicant.nationality}`
                                    : ''}
                                </span>
                                {onDeleteDossier && canDelete?.(dossier) && (
                                  confirmDeleteId === dossier.id ? (
                                    <span className="flex items-center gap-1 ml-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onDeleteDossier(dossier.id);
                                          setConfirmDeleteId(null);
                                        }}
                                        className="px-1.5 py-0.5 text-[10px] font-bold text-white bg-rose-600 hover:bg-rose-700 rounded cursor-pointer"
                                      >
                                        {t.market.confirm}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteId(null)}
                                        className="px-1 py-0.5 text-[10px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                                      >
                                        {t.market.cancel}
                                      </button>
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(dossier.id)}
                                      className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )
                                )}
                              </div>
                            </div>

                            <h4
                              onClick={() => onSelectDossier(dossier)}
                              className="text-xs font-bold text-slate-900 line-clamp-2 hover:text-orange-600 cursor-pointer"
                            >
                              {dossier.title}
                            </h4>

                            <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100">
                              <div>
                                <span className="font-extrabold text-slate-900 font-mono tabular-nums block">
                                  {formatEuro(dossier.amountRequested)}
                                </span>
                                <span className="text-[10px] text-orange-700 font-medium tabular-nums block">
                                  {formatAriaryApprox(dossier.amountRequested)}
                                </span>
                              </div>
                              <span className="text-slate-500 font-mono">
                                {dossier.investmentReturnMode === 'parts_sociales' ||
                                dossier.investmentReturnMode === 'redevance_ca'
                                  ? `${dossier.equityPercentage || 15}%`
                                  : dossier.targetInterestRate
                                  ? formatPct(dossier.targetInterestRate)
                                  : `${dossier.termMonths} ${t.market.months}`}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 pt-1">
                              <button
                                type="button"
                                onClick={() => onSelectDossier(dossier)}
                                className="flex-1 py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                              >
                                {t.market.seeBtn}
                              </button>
                              <button
                                type="button"
                                onClick={() => onStartNegotiation(dossier)}
                                className="flex-1 py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                              >
                                <MessageSquare className="w-3 h-3" />
                                <span>{t.market.negotiateBtn}</span>
                              </button>
                            </div>
                          </div>
                          <div className={`h-1 w-full ${col.stripColor}`} />
                        </div>
                      );
                    })
                  ) : (
                    <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-center p-4 text-xs text-slate-400">
                      <Inbox className="w-7 h-7 text-slate-300 mb-2" />
                      <p className="font-medium text-slate-500">
                        {t.market.emptyPrefix} {col.title.toLowerCase()} {t.market.emptySuffix}
                      </p>
                      <p className="text-[11px] mt-1">
                        {t.market.emptyHint}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
