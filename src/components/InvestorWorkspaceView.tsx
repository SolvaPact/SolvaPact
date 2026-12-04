import React, { useMemo, useState } from 'react';
import { DirectSubmission, Dossier, User } from '../types';
import { formatAriaryApprox, formatEuro } from '../utils/finance';
import { DossierCard } from './DossierCard';
import { MADAGASCAR_SECTION_BG, MadagascarBackdropEffect } from './MadagascarBackdropEffect';
import { useLanguage } from '../contexts/LanguageContext';
import {
  TrendingUp,
  Search,
  Inbox,
  PiggyBank,
  FolderOpen,
  Settings2,
  Calculator,
  Send,
  ShieldCheck,
  ArrowRight,
  Building2,
} from 'lucide-react';

interface InvestorWorkspaceViewProps {
  currentUser: User;
  dossiers: Dossier[];
  dossiersLoading: boolean;
  incomingSubmissions: DirectSubmission[];
  onSelectDossier: (dossier: Dossier) => void;
  onStartNegotiation: (dossier: Dossier) => void;
  canMarkAccepted: (dossier: Dossier) => boolean;
  onMarkAccepted: (dossier: Dossier) => void;
  onDeleteDossier: (dossierId: string) => void;
  onOpenConnectView: () => void;
  onOpenProfileSettings: () => void;
  onOpenSimulator: () => void;
}

