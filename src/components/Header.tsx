import React from 'react';
import { ActiveTab, User, Dossier } from '../types';
import { getLoyaltyNameColorClass, getLoyaltyStatus } from '../utils/finance';
import {
  PlusCircle,
  LogOut,
  HelpCircle,
  Award,
  Compass,
  BarChart3,
  Send,
  TrendingUp,
  FolderPlus,
  FileText,
} from 'lucide-react';
import solvapactLogo from '../assets/images/solvapact_logo_1793983769514.jpg';
import { LoyaltyVerifiedBadge } from './LoyaltyVerifiedBadge';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenDeposit: () => void;
  dossiers: Dossier[];
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenLoyalty: () => void;
  onOpenProfileSettings?: () => void;
  onOpenDailyReport?: () => void;
  unreadIncomingCount?: number;
  applicantRepliesCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenDeposit,
  dossiers,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenLoyalty,
  onOpenProfileSettings,
  onOpenDailyReport,
  unreadIncomingCount = 0,
  applicantRepliesCount = 0,
}) => {
  const { t } = useLanguage();
  const isInvestor = currentUser?.role === 'investisseur';
  const isPublicationActive =
    activeTab === 'publication' ||
    activeTab === 'investissement' ||
    activeTab === 'autre';
  const loyalty = getLoyaltyStatus(currentUser);
  const nameColorClass = getLoyaltyNameColorClass(loyalty.tier, false);
  const homeTab: ActiveTab = isInvestor
    ? 'espace_investisseur'
    : currentUser?.role === 'demandeur'
    ? 'espace_demandeur'
    : 'explorer';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16">
          {/* Zone 1: Wordmark & Logo Madagascar */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab(homeTab)}
              className="text-left group flex items-center gap-2.5 focus:outline-none cursor-pointer"
              title="SolvaPact Madagascar"
            >
              <div className="relative">
                <img
                  src={solvapactLogo}
                  alt="Logo SolvaPact"
                  className="w-9 h-9 rounded-lg object-contain border border-slate-200/80 shadow-xs bg-white"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-3.5 overflow-hidden rounded-[3px] border border-white shadow-2xs"
                >
                  <span className="w-1 bg-white" />
                  <span className="flex-1 flex flex-col">
                    <span className="h-1/2 bg-[#FC3D32]" />
                    <span className="h-1/2 bg-[#007E3A]" />
                  </span>
                </span>
              </div>
              <div className="leading-none">
                <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors block">
                  SolvaPact
                </span>
                <span className="text-[10px] font-bold text-orange-600 tracking-wide">
                  Madagascar
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-4 text-xs font-medium text-slate-600">
            {isInvestor ? (
              <>
                <button
                  onClick={() => setActiveTab('espace_investisseur')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'espace_investisseur'
                      ? 'text-emerald-900 font-bold border-b-2 border-emerald-800'
                      : ''
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{t.header.investorSpace}</span>
                </button>

                <button
                  onClick={() => setActiveTab('suivi_investisseur')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'suivi_investisseur'
                      ? 'text-emerald-900 font-bold border-b-2 border-emerald-800'
                      : ''
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.header.investorDeals}</span>
                  {unreadIncomingCount > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-orange-600 text-white text-[10px] font-bold leading-tight tabular-nums">
                      {unreadIncomingCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('decouverte')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'decouverte'
                      ? 'text-emerald-900 font-bold border-b-2 border-emerald-800'
                      : ''
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{t.header.discover}</span>
                </button>

                {onOpenProfileSettings && (
                  <button
                    type="button"
                    onClick={onOpenProfileSettings}
                    className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer"
                  >
                    {t.header.myProfile}
                  </button>
                )}

                <button
                  onClick={() => setActiveTab('aide')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1.5 cursor-pointer ${
                    activeTab === 'aide'
                      ? 'text-emerald-800 font-bold border-b-2 border-emerald-800'
                      : 'text-slate-600'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{t.header.helpAi}</span>
                </button>
              </>
            ) : (
              <>
                {currentUser?.role === 'demandeur' && (
                  <button
                    onClick={() => setActiveTab('espace_demandeur')}
                    className={`hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1 cursor-pointer ${
                      activeTab === 'espace_demandeur'
                        ? 'text-orange-600 font-bold border-b-2 border-orange-600'
                        : ''
                    }`}
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                    <span>{t.header.applicantSpace}</span>
                    {applicantRepliesCount > 0 && (
                      <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-orange-600 text-white text-[10px] font-bold leading-tight tabular-nums">
                        {applicantRepliesCount}
                      </span>
                    )}
                  </button>
                )}

                <button
                  onClick={() => setActiveTab('decouverte')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1 cursor-pointer ${
                    activeTab === 'decouverte'
                      ? 'text-emerald-900 font-bold border-b-2 border-emerald-800'
                      : ''
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{t.header.discover}</span>
                </button>

                <button
                  onClick={() => setActiveTab('publication')}
                  className={`hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1 cursor-pointer ${
                    isPublicationActive
                      ? 'text-orange-600 font-bold border-b-2 border-orange-600'
                      : ''
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{t.header.publication}</span>
                  <span className="text-[11px] text-orange-600 font-mono tabular-nums">
                    ({dossiers.length})
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('prendre_contact')}
                  className={`hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1 cursor-pointer ${
                    activeTab === 'prendre_contact'
                      ? 'text-orange-600 font-bold border-b-2 border-orange-600'
                      : ''
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.header.connect}</span>
                </button>

                <button
                  onClick={() => setActiveTab('simulateur')}
                  className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer ${
                    activeTab === 'simulateur'
                      ? 'text-slate-900 font-semibold border-b-2 border-slate-900'
                      : ''
                  }`}
                >
                  {t.header.simulator}
                </button>

                <button
                  onClick={() => setActiveTab('aide')}
                  className={`hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 py-1.5 flex items-center gap-1 cursor-pointer ${
                    activeTab === 'aide'
                      ? 'text-emerald-800 font-bold border-b-2 border-emerald-800'
                      : 'text-slate-600'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{t.header.helpAi}</span>
                </button>
              </>
            )}
          </nav>

          {/* Zone 3: Primary Action + Loyalty + Auth + Top-Right Language Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {currentUser ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  title={t.header.profileTooltip}
                  className="hidden sm:flex flex-col text-right text-xs px-2.5 py-1 rounded-xl hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors cursor-pointer"
                >
                  {loyalty.active && loyalty.badgeTitle && (
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-none mb-0.5">
                      {loyalty.badgeTitle}
                    </span>
                  )}
                  <span className="inline-flex items-center justify-end gap-1 leading-tight">
                    <span className={`${nameColorClass} max-w-[138px] truncate`}>
                      {currentUser.name}
                    </span>
                    {loyalty.active && (
                      <LoyaltyVerifiedBadge tier={loyalty.tier} size="xs" />
                    )}
                  </span>
                  <span className="text-[10px] text-slate-500 truncate max-w-[155px]">
                    {isInvestor ? t.header.investorRole : t.header.applicantRole} · {currentUser.city}
                  </span>
                </button>
                <button
                  onClick={onLogout}
                  title={t.header.logout}
                  aria-label={t.header.logout}
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.header.signIn}
              </button>
            )}

            {/* Owner-only Private Daily Report Button */}
            {onOpenDailyReport && (
              <button
                type="button"
                onClick={onOpenDailyReport}
                title={t.header.dailyReport}
                className="hidden sm:flex px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{t.header.dailyReport}</span>
              </button>
            )}

            {/* Loyalty + Primary Dossier Action (Applicant-facing only) */}
            {!isInvestor && (
              <>
                <button
                  onClick={onOpenLoyalty}
                  className={`hidden sm:flex px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all items-center gap-1.5 shrink-0 shadow-2xs cursor-pointer ${
                    loyalty.active
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{t.header.loyaltyAccount}</span>
                </button>

                <button
                  onClick={onOpenDeposit}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-orange-600 rounded-lg hover:bg-orange-500 transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.header.depositDossier}</span>
                </button>
              </>
            )}

            {/* Top-Right Language Switcher (FR / EN / MG) */}
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Tablet / Mobile subbar */}
      <div className="xl:hidden flex items-center justify-start sm:justify-around overflow-x-auto thin-scrollbar border-t border-orange-100 px-2 py-1.5 bg-[#faf6f0] text-xs gap-1.5">
        {isInvestor ? (
          <>
            <button
              onClick={() => setActiveTab('espace_investisseur')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'espace_investisseur'
                  ? 'font-bold text-emerald-900 border-b-2 border-emerald-900'
                  : 'text-slate-600'
              }`}
            >
              {t.header.investorSpace}
            </button>
            <button
              onClick={() => setActiveTab('suivi_investisseur')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                activeTab === 'suivi_investisseur'
                  ? 'font-bold text-emerald-900 border-b-2 border-emerald-900'
                  : 'text-slate-600'
              }`}
            >
              <span>{t.header.investorDeals}</span>
              {unreadIncomingCount > 0 && (
                <span className="px-1.5 rounded-full bg-orange-600 text-white text-[10px] font-bold">
                  {unreadIncomingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('decouverte')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'decouverte'
                  ? 'font-bold text-emerald-900 border-b-2 border-emerald-900'
                  : 'text-slate-600'
              }`}
            >
              {t.header.discover}
            </button>
            {onOpenProfileSettings && (
              <button
                onClick={onOpenProfileSettings}
                className="min-h-[36px] py-1 px-2.5 whitespace-nowrap text-slate-700 font-semibold cursor-pointer"
              >
                {t.header.myProfile}
              </button>
            )}
            {onOpenDailyReport && (
              <button
                onClick={onOpenDailyReport}
                className="min-h-[36px] py-1 px-2.5 whitespace-nowrap text-slate-800 font-bold cursor-pointer"
              >
                {t.header.reportShort}
              </button>
            )}
            <button
              onClick={() => setActiveTab('aide')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'aide'
                  ? 'font-bold text-emerald-800 border-b-2 border-emerald-800'
                  : 'text-slate-600'
              }`}
            >
              {t.header.helpAi}
            </button>
          </>
        ) : (
          <>
            {currentUser?.role === 'demandeur' && (
              <button
                onClick={() => setActiveTab('espace_demandeur')}
                className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  activeTab === 'espace_demandeur'
                    ? 'font-bold text-orange-600 border-b-2 border-orange-600'
                    : 'text-slate-600'
                }`}
              >
                <span>{t.header.applicantSpace}</span>
                {applicantRepliesCount > 0 && (
                  <span className="px-1.5 rounded-full bg-orange-600 text-white text-[10px] font-bold">
                    {applicantRepliesCount}
                  </span>
                )}
              </button>
            )}

            <button
              onClick={() => setActiveTab('decouverte')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'decouverte'
                  ? 'font-bold text-emerald-900 border-b-2 border-emerald-900'
                  : 'text-slate-600'
              }`}
            >
              {t.header.discover}
            </button>
            <button
              onClick={() => setActiveTab('publication')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                isPublicationActive
                  ? 'font-bold text-orange-600 border-b-2 border-orange-600'
                  : 'text-slate-600'
              }`}
            >
              {t.header.publication} ({dossiers.length})
            </button>
            <button
              onClick={() => setActiveTab('prendre_contact')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                activeTab === 'prendre_contact'
                  ? 'font-bold text-orange-600 border-b-2 border-orange-600'
                  : 'text-slate-600'
              }`}
            >
              <span>{t.header.connect}</span>
            </button>
            <button
              onClick={() => setActiveTab('simulateur')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'simulateur' ? 'font-bold text-slate-900 border-b-2 border-slate-900' : 'text-slate-600'
              }`}
            >
              {t.header.simulator}
            </button>
            <button
              onClick={onOpenLoyalty}
              className="min-h-[36px] py-1 px-2.5 whitespace-nowrap text-amber-800 font-semibold cursor-pointer"
            >
              {t.header.loyaltyShort}
            </button>
            {currentUser && onOpenProfileSettings && (
              <button
                onClick={onOpenProfileSettings}
                className="min-h-[36px] py-1 px-2.5 whitespace-nowrap text-slate-700 font-semibold cursor-pointer"
              >
                {t.header.myProfile}
              </button>
            )}
            {onOpenDailyReport && (
              <button
                onClick={onOpenDailyReport}
                className="min-h-[36px] py-1 px-2.5 whitespace-nowrap text-slate-800 font-bold cursor-pointer"
              >
                {t.header.reportShort}
              </button>
            )}
            <button
              onClick={() => setActiveTab('aide')}
              className={`min-h-[36px] py-1 px-2.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'aide' ? 'font-bold text-emerald-800 border-b-2 border-emerald-800' : 'text-slate-600'
              }`}
            >
              {t.header.helpAi}
            </button>
          </>
        )}
      </div>
    </header>
  );
};
