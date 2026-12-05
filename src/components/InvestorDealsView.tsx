import React, { useState } from 'react';
import {
  DirectSubmission,
  Dossier,
  FirestoreNegotiationThread,
  User,
} from '../types';
import {
  deleteDirectSubmissionInFirestore,
  updateDirectSubmissionStatusInFirestore,
} from '../services/firestoreService';
import { formatAriaryApprox, formatEuro } from '../utils/finance';
import { MADAGASCAR_SECTION_BG, MadagascarBackdropEffect } from './MadagascarBackdropEffect';
import {
  Inbox,
  MessageSquare,
  CheckCircle2,
  Eye,
  HeartHandshake,
  Archive,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Settings2,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

interface InvestorDealsViewProps {
  currentUser: User;
  dossiers: Dossier[];
  incomingSubmissions: DirectSubmission[];
  investorThreads: FirestoreNegotiationThread[];
  onOpenInvestorSpace: () => void;
  onSelectDossier: (dossier: Dossier) => void;
  onOpenContact: (dossier: Dossier, initialThread?: FirestoreNegotiationThread | null) => void;
  onOpenProfileSettings: () => void;
}

const STATUS_BADGES: Record<
  DirectSubmission['status'],
  { label: string; className: string }
> = {
  envoye: {
    label: 'Nouveau · À examiner',
    className: 'bg-orange-50 text-orange-800 border-orange-200',
  },
  consulte: {
    label: 'Consulté',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  interesse: {
    label: 'Intéressé',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  archive: {
    label: 'Archivé',
    className: 'bg-slate-100 text-slate-600 border-slate-200',
  },
};

export const InvestorDealsView: React.FC<InvestorDealsViewProps> = ({
  currentUser,
  dossiers,
  incomingSubmissions,
  investorThreads,
  onOpenInvestorSpace,
  onSelectDossier,
  onOpenContact,
  onOpenProfileSettings,
}) => {
  const [inboxFilter, setInboxFilter] = useState<'all' | 'envoye' | 'interesse' | 'archive'>('all');
  const [updatingSubId, setUpdatingSubId] = useState<string | null>(null);
  const [confirmDeleteSubId, setConfirmDeleteSubId] = useState<string | null>(null);
  const [deletingSubId, setDeletingSubId] = useState<string | null>(null);

  const filteredIncoming = incomingSubmissions.filter((sub) => {
    if (inboxFilter === 'envoye') return sub.status === 'envoye' || sub.status === 'consulte';
    if (inboxFilter === 'interesse') return sub.status === 'interesse';
    if (inboxFilter === 'archive') return sub.status === 'archive';
    return true;
  });

  const unreadCount = incomingSubmissions.filter((s) => s.status === 'envoye').length;
  const interestedOrSignedCount =
    incomingSubmissions.filter((s) => s.status === 'interesse').length +
    investorThreads.filter((th) => th.status === 'agreement_signed').length;

  const handleStatusChange = async (
    submissionId: string,
    nextStatus: 'consulte' | 'interesse' | 'archive'
  ) => {
    setUpdatingSubId(submissionId);
    try {
      await updateDirectSubmissionStatusInFirestore(submissionId, nextStatus);
    } catch (err) {
      console.error('Error updating submission status:', err);
    } finally {
      setUpdatingSubId(null);
    }
  };

  const handleDeleteSubmission = async (submissionId: string) => {
    setDeletingSubId(submissionId);
    try {
      await deleteDirectSubmissionInFirestore(submissionId);
      setConfirmDeleteSubId(null);
    } catch (err) {
      console.error('Error deleting direct submission:', err);
    } finally {
      setDeletingSubId(null);
    }
  };

  return (
    <div className={`relative flex-1 overflow-hidden ${MADAGASCAR_SECTION_BG.connect}`}>
      <MadagascarBackdropEffect variant="connect" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header Card */}
        <section className="rounded-2xl bg-slate-900/85 backdrop-blur-md border border-emerald-500/30 p-6 sm:p-8 text-white shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Inbox className="w-4 h-4" />
                <span>Suivi Investisseur · SolvaPact Madagascar</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Dossiers reçus &amp; Négociations en cours
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Retrouvez ici les projets envoyés directement à votre attention par les porteurs de projets ainsi que toutes vos négociations actives sur SolvaPact.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenInvestorSpace}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Voir tous les projets</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-100 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span>
                    {currentUser.investorDirectoryConsent
                      ? 'Réception directe activée'
                      : 'Activer la réception directe dans Mon profil'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-white tabular-nums block">
                  {incomingSubmissions.length}
                </span>
                <span className="text-[11px] text-slate-400">
                  Dossiers reçus{unreadCount > 0 ? ` (${unreadCount} nouv.)` : ''}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-emerald-400 tabular-nums block">
                  {investorThreads.length}
                </span>
                <span className="text-[11px] text-slate-400">Négociations actives</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 text-center">
                <span className="text-xl font-extrabold text-orange-400 tabular-nums block">
                  {interestedOrSignedCount}
                </span>
                <span className="text-[11px] text-slate-400">Suivis / Accords</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Active Negotiations Initiated by Investor */}
        <section className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-700" />
              <h2 className="text-base font-extrabold text-slate-900">
                Mes négociations en cours ({investorThreads.length})
              </h2>
            </div>
          </div>

          {investorThreads.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {investorThreads.map((th) => {
                const matchedDossier = dossiers.find((d) => d.id === th.dossierId);
                return (
                  <div
                    key={th.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">
                          {th.dossierTitle}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                            th.status === 'agreement_signed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-orange-100 text-orange-800'
                          }`}
                        >
                          {th.status === 'agreement_signed' ? 'Accord conclu' : 'En discussion'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        Porteur : <strong>{th.creatorPseudonym}</strong>
                        {th.updatedAtLabel ? ` · Mis à jour le ${th.updatedAtLabel}` : ''}
                      </p>
                      {(th.sharedCreatorEmail || th.sharedCreatorPhone) && (
                        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950 space-y-1">
                          <span className="font-bold block">Coordonnées directes partagées :</span>
                          {th.sharedCreatorEmail && (
                            <span className="flex items-center gap-1.5">
                              <Mail className="w-3 h-3" /> {th.sharedCreatorEmail}
                            </span>
                          )}
                          {th.sharedCreatorPhone && (
                            <span className="flex items-center gap-1.5">
                              <Phone className="w-3 h-3" /> {th.sharedCreatorPhone}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/70">
                      {matchedDossier ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenContact(matchedDossier, th)}
                            className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                          >
                            Ouvrir la messagerie
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectDossier(matchedDossier)}
                            className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                          >
                            Voir le dossier
                          </button>
                        </>
                      ) : (
                        <span className="text-[11px] text-slate-500">
                          Dossier retiré ou archivé du catalogue.
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <p className="text-xs text-slate-600">
                Vous n&apos;avez pas encore engagé de négociation sur un projet.
              </p>
              <button
                type="button"
                onClick={onOpenInvestorSpace}
                className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Explorer les projets à financer
              </button>
            </div>
          )}
        </section>

        {/* Section 2: Direct Submissions Received */}
        <section className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Inbox className="w-5 h-5 text-orange-600" />
              <h2 className="text-base font-extrabold text-slate-900">
                Dossiers reçus directement ({incomingSubmissions.length})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {(
                [
                  { id: 'all', label: 'Tous' },
                  { id: 'envoye', label: 'À examiner' },
                  { id: 'interesse', label: 'Intéressé' },
                  { id: 'archive', label: 'Archivés' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInboxFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                    inboxFilter === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredIncoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredIncoming.map((sub) => {
                const badge = STATUS_BADGES[sub.status] || STATUS_BADGES.envoye;
                return (
                  <div
                    key={sub.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {sub.category}
                          </span>
                          <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                            {sub.dossierTitle}
                          </h3>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700">
                        <span>
                          Montant demandé :{' '}
                          <strong className="text-slate-950">
                            {formatEuro(sub.amountRequested)}
                          </strong>{' '}
                          <span className="text-slate-500">
                            ({formatAriaryApprox(sub.amountRequested)})
                          </span>
                        </span>
                        <span>Durée : {sub.termMonths} mois</span>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200/80">
                        {sub.personalMessage || sub.dossierSummary}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 pt-1">
                        <span className="font-bold text-slate-900">{sub.senderName}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {sub.senderCity}
                          {sub.senderCountry ? `, ${sub.senderCountry}` : ''}
                        </span>
                        <a
                          href={`mailto:${sub.senderEmail}`}
                          className="inline-flex items-center gap-1 text-emerald-700 font-semibold hover:underline"
                        >
                          <Mail className="w-3 h-3" /> {sub.senderEmail}
                        </a>
                        {sub.senderPhone && (
                          <a
                            href={`tel:${sub.senderPhone}`}
                            className="inline-flex items-center gap-1 text-slate-700 font-semibold hover:underline"
                          >
                            <Phone className="w-3 h-3" /> {sub.senderPhone}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {sub.status !== 'consulte' && sub.status !== 'archive' && (
                          <button
                            type="button"
                            disabled={updatingSubId === sub.id}
                            onClick={() => handleStatusChange(sub.id, 'consulte')}
                            className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-50 border border-slate-200 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Consulté</span>
                          </button>
                        )}
                        {sub.status !== 'interesse' && sub.status !== 'archive' && (
                          <button
                            type="button"
                            disabled={updatingSubId === sub.id}
                            onClick={() => handleStatusChange(sub.id, 'interesse')}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <HeartHandshake className="w-3 h-3" />
                            <span>Intéressé</span>
                          </button>
                        )}
                        {sub.status !== 'archive' && (
                          <button
                            type="button"
                            disabled={updatingSubId === sub.id}
                            onClick={() => handleStatusChange(sub.id, 'archive')}
                            className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Archive className="w-3 h-3" />
                            <span>Archiver</span>
                          </button>
                        )}
                      </div>

                      {confirmDeleteSubId === sub.id ? (
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <button
                            type="button"
                            disabled={deletingSubId === sub.id}
                            onClick={() => handleDeleteSubmission(sub.id)}
                            className="px-2 py-1 rounded bg-rose-600 text-white font-bold cursor-pointer"
                          >
                            Confirmer
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSubId(null)}
                            className="px-2 py-1 rounded bg-slate-200 text-slate-700 cursor-pointer"
                          >
                            Annuler
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSubId(sub.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Supprimer cet envoi"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
              <CheckCircle2 className="w-7 h-7 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-600">
                Aucun dossier reçu directement pour ce filtre.
              </p>
              {!currentUser.investorDirectoryConsent && (
                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  Activer ma visibilité investisseur dans Mon profil
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
