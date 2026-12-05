import React, { useState } from 'react';
import {
  DirectSubmission,
  Dossier,
  DossierType,
  FirestoreNegotiationThread,
  User,
} from '../types';
import { formatAriaryApprox, formatEuro, getLoyaltyStatus } from '../utils/finance';
import { DossierCard } from './DossierCard';
import { MADAGASCAR_SECTION_BG, MadagascarBackdropEffect } from './MadagascarBackdropEffect';
import { useLanguage } from '../contexts/LanguageContext';
import {
  FolderPlus,
  PlusCircle,
  Sparkles,
  Send,
  Calculator,
  MessageSquare,
  FileCheck,
  Trash2,
  CheckCircle2,
  Clock,
  Settings2,
} from 'lucide-react';

interface DemandeurWorkspaceViewProps {
  currentUser: User;
  myDossiers: Dossier[];
  allDossiers: Dossier[];
  creatorThreads: FirestoreNegotiationThread[];
  sentSubmissions: DirectSubmission[];
  investorCount: number;
  onOpenDeposit: (type: DossierType) => void;
  onStartGuidedDossier: () => void;
  onOpenConnectInvestors: () => void;
  onOpenSimulator: () => void;
  onOpenProfileSettings: () => void;
  onSelectDossier: (dossier: Dossier) => void;
  onOpenContact: (dossier: Dossier, initialThread?: FirestoreNegotiationThread | null) => void;
  onDeleteDossier: (dossierId: string) => void;
  canMarkAccepted: (dossier: Dossier) => boolean;
  onMarkAccepted: (dossier: Dossier) => void;
  onClearAllMine: () => void;
}

