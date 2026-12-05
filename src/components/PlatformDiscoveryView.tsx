import React, { useEffect, useRef, useState } from 'react';
import { User } from '../types';
import {
  BASE_PUBLICATION_PRICE,
  EXP_PER_DOSSIER,
  LOYALTY_ACTIVATION_PRICE,
  formatEuro,
  getLoyaltyNameColorClass,
  getLoyaltyStatus,
} from '../utils/finance';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  Compass,
  EyeOff,
  FileSignature,
  FileText,
  Handshake,
  HelpCircle,
  Lock,
  MapPin,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import solvapactLogo from '../assets/images/solvapact_logo_1793983769514.jpg';
import { MadagascarBackdropEffect } from './MadagascarBackdropEffect';
import { LoyaltyVerifiedBadge } from './LoyaltyVerifiedBadge';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';

const SolvaPactMadagascarBrand: React.FC<{ sizeClass?: string }> = ({
  sizeClass = 'text-lg sm:text-xl',
}) => (
  <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight leading-none ${sizeClass}`}>
    <span
      aria-hidden="true"
      className="inline-flex h-3.5 w-5 overflow-hidden rounded-[3px] border border-white/30 shadow-2xs shrink-0"
    >
      <span className="w-1.5 bg-white" />
      <span className="flex-1 flex flex-col">
        <span className="h-1/2 bg-[#FC3D32]" />
        <span className="h-1/2 bg-[#007E3A]" />
      </span>
    </span>
    <span>
      <span className="text-white">Sol</span>
      <span className="text-[#FC3D32]">va</span>
      <span className="text-[#00A651]">Pact</span>
    </span>
  </span>
);

interface PlatformDiscoveryViewProps {
  currentUser: User | null;
  onExploreMarketplace: () => void;
  onOpenInvestorDeals?: () => void;
  onOpenProfile?: () => void;
  onOpenDeposit?: () => void;
  onOpenContactInvestors?: () => void;
  onOpenLoyalty?: () => void;
  onOpenHelp?: () => void;
  isOnboarding?: boolean;
}

export const PlatformDiscoveryView: React.FC<PlatformDiscoveryViewProps> = ({
  currentUser,
  onExploreMarketplace,
  onOpenInvestorDeals,
  onOpenProfile,
  onOpenDeposit,
  onOpenContactInvestors,
  onOpenLoyalty,
  onOpenHelp,
  isOnboarding = false,
}) => {
  const { t } = useLanguage();
  const isInvestor = currentUser?.role === 'investisseur';
  const loyalty = getLoyaltyStatus(currentUser);
  const nameColorDark = getLoyaltyNameColorClass(loyalty.tier, true);

  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(!isOnboarding);
  const [scrollProgress, setScrollProgress] = useState(0);
  const bottomSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOnboarding) {
      setHasScrolledToBottom(true);
      return;
    }

    setHasScrolledToBottom(false);
    window.scrollTo({ top: 0, behavior: 'auto' });

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 20) {
        setScrollProgress(100);
        setHasScrolledToBottom(true);
        return;
      }
      const pct = Math.min(100, Math.round((scrollTop / docHeight) * 100));
      setScrollProgress(pct);
      if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 140) {
        setHasScrolledToBottom(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasScrolledToBottom(true);
        }
      },
      { threshold: 0.15 }
    );

    if (bottomSentinelRef.current) {
      observer.observe(bottomSentinelRef.current);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [isOnboarding]);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0b1711] via-[#131c17] to-[#24120b] text-white ${
        isOnboarding ? 'min-h-screen flex flex-col' : ''
      }`}
    >
      {/* Animated Madagascar tricolor aurora & silk wave backdrop (Blanc, Rouge, Vert) */}
      <MadagascarBackdropEffect />

      {/* Standalone Top Header when displayed as full-page onboarding */}
      {isOnboarding && (
        <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-orange-400/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src={solvapactLogo}
                alt="SolvaPact Madagascar"
                className="w-8 h-8 rounded-lg object-contain border border-orange-300/30 bg-white"
              />
              <div className="flex items-center flex-wrap gap-x-2">
                <SolvaPactMadagascarBrand sizeClass="text-lg" />
                <span className="hidden sm:inline text-xs text-orange-200/85 font-medium">
                  {isInvestor
                    ? '· Guide Investisseur Madagascar'
                    : '· Guide Demandeur Madagascar'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              {currentUser && (
                <div className="hidden sm:flex flex-col text-right leading-tight">
                  {loyalty.active && loyalty.badgeTitle && (
                    <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">
                      {loyalty.badgeTitle}
                    </span>
                  )}
                  <span className="inline-flex items-center justify-end gap-1">
                    <span className={nameColorDark}>{currentUser.name}</span>
                    {loyalty.active && <LoyaltyVerifiedBadge tier={loyalty.tier} size="xs" />}
                  </span>
                </div>
              )}
              {!hasScrolledToBottom ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-orange-100 bg-orange-950/70 border border-orange-400/30 px-3 py-1.5 rounded-lg">
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce text-orange-400" />
                  <span className="hidden sm:inline">Lisez jusqu&apos;en bas pour entrer</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onExploreMarketplace}
                  className="px-3.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{t.discovery.enterSiteBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <LanguageSwitcher dark />
            </div>
          </div>
          <div className="w-full h-1 bg-slate-900">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-emerald-400 transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </header>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10 flex-1 w-full">
        {/* Welcome Hero Card — Role-dedicated */}
        <section
          className={`bg-slate-950/65 backdrop-blur-md text-white rounded-3xl p-8 sm:p-10 border shadow-2xl space-y-5 ${
            isInvestor ? 'border-emerald-400/30' : 'border-orange-400/25'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                isInvestor ? 'text-emerald-400' : 'text-orange-400'
              }`}
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>
                {isOnboarding
                  ? t.discovery.badgeOnboarding
                  : isInvestor
                  ? t.discovery.badgeStandardInvestor
                  : t.discovery.badgeStandardApplicant}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/15">
              <SolvaPactMadagascarBrand sizeClass="text-sm sm:text-base" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                {isInvestor ? 'Espace Investisseur' : 'Espace Demandeur'}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
            {currentUser?.firstName ? (
              isInvestor ? (
                <>
                  Bienvenue{' '}
                  <span className={`inline-flex items-center gap-1.5 ${nameColorDark}`}>
                    <span>{currentUser.firstName}</span>
                    {loyalty.active && <LoyaltyVerifiedBadge tier={loyalty.tier} size="md" />}
                  </span>{' '}
                  dans votre espace Investisseur{' '}
                  <span>
                    <span className="text-white">Sol</span>
                    <span className="text-[#FC3D32]">va</span>
                    <span className="text-[#00A651]">Pact</span>
                  </span>
                  .
                </>
              ) : (
                <>
                  Bienvenue{' '}
                  <span className={`inline-flex items-center gap-1.5 ${nameColorDark}`}>
                    <span>{currentUser.firstName}</span>
                    {loyalty.active && <LoyaltyVerifiedBadge tier={loyalty.tier} size="md" />}
                  </span>{' '}
                  dans votre espace Demandeur{' '}
                  <span>
                    <span className="text-white">Sol</span>
                    <span className="text-[#FC3D32]">va</span>
                    <span className="text-[#00A651]">Pact</span>
                  </span>
                  .
                </>
              )
            ) : isInvestor ? (
              <>
                Investissez en direct sur des projets à Madagascar avec{' '}
                <span>
                  <span className="text-white">Sol</span>
                  <span className="text-[#FC3D32]">va</span>
                  <span className="text-[#00A651]">Pact</span>
                </span>
                .
              </>
            ) : (
              <>
                Faites financer votre dossier à Madagascar avec{' '}
                <span>
                  <span className="text-white">Sol</span>
                  <span className="text-[#FC3D32]">va</span>
                  <span className="text-[#00A651]">Pact</span>
                </span>
                .
              </>
            )}
          </h1>

          {isInvestor ? (
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-3xl">
              <strong className="text-white">Votre espace Investisseur est 100 % gratuit</strong> et conçu pour vous donner un accès direct aux projets portés à Madagascar et dans sa diaspora. Analysez les dossiers publiés, négociez en direct avec les porteurs de projets et recevez des demandes ciblées selon vos critères —{' '}
              <strong className="text-white">
                sans banque intermédiaire, sans abonnement et sans commission
              </strong>
              .
            </p>
          ) : (
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-3xl">
              <strong className="text-white">Votre espace Demandeur est conçu spécialement pour Madagascar</strong> et toute la diaspora malgache. Préparez votre dossier gratuitement avec SolvaSolution IA, publiez-le sur la page Publication ou adressez-le directement aux investisseurs volontaires —{' '}
              <strong className="text-white">
                aucune banque intermédiaire, aucun abonnement mensuel et un accord direct 100 % net
              </strong>
              .
            </p>
          )}

          {/* 3 Trust Cards — tailored per category + card 3 off-site banking rule */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-white/5 border border-emerald-400/25 flex items-start gap-2.5 text-xs">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">
                  {isInvestor ? 'Opportunités 100 % Madagascar' : t.discovery.heroTrust1Title}
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  {isInvestor
                    ? 'Projets locaux et de la diaspora chiffrés en Euro (€) et Ariary (~Ar), triés par secteur, montant et contrepartie.'
                    : t.discovery.heroTrust1Desc}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-orange-400/25 flex items-start gap-2.5 text-xs">
              <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">
                  {isInvestor ? 'Dossiers structurés & confidentialité' : 'Dossiers structurés & pièces vérifiées'}
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  {isInvestor
                    ? 'Justificatifs joints, vérification NIF/STAT ou SIREN, et choix libre entre navigation privée ou réception de dossiers.'
                    : 'Identité déclarée, justificatifs, vérification NIF/STAT ou SIREN et accompagnement IA pour rassurer chaque partenaire.'}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-amber-400/25 flex items-start gap-2.5 text-xs">
              <Users className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">{t.discovery.heroTrust3Title}</p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  {t.discovery.heroTrust3Desc}
                </p>
              </div>
            </div>
          </div>

          {!isOnboarding && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isInvestor ? (
                <>
                  <button
                    type="button"
                    onClick={onExploreMarketplace}
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{t.discovery.accessInvestorSpaceBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {onOpenInvestorDeals && (
                    <button
                      type="button"
                      onClick={onOpenInvestorDeals}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-emerald-300/25 transition-colors cursor-pointer"
                    >
                      {t.discovery.investorDealsBtn}
                    </button>
                  )}
                  {onOpenProfile && (
                    <button
                      type="button"
                      onClick={onOpenProfile}
                      className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/15 text-slate-100 font-semibold text-xs sm:text-sm border border-white/15 transition-colors cursor-pointer"
                    >
                      {t.discovery.investorProfileBtn}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onExploreMarketplace}
                    className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{t.discovery.accessApplicantSpaceBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {onOpenDeposit && (
                    <button
                      type="button"
                      onClick={onOpenDeposit}
                      className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-orange-300/25 transition-colors cursor-pointer"
                    >
                      {t.discovery.prepFreeBtn}
                    </button>
                  )}
                  {onOpenContactInvestors && (
                    <button
                      type="button"
                      onClick={onOpenContactInvestors}
                      className="px-5 py-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm border border-emerald-400/30 transition-colors cursor-pointer"
                    >
                      {t.discovery.contactInvestorsBtn}
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </section>

        {/* Section 1 — Exclusive to active category */}
        <section className="space-y-4">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${isInvestor ? 'text-emerald-400' : 'text-orange-400'}`}>
              {isInvestor
                ? '1. À quoi sert votre espace Investisseur ?'
                : '1. À quoi sert votre espace Demandeur ?'}
            </span>
            <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
              {isInvestor
                ? 'Analysez les projets et échangez en direct avec les porteurs'
                : 'Publiez votre projet et sollicitez des investisseurs en direct'}
            </h2>
          </div>

          {isInvestor ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-400/25 p-6 space-y-2.5">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
                <h3 className="text-base font-bold text-white">
                  Catalogue complet dans votre Espace Investisseur
                </h3>
                <p className="text-xs text-slate-200/85 leading-relaxed">
                  Consultez tous les projets en recherche de financement : ouverture au capital (parts sociales), partage de chiffre d&apos;affaires, équipement professionnel ou prêt direct. Filtrez par secteur, montant, statut ou mot-clé et ouvrez les pièces jointes.
                </p>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-400/25 p-6 space-y-2.5">
                <Handshake className="w-6 h-6 text-emerald-400" />
                <h3 className="text-base font-bold text-white">
                  Négociation directe &amp; Dossiers reçus ciblés
                </h3>
                <p className="text-xs text-slate-200/85 leading-relaxed">
                  Cliquez sur « Négocier » sur n&apos;importe quel dossier pour débloquer les coordonnées complètes du porteur et discuter en direct. Si vous signez la lettre de consentement dans « Mon profil », vous recevez également des dossiers ciblés dans « Dossiers reçus &amp; Suivi ».
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-orange-400/25 p-6 space-y-2.5">
                <FileText className="w-6 h-6 text-orange-400" />
                <h3 className="text-base font-bold text-white">
                  Page unique « Publication » de votre dossier
                </h3>
                <p className="text-xs text-slate-200/85 leading-relaxed">
                  Présentez votre besoin (parts sociales, partage des bénéfices, matériel ou financement solidaire) sur une page Publication claire et structurée, sans passer par une banque. Préparez et modifiez gratuitement avant la mise en ligne.
                </p>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-400/25 p-6 space-y-2.5">
                <Send className="w-6 h-6 text-emerald-400" />
                <h3 className="text-base font-bold text-white">
                  Envoi direct « Prendre contact » &amp; Simulateur € / Ar
                </h3>
                <p className="text-xs text-slate-200/85 leading-relaxed">
                  Depuis votre Espace Demandeur, calculez vos mensualités et montants en Euro / Ariary avec le Simulateur, rédigez avec SolvaSolution IA et transmettez votre projet directement aux investisseurs volontaires dans « Prendre contact ».
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Section 2: 4-Step Workflow — Exclusive to active category */}
        <section className="space-y-4">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${isInvestor ? 'text-emerald-400' : 'text-orange-400'}`}>
              {isInvestor
                ? '2. Comment investir sur SolvaPact ?'
                : '2. Comment fonctionne le dépôt de votre dossier ?'}
            </span>
            <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
              {isInvestor
                ? 'Un parcours 100 % gratuit, libre et confidentiel pour les investisseurs'
                : 'Préparation 100 % gratuite, paiement unique à la publication'}
            </h2>
          </div>

          {isInvestor ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 flex items-center justify-center shrink-0">
                  <Search className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 01 · Gratuit</span>
                  <h3 className="text-sm font-bold text-white">
                    Parcourez et filtrez les dossiers publiés
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Consultez librement chaque dossier dans votre Espace Investisseur : montant demandé, contrepartie proposée, garanties, taux d&apos;effort, vérification NIF/STAT et justificatifs joints.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <FileSignature className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 02 · Mon profil</span>
                  <h3 className="text-sm font-bold text-white">
                    Choisissez entre mode privé ou réception de dossiers
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Dans « Mon profil », indiquez vos secteurs et votre enveloppe indicative. Signez la lettre de consentement pour recevoir des dossiers ciblés, ou refusez pour rester totalement discret.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 03 · Contact direct</span>
                  <h3 className="text-sm font-bold text-white">
                    Négociez en direct &amp; transactions bancaires hors site
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Cliquez sur « Négocier » sur un dossier ou répondez dans « Dossiers reçus &amp; Suivi » pour accéder aux coordonnées du porteur. Toutes les transactions bancaires et règlements sont faits directement hors site entre vous et lui.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 04 · Assistance</span>
                  <h3 className="text-sm font-bold text-white">
                    IA SolvaSolution disponible 24h/24 + relais humain
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Posez vos questions en direct à l&apos;assistant IA SolvaSolution dans la section Aide &amp; IA ou transmettez votre demande directement à notre équipe.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-orange-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/35 text-orange-300 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-orange-300 uppercase">Étape 01 · Gratuit</span>
                  <h3 className="text-sm font-bold text-white">
                    Montez votre dossier et simulez sans frais
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Utilisez le simulateur financier, calculez votre taux d&apos;effort et remplissez toutes les informations de votre dossier gratuitement (seul ou avec SolvaSolution IA) avant de décider de publier.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-orange-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-amber-300 uppercase">Étape 02 · Publication</span>
                  <h3 className="text-sm font-bold text-white">
                    Réglez {formatEuro(BASE_PUBLICATION_PRICE)} uniquement pour publier
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Le paiement de {formatEuro(BASE_PUBLICATION_PRICE)} (ou tarif réduit Fidélité) n&apos;intervient qu&apos;à la validation finale pour mettre votre dossier en ligne sur la page Publication.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 03 · Mise en relation directe</span>
                  <h3 className="text-sm font-bold text-white">
                    Annuaire « Prendre contact » &amp; transactions bancaires hors site
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Consultez la liste des investisseurs volontaires dans l&apos;onglet « Prendre contact » pour leur envoyer votre dossier directement, et répondez aux échanges reçus. Les transactions bancaires sont faites directement hors site entre les parties.
                  </p>
                </div>
              </div>

              <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-emerald-300 uppercase">Étape 04 · Assistance</span>
                  <h3 className="text-sm font-bold text-white">
                    IA SolvaSolution disponible 24h/24 + relais humain
                  </h3>
                  <p className="text-slate-200/85 leading-relaxed">
                    Posez vos questions en direct à l&apos;assistant IA SolvaSolution dans la section Aide &amp; IA ou transmettez votre demande directement à notre équipe.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Section 3 — Investor Privacy & Freedom OR Demandeur Loyalty Account */}
        {isInvestor ? (
          <section className="bg-slate-950/65 backdrop-blur-md rounded-3xl border border-emerald-400/25 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-400/15 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>3. Contrôle total &amp; Confidentialité Investisseur (0 % de frais)</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  Vous gardez la main à 100 % sur votre visibilité et vos conditions
                </h2>
                <p className="text-xs sm:text-sm text-slate-200/85 max-w-2xl">
                  Aucune commission sur vos investissements ni abonnement : vous choisissez librement comment vous découvrez et contactez les porteurs de projets.
                </p>
              </div>

              {!isOnboarding && onOpenProfile && (
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <FileSignature className="w-4 h-4" />
                  <span>Gérer Mon profil &amp; Consentement</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-700/70 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold uppercase">
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>Navigation confidentielle</span>
                </div>
                <p className="text-sm font-bold text-white">Mode Privé par défaut</p>
                <p className="text-slate-200/85 leading-relaxed">
                  Sans lettre de consentement activée, votre identité et vos coordonnées ne sont jamais affichées publiquement. Vous explorez les dossiers en toute discrétion.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-950/45 border border-emerald-400/35 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold uppercase">
                  <FileSignature className="w-4 h-4 shrink-0" />
                  <span>Réception ciblée</span>
                </div>
                <p className="text-sm font-bold text-white">Lettre de consentement libre</p>
                <p className="text-slate-200/85 leading-relaxed">
                  Si vous acceptez la lettre de consentement dans « Mon profil », vous recevez directement des projets adaptés à vos critères dans « Dossiers reçus &amp; Suivi ».
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-amber-950/35 border border-amber-400/30 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold uppercase">
                  <Handshake className="w-4 h-4 shrink-0" />
                  <span>Indépendance totale</span>
                </div>
                <p className="text-sm font-bold text-white">Accord &amp; règlement directs</p>
                <p className="text-slate-200/85 leading-relaxed">
                  Vous négociez directement les parts sociales, redevances, taux et garanties. Les transactions bancaires sont faites directement hors site entre les parties.
                </p>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-slate-950/65 backdrop-blur-md rounded-3xl border border-orange-300/25 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-orange-300/15 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  <span>3. Le Compte Fidélité Demandeur ({formatEuro(LOYALTY_ACTIVATION_PRICE)} en une seule fois)</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  Cumulez +{EXP_PER_DOSSIER} EXP par dossier et obtenez jusqu&apos;à -35 % permanents (et jusqu&apos;à -50 % en période de réduction)
                </h2>
                <p className="text-xs sm:text-sm text-slate-200/85 max-w-2xl">
                  Votre statut évolue automatiquement au fil de vos publications et affiche un badge de vérification officiel à côté de votre nom selon votre palier atteint.
                </p>
              </div>

              {!isOnboarding && onOpenLoyalty && (
                <button
                  type="button"
                  onClick={onOpenLoyalty}
                  className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-xs flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{t.discovery.openLoyaltyBtn}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-5 rounded-2xl bg-orange-950/45 border border-orange-400/35 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-orange-300 uppercase">Palier Bronze · Base (0 EXP)</span>
                  <span className="font-mono font-bold text-orange-200">-10 %</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 block leading-none">
                    Membre Vérifié
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
                    <span>Badge vérifié Bronze</span>
                    <LoyaltyVerifiedBadge tier="bronze" size="xs" />
                  </p>
                </div>
                <p className="text-slate-200/85 leading-relaxed">
                  Dès l&apos;activation (0 EXP), la publication de dossier passe à{' '}
                  <strong className="text-white">{formatEuro(26.99)}</strong> au lieu de {formatEuro(BASE_PUBLICATION_PRICE)}.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-800/55 border border-slate-300/35 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-200 uppercase">Palier Silver · 20 EXP</span>
                  <span className="font-mono font-bold text-slate-100">-17 %</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 block leading-none">
                    Membre Fidèle · 2 dossiers
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
                    <span>Badge vérifié Silver</span>
                    <LoyaltyVerifiedBadge tier="silver" size="xs" />
                  </p>
                </div>
                <p className="text-slate-200/85 leading-relaxed">
                  À 20 EXP (2 dossiers publiés), bénéficiez de -17 % sur chaque publication ({formatEuro(24.89)}).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-amber-950/45 border border-amber-400/35 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-amber-300 uppercase">Palier Gold · 40 EXP</span>
                  <span className="font-mono font-bold text-amber-200">-23 %</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block leading-none">
                    Membre Précieux · 4 dossiers
                  </span>
                  <p className="text-sm font-bold text-white mt-0.5 inline-flex items-center gap-1.5">
                    <span>Badge vérifié Gold</span>
                    <LoyaltyVerifiedBadge tier="gold" size="xs" />
                  </p>
                </div>
                <p className="text-slate-200/85 leading-relaxed">
                  À 40 EXP (4 dossiers publiés), obtenez -23 % permanents sur toutes vos publications ({formatEuro(23.09)}).
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-cyan-950/55 border border-cyan-400/45 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-cyan-300 uppercase">Palier Diamond · 60 EXP</span>
                  <span className="font-mono font-extrabold text-cyan-200">-35 %</span>
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300 block leading-none">
                    Membre Prestigieux Officiel · 6 dossiers
                  </span>
                  <p className="text-sm font-extrabold text-white mt-0.5 inline-flex items-center gap-1.5">
                    <span>Coche bleue officielle</span>
                    <LoyaltyVerifiedBadge tier="diamond" size="xs" />
                  </p>
                </div>
                <p className="text-cyan-50/90 leading-relaxed">
                  À 60 EXP (6 dossiers) : <strong className="text-white">-35 %</strong> ({formatEuro(19.49)}), <strong className="text-white">réduction encore plus grande jusqu&apos;à -50 % ({formatEuro(14.99)}) pendant les périodes de réduction</strong>, mise en avant &amp; support prioritaires.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Section 4: Legal & Help — Role-dedicated */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-emerald-300/20 p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 text-xs">
              <h3 className="text-sm font-bold text-white">
                {isInvestor
                  ? 'Accès direct aux porteurs & Cadre Juridique (Code Civil)'
                  : 'Mise en contact directe & Cadre Juridique (Code Civil)'}
              </h3>
              <p className="text-slate-200/85 leading-relaxed">
                {isInvestor
                  ? "Conformément aux Conditions d'Utilisation, vous accédez aux coordonnées des porteurs de dossiers via « Négocier » ou dans vos dossiers reçus pour conclure vos actes sous seing privé (articles 1892 et 2044 du Code Civil). Les transactions bancaires sont faites directement hors site."
                  : "Conformément aux Conditions d'Utilisation, votre dossier et vos coordonnées sont mis à disposition des investisseurs intéressés via « Négocier » ou « Prendre contact » pour conclure vos accords sous seing privé (articles 1892 et 2044 du Code Civil)."}
              </p>
              <div className="flex items-center gap-3 pt-1 text-[11px] font-semibold text-emerald-300">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100 % net entre les parties
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Données protégées
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/60 backdrop-blur-md rounded-2xl border border-orange-300/20 p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/35 text-orange-300 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 text-xs">
              <h3 className="text-sm font-bold text-white">
                Aide instantanée par IA &amp; Contact Humain
              </h3>
              <p className="text-slate-200/85 leading-relaxed">
                {isInvestor
                  ? "Notre assistant IA SolvaSolution répond immédiatement dans l'onglet Aide & IA sur le fonctionnement de votre espace Investisseur, avec transfert possible vers le responsable si votre situation l'exige."
                  : "Notre assistant IA SolvaSolution vous accompagne dans la rédaction de votre dossier et répond immédiatement dans l'onglet Aide & IA, avec transfert possible vers le responsable si votre situation l'exige."}
              </p>
              {!isOnboarding && onOpenHelp && (
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-300 hover:text-orange-200 pt-1 cursor-pointer"
                >
                  <span>Ouvrir SolvaSolution &amp; le Centre d&apos;Aide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Sentinel & Scroll-Revealed Enter Site Button — Role-dedicated */}
        <div ref={bottomSentinelRef} className="pt-4">
          {hasScrolledToBottom ? (
            <div
              className={`bg-slate-950/75 backdrop-blur-md text-white rounded-3xl p-8 border shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 ${
                isInvestor ? 'border-emerald-400/35' : 'border-orange-400/35'
              }`}
            >
              <div className="space-y-1.5 text-center sm:text-left">
                <p
                  className={`text-xs font-bold uppercase tracking-wider ${
                    isInvestor ? 'text-emerald-400' : 'text-orange-400'
                  }`}
                >
                  {isInvestor ? 'Guide Investisseur terminé' : 'Guide Demandeur terminé'}
                </p>
                <h3 className="text-xl font-extrabold text-white">
                  {isInvestor
                    ? 'Prêt à découvrir et analyser les dossiers à financer ?'
                    : 'Prêt à préparer votre dossier ou contacter des investisseurs ?'}
                </h3>
                <p className="text-xs text-slate-200/85">
                  {isInvestor ? 'Accédez maintenant à votre Espace Investisseur ' : 'Accédez maintenant à votre Espace Demandeur '}
                  <strong className="font-extrabold">
                    <span className="text-white">Sol</span>
                    <span className="text-[#FC3D32]">va</span>
                    <span className="text-[#00A651]">Pact</span>
                  </strong>{' '}
                  dédié à Madagascar et à sa diaspora.
                </p>
              </div>

              <button
                type="button"
                onClick={onExploreMarketplace}
                className={`px-6 py-3.5 rounded-xl text-white font-extrabold text-sm flex items-center gap-2 transition-all shadow-lg shrink-0 cursor-pointer ${
                  isInvestor
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-orange-600 hover:bg-orange-500'
                }`}
              >
                <span>
                  {isInvestor
                    ? t.discovery.accessInvestorSpaceBtn
                    : t.discovery.accessApplicantSpaceBtn}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="p-6 rounded-2xl border border-dashed border-orange-300/35 bg-slate-950/45 text-center text-xs text-slate-200/85">
              Poursuivez votre lecture jusqu&apos;en bas de la page pour faire apparaître le bouton d&apos;accès au site.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