export const InvestorWorkspaceView: React.FC<InvestorWorkspaceViewProps> = ({
  currentUser,
  dossiers,
  dossiersLoading,
  incomingSubmissions,
  onSelectDossier,
  onStartNegotiation,
  canMarkAccepted,
  onMarkAccepted,
  onDeleteDossier,
  onOpenConnectView,
  onOpenProfileSettings,
  onOpenSimulator,
}) => {
  const { t } = useLanguage();
  const [typeFilter, setTypeFilter] = useState<'all' | 'investissement' | 'autre'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'open' | 'in_negotiation' | 'agreement_reached'
  >('all');
  const [amountRange, setAmountRange] = useState<'all' | 'small' | 'medium' | 'large'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'amount_asc' | 'amount_desc'>('recent');

  const availableCategories = useMemo(
    () =>
      Array.from(
        new Set([
          'Éducation & Formation',
          'Immobilier & Construction',
          'Artisanat & BTP',
          'Commerce de bouche',
          'Profession libérale & Freelance',
          'Automobile & Logistique',
          'Autre domaine',
          ...dossiers.map((d) => d.category).filter(Boolean),
        ])
      ),
    [dossiers]
  );

  const filteredDossiers = useMemo(() => {
    let list = dossiers;
    if (typeFilter !== 'all') {
      list = list.filter((d) => d.type === typeFilter);
    }
    if (categoryFilter !== 'all') {
      list = list.filter((d) => d.category === categoryFilter);
    }
    if (statusFilter !== 'all') {
      list = list.filter((d) => d.status === statusFilter);
    }
    if (amountRange === 'small') {
      list = list.filter((d) => d.amountRequested < 5000);
    } else if (amountRange === 'medium') {
      list = list.filter((d) => d.amountRequested >= 5000 && d.amountRequested <= 20000);
    } else if (amountRange === 'large') {
      list = list.filter((d) => d.amountRequested > 20000);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.applicant.city.toLowerCase().includes(q) ||
          (d.applicant.country || '').toLowerCase().includes(q) ||
          (d.applicant.nationality || '').toLowerCase().includes(q) ||
          (d.applicant.profession || '').toLowerCase().includes(q) ||
          (d.projectDetails?.projectCity || '').toLowerCase().includes(q) ||
          (d.projectDetails?.projectRegion || '').toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    return [...list].sort((a, b) => {
      if (sortBy === 'amount_asc') return a.amountRequested - b.amountRequested;
      if (sortBy === 'amount_desc') return b.amountRequested - a.amountRequested;
      const aPriority = a.isDiamondPriority || a.applicant.loyaltyTier === 'diamond' ? 1 : 0;
      const bPriority = b.isDiamondPriority || b.applicant.loyaltyTier === 'diamond' ? 1 : 0;
      return bPriority - aPriority;
    });
  }, [dossiers, typeFilter, categoryFilter, statusFilter, amountRange, searchQuery, sortBy]);

  const investCount = dossiers.filter((d) => d.type === 'investissement').length;
  const otherCount = dossiers.filter((d) => d.type === 'autre').length;
  const unreadDirect = incomingSubmissions.filter((s) => s.status === 'envoye').length;
  const totalVolume = dossiers.reduce((sum, d) => sum + d.amountRequested, 0);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    categoryFilter !== 'all' ||
    statusFilter !== 'all' ||
    amountRange !== 'all' ||
    sortBy !== 'recent';

  return (
    <div className={`relative flex-1 overflow-hidden ${MADAGASCAR_SECTION_BG.explorer}`}>
      <MadagascarBackdropEffect variant="explorer" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Dedicated Investor Hero Banner */}
        <section className="rounded-2xl bg-slate-900/85 backdrop-blur-md border border-emerald-500/30 p-6 sm:p-8 text-white shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <TrendingUp className="w-4 h-4" />
                <span>Espace Dédié Investisseur · SolvaPact Madagascar</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Bonjour {currentUser.name} — Consultez les projets à financer à Madagascar
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Parcourez tous les dossiers déposés par les porteurs de projets, analysez les garanties et négociez directement en ligne sans intermédiaire bancaire.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenConnectView}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    Dossiers reçus en direct ({incomingSubmissions.length})
                    {unreadDirect > 0 ? ` · ${unreadDirect} nouveau(x)` : ''}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    {currentUser.investorDirectoryConsent
                      ? 'Ma fiche visible (Consentement actif)'
                      : 'Gérer mon profil & consentement'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenSimulator}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-orange-300" />
                  <span>Simulateur &amp; Convertisseur € ↔ Ar</span>
                </button>
              </div>
            </div>

            {/* Investor Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-white tabular-nums block">
                  {dossiers.length}
                </span>
                <span className="text-[11px] text-slate-400">Projets en ligne</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-lg font-extrabold text-emerald-400 tabular-nums block">
                  {formatEuro(totalVolume)}
                </span>
                <span className="text-[11px] text-slate-400">Volume demandé</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-orange-400 tabular-nums block">
                  {incomingSubmissions.length}
                </span>
                <span className="text-[11px] text-slate-400">Reçus en direct</span>
              </div>
            </div>
          </div>
        </section>

        {/* Preview of Direct Targeted Submissions for Investor */}
        {incomingSubmissions.length > 0 && (
          <section className="rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-200 p-5 shadow-lg space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <h2 className="text-sm font-extrabold text-slate-900">
                  Derniers dossiers envoyés directement à votre attention
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenConnectView}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Gérer tous les envois reçus</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {incomingSubmissions.slice(0, 2).map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 block truncate">
                      {sub.dossierTitle}
                    </span>
                    <span className="text-[11px] text-slate-600 block truncate">
                      {sub.senderName} ({sub.senderCity}) ·{' '}
                      <strong>{formatEuro(sub.amountRequested)}</strong> (
                      {formatAriaryApprox(sub.amountRequested)})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenConnectView}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Consulter
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Filter Bar + Category Switcher */}
        <section className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-lg space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  typeFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Tous les projets ({dossiers.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setTypeFilter('investissement')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  typeFilter === 'investissement'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <PiggyBank className="w-3.5 h-3.5" />
                <span>
                  {t.catalog.investLabel} ({investCount})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTypeFilter('autre')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  typeFilter === 'autre'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>
                  {t.catalog.otherLabel} ({otherCount})
                </span>
              </button>
            </div>

            <span className="text-xs text-slate-500">
              <strong className="text-slate-900 tabular-nums">{filteredDossiers.length}</strong>{' '}
              {filteredDossiers.length > 1
                ? t.catalog.dossierShownPlural
                : t.catalog.dossierShownSingular}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.catalog.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label={t.catalog.allSectors}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs cursor-pointer"
              >
                <option value="all">{t.catalog.allSectors}</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label={t.catalog.allStatuses}
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as 'all' | 'open' | 'in_negotiation' | 'agreement_reached'
                  )
                }
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs cursor-pointer"
              >
                <option value="all">{t.catalog.allStatuses}</option>
                <option value="open">{t.catalog.openStatus}</option>
                <option value="in_negotiation">{t.catalog.negotiationStatus}</option>
                <option value="agreement_reached">{t.catalog.agreementStatus}</option>
              </select>

              <select
                aria-label={t.catalog.allAmounts}
                value={amountRange}
                onChange={(e) =>
                  setAmountRange(e.target.value as 'all' | 'small' | 'medium' | 'large')
                }
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs cursor-pointer"
              >
                <option value="all">{t.catalog.allAmounts}</option>
                <option value="small">{t.catalog.under5k}</option>
                <option value="medium">{t.catalog.between5k20k}</option>
                <option value="large">{t.catalog.over20k}</option>
              </select>

              <select
                aria-label={t.catalog.sortRecent}
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'recent' | 'amount_asc' | 'amount_desc')
                }
                className="px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs cursor-pointer"
              >
                <option value="recent">{t.catalog.sortRecent}</option>
                <option value="amount_asc">{t.catalog.sortAsc}</option>
                <option value="amount_desc">{t.catalog.sortDesc}</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setStatusFilter('all');
                    setAmountRange('all');
                    setSortBy('recent');
                  }}
                  className="text-orange-600 hover:text-orange-700 font-semibold underline cursor-pointer"
                >
                  {t.catalog.resetFilters}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        {dossiersLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 animate-pulse"
              >
                <div className="h-4 w-3/4 bg-slate-200 rounded" />
                <div className="h-3 w-full bg-slate-100 rounded" />
                <div className="h-20 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : filteredDossiers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDossiers.map((dossier) => (
              <DossierCard
                key={dossier.id}
                dossier={dossier}
                onSelect={onSelectDossier}
                onStartNegotiation={onStartNegotiation}
                onDelete={canMarkAccepted(dossier) ? onDeleteDossier : undefined}
                canMarkAccepted={canMarkAccepted(dossier)}
                onMarkAccepted={onMarkAccepted}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <Inbox className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Aucun projet ne correspond à ces filtres pour le moment
            </h3>
            <p className="text-xs text-slate-600 mt-2">
              Réinitialisez vos filtres pour consulter tous les projets ouverts au financement à Madagascar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