export const DemandeurWorkspaceView: React.FC<DemandeurWorkspaceViewProps> = ({
  currentUser,
  myDossiers,
  allDossiers,
  creatorThreads,
  sentSubmissions,
  investorCount,
  onOpenDeposit,
  onStartGuidedDossier,
  onOpenConnectInvestors,
  onOpenSimulator,
  onOpenProfileSettings,
  onSelectDossier,
  onOpenContact,
  onDeleteDossier,
  canMarkAccepted,
  onMarkAccepted,
  onClearAllMine,
}) => {
  const { t } = useLanguage();
  const [confirmClearMine, setConfirmClearMine] = useState(false);
  const loyalty = getLoyaltyStatus(currentUser);

  return (
    <div className={`relative flex-1 overflow-hidden ${MADAGASCAR_SECTION_BG.dossiers}`}>
      <MadagascarBackdropEffect variant="dossiers" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Dedicated Demandeur Hero Hub */}
        <section className="rounded-2xl bg-slate-900/85 backdrop-blur-md border border-orange-500/30 p-6 sm:p-8 text-white shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">
                <FolderPlus className="w-4 h-4" />
                <span>Espace Dédié Demandeur · SolvaPact Madagascar</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Bonjour {currentUser.name} — Déposez votre dossier pour trouver un investisseur
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Préparation 100 % gratuite seul ou accompagné par SolvaSolution IA. Vous ne réglez{' '}
                <strong className="text-white">{formatEuro(loyalty.publicationPrice)}</strong>{' '}
                <span className="text-slate-400">
                  ({formatAriaryApprox(loyalty.publicationPrice)})
                </span>{' '}
                qu&apos;au moment de publier votre dossier en ligne, puis vous négociez en direct sans banque intermédiaire.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDeposit('investissement')}
                  className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Déposer un dossier</span>
                </button>

                <button
                  type="button"
                  onClick={onStartGuidedDossier}
                  className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Créer avec SolvaSolution IA</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenConnectInvestors}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Contacter des investisseurs ({investorCount})</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenSimulator}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-orange-300" />
                  <span>Simulateur € ↔ Ar</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Mon profil</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-white tabular-nums block">
                  {myDossiers.length}
                </span>
                <span className="text-[11px] text-slate-400">Mes dossiers</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-emerald-400 tabular-nums block">
                  {creatorThreads.length}
                </span>
                <span className="text-[11px] text-slate-400">Investisseurs actifs</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-orange-400 tabular-nums block">
                  {sentSubmissions.length}
                </span>
                <span className="text-[11px] text-slate-400">Envois directs</span>
              </div>
            </div>
          </div>

          {/* Quick 3-step guide */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
              <strong className="text-emerald-300 block mb-0.5">{t.hub.step1Title}</strong>
              <span className="text-slate-300">{t.hub.step1Desc}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
              <strong className="text-orange-300 block mb-0.5">{t.hub.step2Title}</strong>
              <span className="text-slate-300">{t.hub.step2Desc}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
              <strong className="text-amber-300 block mb-0.5">{t.hub.step3Title}</strong>
              <span className="text-slate-300">{t.hub.step3Desc}</span>
            </div>
          </div>
        </section>

        {/* Live Investor Replies */}
        {creatorThreads.length > 0 && (
          <section className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-orange-200 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <MessageSquare className="w-4 h-4 text-orange-600" />
              <span>
                {t.myDossiers.liveInvestorsPrefix} ({creatorThreads.length})
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {creatorThreads.map((th) => {
                const matchedDossier = allDossiers.find((d) => d.id === th.dossierId);
                return (
                  <div
                    key={th.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-slate-900 block truncate">
                        {th.investorName} · {th.dossierTitle}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {th.updatedAtLabel
                          ? `${t.myDossiers.updatedOn} ${th.updatedAtLabel}`
                          : t.myDossiers.activeChannel}
                        {th.sharedCreatorEmail ? ` · ${t.myDossiers.contactShared}` : ''}
                      </span>
                    </div>
                    {matchedDossier && (
                      <button
                        type="button"
                        onClick={() => onOpenContact(matchedDossier, th)}
                        className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold shrink-0 cursor-pointer"
                      >
                        {t.myDossiers.replyBtn}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* My Dossiers Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-white">{t.myDossiers.title}</h2>
              <p className="text-xs text-slate-300 mt-0.5">{t.myDossiers.subtitle}</p>
            </div>

            <div className="flex items-center gap-2.5">
              {myDossiers.length > 0 &&
                (confirmClearMine ? (
                  <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
                    <span className="text-[11px] font-semibold text-rose-800">
                      {t.myDossiers.deleteMineQuestion}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearAllMine();
                        setConfirmClearMine(false);
                      }}
                      className="px-2 py-0.5 text-[11px] font-bold text-white bg-rose-600 hover:bg-rose-700 rounded cursor-pointer"
                    >
                      {t.myDossiers.yes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearMine(false)}
                      className="px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      {t.myDossiers.no}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearMine(true)}
                    className="px-3 py-2 text-xs font-medium text-slate-200 hover:text-rose-200 bg-white/10 hover:bg-rose-500/20 border border-white/15 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.myDossiers.clearAll}</span>
                  </button>
                ))}

              <button
                type="button"
                onClick={() => onOpenDeposit('investissement')}
                className="px-4 py-2 text-xs font-bold text-white bg-orange-600 rounded-xl hover:bg-orange-500 transition-colors flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t.myDossiers.newDossier}</span>
              </button>
            </div>
          </div>

          {myDossiers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myDossiers.map((dossier) => (
                <DossierCard
                  key={dossier.id}
                  dossier={dossier}
                  onSelect={onSelectDossier}
                  onStartNegotiation={(d) => onOpenContact(d)}
                  onDelete={onDeleteDossier}
                  canMarkAccepted={canMarkAccepted(dossier)}
                  onMarkAccepted={onMarkAccepted}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-10 sm:p-12 text-center max-w-xl mx-auto shadow-xl">
              <FileCheck className="w-10 h-10 text-orange-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900">
                Déposez votre premier dossier sur SolvaPact
              </h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {t.myDossiers.emptyAuthDescPrefix} {formatEuro(loyalty.publicationPrice)}{' '}
                {t.myDossiers.emptyAuthDescSuffix}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
                <button
                  type="button"
                  onClick={() => onOpenDeposit('investissement')}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-orange-600 rounded-xl hover:bg-orange-500 transition-colors inline-flex items-center gap-2 shadow-xs cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Déposer un dossier</span>
                </button>
                <button
                  type="button"
                  onClick={onStartGuidedDossier}
                  className="px-4 py-2.5 text-xs font-bold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <span>Préparer avec SolvaSolution IA</span>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Direct Submissions Sent to Investors */}
        {sentSubmissions.length > 0 && (
          <section className="p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Send className="w-4 h-4 text-emerald-700" />
                <span>Dossiers envoyés directement aux investisseurs ({sentSubmissions.length})</span>
              </div>
              <button
                type="button"
                onClick={onOpenConnectInvestors}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 cursor-pointer"
              >
                Voir l&apos;annuaire investisseurs
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sentSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 block truncate">
                      {sub.dossierTitle} → {sub.investorName}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {formatEuro(sub.amountRequested)} ({formatAriaryApprox(sub.amountRequested)})
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 inline-flex items-center gap-1 ${
                      sub.status === 'interesse'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {sub.status === 'interesse' ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Intéressé</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3" />
                        <span>{sub.status === 'consulte' ? 'Consulté' : 'Envoyé'}</span>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
