import React, { useCallback, useEffect, useState } from 'react';
import {
  browserPopupRedirectResolver,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User as FirebaseAuthUser,
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import {
  createOrSyncUserProfile,
  fetchUserProfile,
  updateUserInvestorProfileInFirestore,
} from '../services/firestoreService';
import { User } from '../types';
import { applyOwnerGoldStatus } from '../utils/finance';
import {
  COUNTRIES,
  INVESTOR_STRUCTURES,
  INVESTOR_TYPES,
  MADAGASCAR_CITIES,
  NATIONALITIES,
} from '../utils/locations';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  Loader2,
  FileSignature,
  CheckSquare,
  Square,
  TrendingUp,
  FolderPlus,
  Search,
  Globe,
  LogOut,
} from 'lucide-react';
import baobabHeroImage from '../assets/images/madagascar_baobabs_clean_1795965201028.jpg';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';
import { MADAGASCAR_SECTION_BG, MadagascarBackdropEffect } from './MadagascarBackdropEffect';

interface AccountEntryGateProps {
  onAuthSuccess: (user: User, isNewAccount: boolean) => void;
  initialPendingUser?: FirebaseAuthUser | null;
}

const PROFESSIONS = [
  'Entrepreneur / Dirigeant',
  'Investisseur / Prêteur privé',
  'Commerçant / Artisan',
  'Profession libérale / Indépendant',
  'Salarié',
  'Étudiant / Particulier',
  'Autre',
];

export const AccountEntryGate: React.FC<AccountEntryGateProps> = ({
  onAuthSuccess,
  initialPendingUser = null,
}) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'role_google' | 'profile' | 'investor_update'>('role_google');
  const [selectedRole, setSelectedRole] = useState<'investisseur' | 'demandeur'>('investisseur');
  const [pendingFbUser, setPendingFbUser] = useState<FirebaseAuthUser | null>(null);
  const [existingProfile, setExistingProfile] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationality, setNationality] = useState<string>('Malagasy');
  const [customNationality, setCustomNationality] = useState('');
  const [country, setCountry] = useState<string>('Madagascar');
  const [customCountry, setCustomCountry] = useState('');
  const [city, setCity] = useState('Antananarivo');
  const [postalCode, setPostalCode] = useState('101');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('Investisseur / Prêteur privé');
  const [experienceYears, setExperienceYears] = useState<string>('');
  const [bioSummary, setBioSummary] = useState('');
  const [reasonForJoining, setReasonForJoining] = useState(
    'Investir des capitaux et financer des dossiers'
  );

  // Investor contact & consent fields
  const [investorContactEmail, setInvestorContactEmail] = useState('');
  const [investorType, setInvestorType] = useState<string>(INVESTOR_TYPES[0]);
  const [investorFocus, setInvestorFocus] = useState('');
  const [investorTicketRange, setInvestorTicketRange] = useState('1 000 € - 25 000 €');
  const [investorPreferredZones, setInvestorPreferredZones] = useState('Antananarivo, Tout Madagascar');
  const [investorPreferredStructures, setInvestorPreferredStructures] = useState<string>(
    INVESTOR_STRUCTURES[4]
  );
  const [investorBio, setInvestorBio] = useState('');
  const [investorDirectoryConsent, setInvestorDirectoryConsent] = useState<boolean>(false);

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [canOfferRedirectFallback, setCanOfferRedirectFallback] = useState(false);

  const handleSelectRole = useCallback((nextRole: 'demandeur' | 'investisseur') => {
    setSelectedRole(nextRole);
    setError(null);
    if (nextRole === 'investisseur') {
      setReasonForJoining('Investir des capitaux et financer des dossiers');
      setProfession('Investisseur / Prêteur privé');
    } else {
      setReasonForJoining('Trouver un investissement pour mon projet');
      setProfession('Entrepreneur / Dirigeant');
    }
  }, []);

  const populateFormFromExisting = useCallback(
    (existing: User, fbUser: FirebaseAuthUser | null) => {
      setPhone(existing.phone || '');
      const nat = existing.nationality || 'Malagasy';
      if ((NATIONALITIES as readonly string[]).includes(nat)) {
        setNationality(nat);
        setCustomNationality('');
      } else {
        setNationality('Autre nationalité');
        setCustomNationality(nat);
      }
      const ctry = existing.country || 'Madagascar';
      if ((COUNTRIES as readonly string[]).includes(ctry)) {
        setCountry(ctry);
        setCustomCountry('');
      } else {
        setCountry('Autre pays');
        setCustomCountry(ctry);
      }
      setCity(existing.city || 'Antananarivo');
      setProfession(existing.profession || 'Investisseur / Prêteur privé');
      setExperienceYears(
        typeof existing.experienceYears === 'number' ? String(existing.experienceYears) : ''
      );
      setBioSummary(existing.bioSummary || '');
      setInvestorContactEmail(
        existing.investorContactEmail || existing.email || fbUser?.email || ''
      );
      setInvestorType(existing.investorType || INVESTOR_TYPES[0]);
      setInvestorFocus(existing.investorFocus || '');
      setInvestorTicketRange(existing.investorTicketRange || '1 000 € - 25 000 €');
      setInvestorPreferredZones(
        existing.investorPreferredZones || 'Antananarivo, Tout Madagascar'
      );
      setInvestorPreferredStructures(
        existing.investorPreferredStructures || INVESTOR_STRUCTURES[4]
      );
      setInvestorBio(existing.investorBio || '');
      setInvestorDirectoryConsent(Boolean(existing.investorDirectoryConsent));
    },
    []
  );

  const hydrateAuthenticatedUser = useCallback(
    async (fbUser: FirebaseAuthUser, chosenRole: 'demandeur' | 'investisseur') => {
      let existing: User | null = null;
      try {
        existing = await fetchUserProfile(fbUser.uid);
      } catch (profileErr) {
        console.warn('Initial Firestore profile read failed, retrying once:', profileErr);
        try {
          await new Promise((resolve) => setTimeout(resolve, 350));
          existing = await fetchUserProfile(fbUser.uid);
        } catch (retryErr) {
          console.warn('Retry Firestore profile read failed:', retryErr);
          existing = null;
        }
      }

      if (existing) {
        if (
          chosenRole === 'investisseur' &&
          (existing.role !== 'investisseur' || !existing.investorConsentAt)
        ) {
          setExistingProfile(existing);
          setPendingFbUser(fbUser);
          populateFormFromExisting(existing, fbUser);
          setStep('investor_update');
          return;
        }

        if (existing.role !== chosenRole) {
          try {
            const switched = await updateUserInvestorProfileInFirestore(existing, {
              role: chosenRole,
              investorDirectoryConsent:
                chosenRole === 'investisseur'
                  ? Boolean(existing.investorDirectoryConsent)
                  : false,
            });
            onAuthSuccess(applyOwnerGoldStatus(switched), false);
            return;
          } catch (switchErr) {
            console.warn('Role switch at sign-in failed, using local fallback:', switchErr);
            onAuthSuccess(
              applyOwnerGoldStatus({
                ...existing,
                role: chosenRole,
              }),
              false
            );
            return;
          }
        }

        onAuthSuccess(applyOwnerGoldStatus(existing), false);
        return;
      }

      const displayParts = (fbUser.displayName || '').trim().split(/\s+/);
      setFirstName(displayParts[0] || '');
      setLastName(displayParts.slice(1).join(' ') || '');
      setInvestorContactEmail(fbUser.email || '');
      setPendingFbUser(fbUser);
      setStep('profile');
    },
    [onAuthSuccess, populateFormFromExisting]
  );

  // Resume profile setup if redirected back or signed-in without profile yet
  useEffect(() => {
    if (initialPendingUser && step === 'role_google') {
      const displayParts = (initialPendingUser.displayName || '').trim().split(/\s+/);
      setFirstName(displayParts[0] || '');
      setLastName(displayParts.slice(1).join(' ') || '');
      setInvestorContactEmail(initialPendingUser.email || '');
      setPendingFbUser(initialPendingUser);
      setStep('profile');
    }
  }, [initialPendingUser, step]);

  // Handle Google redirect sign-in result if popup fallback used redirect
  useEffect(() => {
    let cancelled = false;
    getRedirectResult(auth, browserPopupRedirectResolver)
      .then(async (res) => {
        if (cancelled || !res?.user) return;
        const storedRole = sessionStorage.getItem('solvapact_entry_role');
        const resolvedRole: 'investisseur' | 'demandeur' =
          storedRole === 'demandeur' ? 'demandeur' : 'investisseur';
        sessionStorage.removeItem('solvapact_entry_role');
        handleSelectRole(resolvedRole);
        setIsLoading(true);
        try {
          await hydrateAuthenticatedUser(res.user, resolvedRole);
        } finally {
          if (!cancelled) setIsLoading(false);
        }
      })
      .catch((redirectErr) => {
        if (!cancelled) {
          console.warn('Redirect sign-in check:', redirectErr);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [handleSelectRole, hydrateAuthenticatedUser]);

  const isTopWindow = () => {
    try {
      return window.self === window.top;
    } catch {
      return false;
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setCanOfferRedirectFallback(false);
    setIsLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
      await hydrateAuthenticatedUser(cred.user, selectedRole);
    } catch (err: any) {
      console.error('Google Sign-In failed:', err);
      const code = typeof err?.code === 'string' ? err.code : '';
      const host = typeof window !== 'undefined' ? window.location.hostname : '';

      if (code === 'auth/popup-closed-by-user') {
        setError('Fenêtre Google fermée avant la fin. Cliquez à nouveau pour vous connecter.');
      } else if (code === 'auth/cancelled-popup-request') {
        if (auth.currentUser) {
          await hydrateAuthenticatedUser(auth.currentUser, selectedRole);
          return;
        }
        setError('Une autre fenêtre de connexion Google était déjà ouverte. Réessayez.');
      } else if (code === 'auth/popup-blocked') {
        const top = isTopWindow();
        setCanOfferRedirectFallback(top);
        setError(
          top
            ? 'Votre navigateur a bloqué la fenêtre Google. Autorisez les popups ou utilisez la redirection ci-dessous.'
            : 'Votre navigateur a bloqué la fenêtre Google. Autorisez les popups pour ce site puis réessayez.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          `Ce domaine (${host || 'actuel'}) n'est pas encore autorisé dans Firebase Authentication (Authorized domains).`
        );
      } else if (code === 'auth/operation-not-allowed') {
        setError(
          "Le fournisseur Google Sign-In n'est pas activé sur ce projet Firebase."
        );
      } else if (code === 'auth/web-storage-unsupported') {
        const top = isTopWindow();
        setCanOfferRedirectFallback(top);
        setError(
          'Les cookies tiers / le stockage navigateur bloquent la fenêtre Google. Activez les cookies pour ce site ou ouvrez l’application dans un onglet dédié.'
        );
      } else if (code === 'auth/network-request-failed') {
        setError(
          'Erreur réseau lors de la connexion Google. Vérifiez votre connexion Internet puis réessayez.'
        );
      } else {
        setCanOfferRedirectFallback(isTopWindow());
        setError(
          code
            ? `Connexion Google impossible (${code}). Réessayez ou autorisez les popups/cookies pour ce site.`
            : 'Connexion Google impossible pour le moment. Réessayez dans un instant.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRedirectSignIn = async () => {
    setError(null);
    setIsLoading(true);
    try {
      sessionStorage.setItem('solvapact_entry_role', selectedRole);
      await signInWithRedirect(auth, googleProvider, browserPopupRedirectResolver);
    } catch (err: any) {
      console.error('Google redirect failed:', err);
      const code = typeof err?.code === 'string' ? err.code : '';
      setError(
        code
          ? `Redirection Google impossible (${code}). Autorisez les popups pour ce site.`
          : 'Redirection Google impossible pour le moment.'
      );
      setIsLoading(false);
    }
  };

  const handleResetPendingAccount = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setPendingFbUser(null);
    setExistingProfile(null);
    setError(null);
    setStep('role_google');
  };

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!pendingFbUser) {
      setStep('role_google');
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setError('Veuillez renseigner votre prénom et votre nom.');
      return;
    }
    if (!city.trim()) {
      setError('Veuillez renseigner votre ville (ex: Antananarivo, Toamasina...).');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setError('Veuillez indiquer un numéro de téléphone valide (ex: +261 34 12 345 67).');
      return;
    }
    if (
      selectedRole === 'investisseur' &&
      investorDirectoryConsent &&
      (!investorContactEmail.trim() || !investorContactEmail.includes('@'))
    ) {
      setError(
        "Pour apparaître dans la liste des investisseurs, veuillez renseigner un e-mail de contact valide."
      );
      return;
    }
    if (!acceptedTerms) {
      setError(
        "Veuillez accepter les Conditions d'Utilisation pour accéder à votre espace SolvaPact."
      );
      return;
    }

    const resolvedNationality =
      nationality === 'Autre nationalité' && customNationality.trim()
        ? customNationality.trim()
        : nationality;
    const resolvedCountry =
      country === 'Autre pays' && customCountry.trim() ? customCountry.trim() : country;
    const parsedExp =
      experienceYears.trim() !== '' && Number.isFinite(Number(experienceYears))
        ? Math.min(80, Math.max(0, Math.round(Number(experienceYears))))
        : undefined;

    setIsLoading(true);
    try {
      const createdUser = await createOrSyncUserProfile(pendingFbUser, {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        name: `${firstName.trim()} ${lastName.trim()}`,
        phone: phone.trim(),
        nationality: resolvedNationality,
        country: resolvedCountry,
        city: city.trim(),
        postalCode: postalCode.trim() || undefined,
        profession,
        experienceYears: parsedExp,
        bioSummary: bioSummary.trim() || undefined,
        role: selectedRole,
        reasonForJoining,
        acceptedTermsAt: new Date().toLocaleDateString('fr-FR'),
        investorDirectoryConsent:
          selectedRole === 'investisseur' ? investorDirectoryConsent : false,
        investorContactEmail:
          selectedRole === 'investisseur'
            ? investorContactEmail.trim() || pendingFbUser.email || ''
            : undefined,
        investorType: selectedRole === 'investisseur' ? investorType : undefined,
        investorFocus:
          selectedRole === 'investisseur' ? investorFocus.trim() || undefined : undefined,
        investorTicketRange:
          selectedRole === 'investisseur' ? investorTicketRange.trim() || undefined : undefined,
        investorPreferredZones:
          selectedRole === 'investisseur'
            ? investorPreferredZones.trim() || undefined
            : undefined,
        investorPreferredStructures:
          selectedRole === 'investisseur' ? investorPreferredStructures : undefined,
        investorBio: selectedRole === 'investisseur' ? investorBio.trim() || undefined : undefined,
        investorConsentAt:
          selectedRole === 'investisseur' ? new Date().toLocaleDateString('fr-FR') : undefined,
      });
      onAuthSuccess(applyOwnerGoldStatus(createdUser), true);
    } catch (err) {
      console.error('Profile creation error:', err);
      setError("Impossible d'enregistrer votre profil. Vérifiez votre connexion et réessayez.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveExistingInvestorStep = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!existingProfile) {
      setStep('role_google');
      return;
    }

    if (
      investorDirectoryConsent &&
      (!investorContactEmail.trim() || !investorContactEmail.includes('@'))
    ) {
      setError(
        "Pour figurer dans la liste des investisseurs, indiquez un e-mail de contact valide (ou sélectionnez « Non, je refuse »)."
      );
      return;
    }

    const resolvedNationality =
      nationality === 'Autre nationalité' && customNationality.trim()
        ? customNationality.trim()
        : nationality;
    const resolvedCountry =
      country === 'Autre pays' && customCountry.trim() ? customCountry.trim() : country;
    const parsedExp =
      experienceYears.trim() !== '' && Number.isFinite(Number(experienceYears))
        ? Math.min(80, Math.max(0, Math.round(Number(experienceYears))))
        : existingProfile.experienceYears;

    setIsLoading(true);
    try {
      const updated = await updateUserInvestorProfileInFirestore(existingProfile, {
        role: 'investisseur',
        phone: phone.trim() || existingProfile.phone,
        nationality: resolvedNationality,
        country: resolvedCountry,
        city: city.trim() || existingProfile.city,
        profession,
        experienceYears: parsedExp,
        bioSummary: bioSummary.trim() || existingProfile.bioSummary,
        investorDirectoryConsent,
        investorContactEmail: investorContactEmail.trim() || existingProfile.email,
        investorType,
        investorFocus: investorFocus.trim() || undefined,
        investorTicketRange: investorTicketRange.trim() || undefined,
        investorPreferredZones: investorPreferredZones.trim() || undefined,
        investorPreferredStructures,
        investorBio: investorBio.trim() || undefined,
      });
      onAuthSuccess(applyOwnerGoldStatus(updated), false);
    } catch (err) {
      console.error('Investor profile update error:', err);
      setError("Impossible de mettre à jour votre statut investisseur. Réessayez.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderInvestorFieldsAndConsent = () => (
    <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3.5">
      <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900">
        <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
        <span>Profil Investisseur, Critères &amp; Lettre de consentement</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            E-mail de contact {investorDirectoryConsent ? '*' : '(optionnel si refus)'}
          </label>
          <div className="relative">
            <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              placeholder="investisseur@exemple.com"
              value={investorContactEmail}
              onChange={(e) => setInvestorContactEmail(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Type d&apos;investisseur
          </label>
          <select
            value={investorType}
            onChange={(e) => setInvestorType(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {INVESTOR_TYPES.map((it) => (
              <option key={it} value={it}>
                {it}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Secteurs recherchés
          </label>
          <input
            type="text"
            placeholder="Ex: Commerce, Agriculture, Tech..."
            value={investorFocus}
            onChange={(e) => setInvestorFocus(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Enveloppe indicative
          </label>
          <input
            type="text"
            placeholder="Ex: 1 000 € - 25 000 €"
            value={investorTicketRange}
            onChange={(e) => setInvestorTicketRange(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Zones / Villes ciblées
          </label>
          <input
            type="text"
            placeholder="Ex: Antananarivo, Toamasina..."
            value={investorPreferredZones}
            onChange={(e) => setInvestorPreferredZones(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Mode de financement préféré
          </label>
          <select
            value={investorPreferredStructures}
            onChange={(e) => setInvestorPreferredStructures(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {INVESTOR_STRUCTURES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <FileSignature className="w-4 h-4 text-orange-600 shrink-0" />
          <span>Lettre de consentement — Liste « Prendre contact »</span>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          Acceptez pour recevoir directement des dossiers de demandeurs et afficher votre fiche dans « Prendre contact », ou refusez pour naviguer confidentiellement et voir tous les projets.
        </p>

        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => setInvestorDirectoryConsent(true)}
            className={`p-2.5 rounded-xl border text-left text-xs flex items-start gap-2.5 transition-all cursor-pointer ${
              investorDirectoryConsent
                ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-700'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
            }`}
          >
            {investorDirectoryConsent ? (
              <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            ) : (
              <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            )}
            <span>Oui, j&apos;accepte de recevoir des dossiers et d&apos;apparaître dans l&apos;annuaire.</span>
          </button>

          <button
            type="button"
            onClick={() => setInvestorDirectoryConsent(false)}
            className={`p-2.5 rounded-xl border text-left text-xs flex items-start gap-2.5 transition-all cursor-pointer ${
              !investorDirectoryConsent
                ? 'border-slate-900 bg-slate-100 text-slate-900 font-semibold'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            {!investorDirectoryConsent ? (
              <CheckSquare className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
            ) : (
              <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            )}
            <span>Non, je refuse pour le moment : accéder simplement aux projets en privé.</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden min-h-screen ${MADAGASCAR_SECTION_BG.auth} text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950`}
    >
      <MadagascarBackdropEffect variant="auth" />

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-900/75 backdrop-blur-md px-4 sm:px-8 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 opacity-90 select-none">
          <svg
            viewBox="0 0 120 120"
            className="w-10 h-10 shrink-0"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="solvaEntryLogoGrad"
                x1="16"
                y1="16"
                x2="104"
                y2="104"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#fde68a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M34 52 C24 38, 30 18, 56 18 L92 18 L66 44"
              stroke="url(#solvaEntryLogoGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M86 68 C96 82, 90 102, 64 102 L28 102 L54 76"
              stroke="url(#solvaEntryLogoGrad)"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42 56 L55 43 C58 40, 63 40, 66 43 L80 57 C83 60, 83 65, 80 68 L74 74"
              stroke="url(#solvaEntryLogoGrad)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M34 52 L48 66 M48 66 L55 59 M54 72 L61 65 M60 78 L67 71 M66 84 L74 74"
              stroke="url(#solvaEntryLogoGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-white block leading-tight">
              SolvaPact <span className="text-orange-400">Madagascar</span>
            </span>
            <span className="text-[10px] text-slate-400">{t.authGate.headerSub}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-emerald-400 hidden sm:flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.authGate.freeAccessBadge}</span>
          </span>
          <LanguageSwitcher dark />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Platform Presentation & Compact Visual */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {t.authGate.eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                {t.hero.headline}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">{t.hero.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
                  <Search className="w-4 h-4" />
                  <span>{t.authGate.investorCardBadge}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Consultez tous les dossiers financements à Madagascar, filtrez par secteur ou montant, et négociez directement sans intermédiaire bancaire.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-950/40 border border-orange-500/30 space-y-2">
                <div className="flex items-center gap-2 text-orange-300 font-bold text-xs">
                  <FolderPlus className="w-4 h-4" />
                  <span>{t.authGate.applicantCardBadge}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Déposez votre dossier avec SolvaSolution IA, convertissez en Euro / Ariary et transmettez votre projet aux investisseurs.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-orange-400/25 shadow-2xl max-w-[420px]">
              <img
                src={baobabHeroImage}
                alt="Baobabs de Madagascar au coucher du soleil"
                className="w-full h-auto block"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right: Login & Role Orientation Gate Card */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
              <div className="p-5 bg-slate-950 text-white flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold text-orange-400 uppercase tracking-wider mb-0.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>SolvaPact Madagascar · Connexion</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-white">
                    {step === 'role_google'
                      ? t.authGate.chooseRoleTitle
                      : step === 'investor_update'
                      ? 'Compléter votre profil Investisseur'
                      : 'Finalisez votre profil membre'}
                  </h2>
                </div>
                {step !== 'role_google' && (
                  <button
                    type="button"
                    onClick={handleResetPendingAccount}
                    title="Changer de compte Google"
                    className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Retour</span>
                  </button>
                )}
              </div>
              <div className="h-1 w-full flex">
                <span className="w-1/3 bg-white" />
                <span className="w-1/3 bg-[#FC3D32]" />
                <span className="w-1/3 bg-[#007E3A]" />
              </div>

              {step === 'role_google' ? (
                <div className="p-6 sm:p-8 space-y-6">
                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium space-y-2">
                      <p>{error}</p>
                      {canOfferRedirectFallback && (
                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={handleGoogleRedirectSignIn}
                          className="px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          Se connecter via redirection Google
                        </button>
                      )}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.authGate.chooseRoleSubtitle}
                  </p>

                  {/* Two Dedicated Role Orientation Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleSelectRole('investisseur')}
                      className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        selectedRole === 'investisseur'
                          ? 'border-emerald-700 bg-emerald-50/90 ring-2 ring-emerald-700/20 shadow-md'
                          : 'border-slate-200 bg-slate-50 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        {selectedRole === 'investisseur' ? (
                          <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-300 shrink-0" />
                        )}
                      </div>
                      <div>
                        <span className="text-sm font-extrabold text-slate-900 block">
                          {t.authGate.investorCardTitle}
                        </span>
                        <span className="text-[11px] text-slate-600 leading-snug block mt-1">
                          {t.authGate.investorCardDesc}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                        <Search className="w-3.5 h-3.5" />
                        <span>{t.authGate.investorCardBadge}</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectRole('demandeur')}
                      className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        selectedRole === 'demandeur'
                          ? 'border-orange-600 bg-orange-50/90 ring-2 ring-orange-600/20 shadow-md'
                          : 'border-slate-200 bg-slate-50 hover:border-orange-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0">
                          <FolderPlus className="w-5 h-5" />
                        </div>
                        {selectedRole === 'demandeur' ? (
                          <CheckSquare className="w-5 h-5 text-orange-600 shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-300 shrink-0" />
                        )}
                      </div>
                      <div>
                        <span className="text-sm font-extrabold text-slate-900 block">
                          {t.authGate.applicantCardTitle}
                        </span>
                        <span className="text-[11px] text-slate-600 leading-snug block mt-1">
                          {t.authGate.applicantCardDesc}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-orange-700">
                        <FolderPlus className="w-3.5 h-3.5" />
                        <span>{t.authGate.applicantCardBadge}</span>
                      </span>
                    </button>
                  </div>

                  {/* Primary Google Login Button */}
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleGoogleSignIn}
                    className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-3 transition-colors shadow-lg cursor-pointer disabled:opacity-60 ${
                      selectedRole === 'investisseur'
                        ? 'bg-emerald-700 hover:bg-emerald-600'
                        : 'bg-orange-600 hover:bg-orange-500'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Connexion Google sécurisée en cours...</span>
                      </>
                    ) : (
                      <>
                        <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#EA4335"
                              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                            />
                          </svg>
                        </span>
                        <span>
                          {selectedRole === 'investisseur'
                            ? t.authGate.googleContinueInvestor
                            : t.authGate.googleContinueApplicant}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-600 text-center">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <strong className="block text-slate-900">100 % Gratuit</strong>
                      <span>Accès immédiat</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <strong className="block text-emerald-700">Pages dédiées</strong>
                      <span>Investisseur / Demandeur</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <strong className="block text-orange-700">Accord direct</strong>
                      <span>Hors banque</span>
                    </div>
                  </div>
                </div>
              ) : step === 'investor_update' ? (
                <form
                  onSubmit={handleSaveExistingInvestorStep}
                  className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
                >
                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      {error}
                    </div>
                  )}

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Compte validé : <strong>{existingProfile?.name}</strong> (Espace Investisseur)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Nationalité *
                      </label>
                      <select
                        value={nationality}
                        onChange={(e) => setNationality(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        {NATIONALITIES.map((nat) => (
                          <option key={nat} value={nat}>
                            {nat}
                          </option>
                        ))}
                      </select>
                      {nationality === 'Autre nationalité' && (
                        <input
                          type="text"
                          placeholder="Précisez votre nationalité"
                          value={customNationality}
                          onChange={(e) => setCustomNationality(e.target.value)}
                          className="mt-1.5 w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Pays de résidence *
                      </label>
                      <select
                        value={country}
                        onChange={(e) => {
                          const next = e.target.value;
                          setCountry(next);
                          if (next === 'Madagascar' && !city) setCity('Antananarivo');
                        }}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      {country === 'Autre pays' && (
                        <input
                          type="text"
                          placeholder="Précisez votre pays"
                          value={customCountry}
                          onChange={(e) => setCustomCountry(e.target.value)}
                          className="mt-1.5 w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Ville *
                      </label>
                      <input
                        type="text"
                        list="entry-cities-list"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Téléphone / WhatsApp / MVola
                      </label>
                      <input
                        type="tel"
                        placeholder="+261 34 12 345 67"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  {renderInvestorFieldsAndConsent()}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Enregistrement...</span>
                      </>
                    ) : (
                      <>
                        <span>Accéder à mon Espace Investisseur</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleCompleteProfile}
                  className="p-6 space-y-4 max-h-[75vh] overflow-y-auto"
                >
                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      {error}
                    </div>
                  )}

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 min-w-0 truncate">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="truncate">
                        Google validé : <strong>{pendingFbUser?.email}</strong>
                      </span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        selectedRole === 'investisseur'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-orange-600 text-white'
                      }`}
                    >
                      {selectedRole === 'investisseur' ? 'Investisseur' : 'Demandeur'}
                    </span>
                  </div>

                  {/* Role quick switch inside profile step */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectRole('investisseur')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                        selectedRole === 'investisseur'
                          ? 'border-emerald-700 bg-emerald-50/80 text-slate-900 ring-1 ring-emerald-700'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {selectedRole === 'investisseur' ? (
                        <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className="text-xs font-bold">Investisseur</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectRole('demandeur')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                        selectedRole === 'demandeur'
                          ? 'border-orange-600 bg-orange-50/70 text-slate-900 ring-1 ring-orange-600'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {selectedRole === 'demandeur' ? (
                        <CheckSquare className="w-4 h-4 text-orange-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span className="text-xs font-bold">Demandeur</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Rindra"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Nom *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Rakotoarisoa"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Téléphone (MVola / Orange / Airtel / Tél) *
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          placeholder="+261 34 12 345 67"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Profession *
                      </label>
                      <div className="relative">
                        <Briefcase className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <select
                          value={profession}
                          onChange={(e) => setProfession(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          {PROFESSIONS.map((prof) => (
                            <option key={prof} value={prof}>
                              {prof}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Nationalité *
                      </label>
                      <div className="relative">
                        <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <select
                          value={nationality}
                          onChange={(e) => setNationality(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                        >
                          {NATIONALITIES.map((nat) => (
                            <option key={nat} value={nat}>
                              {nat}
                            </option>
                          ))}
                        </select>
                      </div>
                      {nationality === 'Autre nationalité' && (
                        <input
                          type="text"
                          placeholder="Précisez votre nationalité"
                          value={customNationality}
                          onChange={(e) => setCustomNationality(e.target.value)}
                          className="mt-1.5 w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Pays de résidence *
                      </label>
                      <div className="relative">
                        <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <select
                          value={country}
                          onChange={(e) => {
                            const next = e.target.value;
                            setCountry(next);
                            if (next === 'Madagascar' && !city) setCity('Antananarivo');
                          }}
                          className="w-full pl-8 pr-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      {country === 'Autre pays' && (
                        <input
                          type="text"
                          placeholder="Précisez votre pays"
                          value={customCountry}
                          onChange={(e) => setCustomCountry(e.target.value)}
                          className="mt-1.5 w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Ville de résidence *
                      </label>
                      <div className="relative">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          list="entry-cities-list"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Code Postal
                      </label>
                      <input
                        type="text"
                        placeholder="101"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                  </div>

                  {selectedRole === 'investisseur' && renderInvestorFieldsAndConsent()}

                  <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-orange-50/40 text-[11px] text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-orange-600"
                    />
                    <span className="leading-relaxed">
                      <strong>J&apos;accepte les Conditions d&apos;Utilisation :</strong> mes coordonnées ne sont partagées que selon mes choix (négociations de dossiers ou annuaire investisseurs si j&apos;ai signé le consentement).
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3 text-xs font-bold text-white rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-60 ${
                      selectedRole === 'investisseur'
                        ? 'bg-emerald-700 hover:bg-emerald-600'
                        : 'bg-orange-600 hover:bg-orange-500'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Enregistrement...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {selectedRole === 'investisseur'
                            ? 'Ouvrir mon Espace Investisseur'
                            : 'Ouvrir mon Espace Demandeur'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}

              <datalist id="entry-cities-list">
                {MADAGASCAR_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-900/50 backdrop-blur-sm py-4 text-xs text-slate-400 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
          <p>
            © {new Date().getFullYear()} SolvaPact Madagascar · Actes sous seing privé conformes aux articles 1892 &amp; 2044 du Code Civil.
          </p>
          <p>Contact : solvapact.vercel.app@gmail.com</p>
        </div>
      </footer>
    </div>
  );
};
