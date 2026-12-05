import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'fr' | 'en' | 'mg';

const STORAGE_KEY = 'solvapact_language_v1';

export interface Translations {
  languageName: string;
  header: {
    discover: string;
    publication: string;
    investments: string;
    investmentsShort: string;
    otherTopics: string;
    otherTopicsShort: string;
    connect: string;
    simulator: string;
    myDossiers: string;
    loyaltyShort: string;
    myProfile: string;
    dailyReport: string;
    reportShort: string;
    helpAi: string;
    signIn: string;
    logout: string;
    loyaltyAccount: string;
    depositDossier: string;
    investorRole: string;
    applicantRole: string;
    investorSpace: string;
    investorDeals: string;
    applicantSpace: string;
    profileTooltip: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    tagline: string;
    subline1: string;
    subline2: string;
    subline3: string;
    headline: string;
    description: string;
    depositBtn: string;
    connectBtn: string;
    exploreBtn: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    captionLeft: string;
    captionRight: string;
    fallbackDesc: string;
  };
  market: {
    investTitle: string;
    investSubtitle: string;
    otherTitle: string;
    otherSubtitle: string;
    depositBtn: string;
    statusAgreement: string;
    statusNegotiation: string;
    statusOpen: string;
    confirm: string;
    cancel: string;
    months: string;
    seeBtn: string;
    negotiateBtn: string;
    emptyPrefix: string;
    emptySuffix: string;
    emptyHint: string;
  };
  hub: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    createDossierTitle: string;
    createDossierSub: string;
    connectTitle: string;
    connectSub: string;
    openSimulator: string;
    askSolva: string;
    converterEyebrow: string;
    converterTitle: string;
    euroLabel: string;
    ariaryLabel: string;
    indicativeRate: string;
    depositAmountPrefix: string;
    applyToSimulator: string;
  };
  card: {
    typeInvest: string;
    typeOther: string;
    diamondPriorityBanner: string;
    confirm: string;
    cancel: string;
    amount: string;
    sharesSold: string;
    revShare: string;
    rateAndShares: string;
    proposedRate: string;
    equityEntry: string;
    overMonthsPrefix: string;
    monthsUnit: string;
    counterpart: string;
    maxMonthly: string;
    dividendsShares: string;
    byRevenue: string;
    perMonthDeclared: string;
    negotiable: string;
    mixed: string;
    guaranteeLabel: string;
    scorePrefix: string;
    verifiedCompany: string;
    pieceSingular: string;
    piecePlural: string;
    markAccepted: string;
    seePage: string;
    negotiate: string;
    stripAgreement: string;
    stripNegotiation: string;
    stripOpenInvest: string;
    stripOpenOther: string;
  };
  catalog: {
    eyebrowInvest: string;
    eyebrowOther: string;
    titleInvest: string;
    titleOther: string;
    subtitlePrep: string;
    subtitleDirect: string;
    subtitleTransfers: string;
    depositInTab: string;
    investLabel: string;
    otherLabel: string;
    newDossierLabel: string;
    tabInvestBtn: string;
    tabOtherBtn: string;
    allBtn: string;
    searchPlaceholder: string;
    allSectors: string;
    allStatuses: string;
    openStatus: string;
    negotiationStatus: string;
    agreementStatus: string;
    allAmounts: string;
    under5k: string;
    between5k20k: string;
    over20k: string;
    sortRecent: string;
    sortAsc: string;
    sortDesc: string;
    dossierShownSingular: string;
    dossierShownPlural: string;
    resetFilters: string;
    eyebrowPublication: string;
    titlePublication: string;
    depositPublicationBtn: string;
    guidedPublicationBtn: string;
    emptyPublicationTitle: string;
    emptyTitlePrefix: string;
    emptyDesc: string;
    emptyBtn: string;
  };
  myDossiers: {
    title: string;
    subtitle: string;
    deleteMineQuestion: string;
    yes: string;
    no: string;
    clearAll: string;
    newDossier: string;
    liveInvestorsPrefix: string;
    activeChannel: string;
    updatedOn: string;
    contactShared: string;
    replyBtn: string;
    emptyAuthTitle: string;
    emptyGuestTitle: string;
    emptyAuthDescPrefix: string;
    emptyAuthDescSuffix: string;
    emptyGuestDesc: string;
    googleLoginBtn: string;
  };
  footer: {
    newsTitle: string;
    newsDesc: string;
    discoverLink: string;
    helpLink: string;
    directDeal: string;
    paymentChannels: string;
    publicationPricePrefix: string;
  };
  discovery: {
    badgeOnboarding: string;
    badgeStandard: string;
    badgeStandardInvestor: string;
    badgeStandardApplicant: string;
    heroTrust1Title: string;
    heroTrust1Desc: string;
    heroTrust2Title: string;
    heroTrust2Desc: string;
    heroTrust3Title: string;
    heroTrust3Desc: string;
    accessDossiersBtn: string;
    accessInvestorSpaceBtn: string;
    accessApplicantSpaceBtn: string;
    investorDealsBtn: string;
    investorProfileBtn: string;
    prepFreeBtn: string;
    contactInvestorsBtn: string;
    sec1Eyebrow: string;
    sec1Title: string;
    sec2Eyebrow: string;
    sec2Title: string;
    openLoyaltyBtn: string;
    enterSiteBtn: string;
  };
  help: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    greetingNamedPrefix: string;
    greetingNamedSuffix: string;
    greetingAnon: string;
    starterQuestions: string[];
    userLabel: string;
    aiLabel: string;
    thinking: string;
    inputPlaceholder: string;
    askBtn: string;
    guidedHint: string;
    guidedBtn: string;
    humanTitle: string;
    humanSubtitle: string;
    copyBtn: string;
    copiedBtn: string;
    sendBtn: string;
    faqTitle: string;
  };
  connectView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    myCardVisible: string;
    becomeVisible: string;
    signInBtn: string;
    gateTitle: string;
    gateDesc: string;
    gateBtn: string;
    inboxTitle: string;
    inboxSubtitle: string;
    consentActive: string;
    signConsentBtn: string;
    searchPlaceholder: string;
    visibleCountSingular: string;
    visibleCountPlural: string;
    allCities: string;
    youTag: string;
  };
  authGate: {
    headerSub: string;
    freeAccessBadge: string;
    eyebrow: string;
    headline: string;
    intro: string;
    registerTab: string;
    loginTab: string;
    chooseRoleTitle: string;
    chooseRoleSubtitle: string;
    investorCardTitle: string;
    investorCardDesc: string;
    investorCardBadge: string;
    applicantCardTitle: string;
    applicantCardDesc: string;
    applicantCardBadge: string;
    googleContinueInvestor: string;
    googleContinueApplicant: string;
  };
}

const TRANSLATIONS: Record<AppLanguage, Translations> = {
  fr: {
    languageName: 'Français',
    header: {
      discover: 'Découvrir',
      publication: 'Publication',
      investments: 'Investissements',
      investmentsShort: 'Invest.',
      otherTopics: 'Autres sujets',
      otherTopicsShort: 'Autres',
      connect: 'Prendre contact',
      simulator: 'Simulateur',
      myDossiers: 'Mes dossiers',
      loyaltyShort: 'Fidélité',
      myProfile: 'Mon profil',
      dailyReport: 'Bilan jour',
      reportShort: 'Bilan',
      helpAi: 'Aide & IA',
      signIn: 'Connexion',
      logout: 'Déconnexion',
      loyaltyAccount: 'Compte Fidélité',
      depositDossier: 'Déposer un dossier',
      investorRole: 'Investisseur',
      applicantRole: 'Demandeur',
      investorSpace: 'Espace Investisseur',
      investorDeals: 'Dossiers reçus & Suivi',
      applicantSpace: 'Espace Demandeur',
      profileTooltip: 'Modifier mon statut (Demandeur / Investisseur) et ma lettre de consentement',
      switchLanguage: 'Changer de langue',
    },
    hero: {
      eyebrow: 'SolvaPact Madagascar & Diaspora',
      tagline: 'La rencontre directe entre vos projets à Madagascar et ceux qui peuvent agir.',
      subline1: 'Investissements, Parts Sociales & Prêts P2P',
      subline2: 'Autres sujets & Projets',
      subline3: 'Accord direct entre vous',
      headline: 'Trouvez un investisseur pour financer vos projets à Madagascar.',
      description:
        "SolvaPact propulse vos projets à Madagascar sans passer par la case banque. Nous connectons directement les entrepreneurs et les investisseurs sur une plateforme 100 % sécurisée. Obtenez un financement rapide, transparent et à coût réduit pour concrétiser vos idées dès aujourd'hui.",
      depositBtn: 'Déposer un dossier',
      connectBtn: 'Prendre contact (Investisseurs)',
      exploreBtn: 'Explorer les dossiers',
      stat1Label: 'Demandes présentées',
      stat2Value: '100 % net',
      stat2Label: 'Accord privé · Transfert direct',
      stat3Value: 'Contrats privés',
      stat3Label: 'Accords privés & pièces vérifiées',
      captionLeft: 'Réseau Madagascar',
      captionRight: '100 % net entre les parties',
      fallbackDesc:
        'Mise en relation directe entre porteurs de projets et investisseurs à Madagascar et dans la diaspora.',
    },
    market: {
      investTitle: 'Investissements',
      investSubtitle: 'Projets, capital (%), matériel & financements',
      otherTitle: 'Autres sujets',
      otherSubtitle: 'Solidarité, besoins divers & accompagnements',
      depositBtn: 'Déposer',
      statusAgreement: 'Accord',
      statusNegotiation: 'Négociation',
      statusOpen: 'Ouvert',
      confirm: 'Confirmer',
      cancel: 'Annuler',
      months: 'mois',
      seeBtn: '+ Voir',
      negotiateBtn: 'Négocier',
      emptyPrefix: 'Aucun dossier',
      emptySuffix: 'pour le moment',
      emptyHint: 'Les dossiers publiés défileront directement ici.',
    },
    hub: {
      eyebrow: 'Boîte à outils SolvaPact Madagascar',
      title: 'Passez de l’idée à l’accord direct en toute clarté',
      subtitle:
        'Tout est pensé pour les échanges entre porteurs de projets à Madagascar et investisseurs locaux ou de la diaspora.',
      step1Title: '1. Préparation',
      step1Desc:
        'Création de dossier gratuite par vous-même ou grâce à l’aide de SolvaSolution IA.',
      step2Title: '2. Accord/Relation',
      step2Desc:
        'Négociation faite sur le site grâce à votre dossier et vos coordonnées.',
      step3Title: '3. Finalisation',
      step3Desc:
        'Tout ce qui est question de règlement n’est pas géré par le site, mais peut être négocié dessus.',
      createDossierTitle: 'Créer mon dossier',
      createDossierSub: 'Préparation 100 % gratuite',
      connectTitle: 'Prendre contact',
      connectSub: 'Investisseurs & entrepreneurs',
      openSimulator: 'Ouvrir le simulateur & convertisseur € ↔ Ar',
      askSolva: 'Poser une question à SolvaSolution',
      converterEyebrow: 'Convertisseur Express Madagascar',
      converterTitle: 'Euro (€) ↔ Ariary (Ar) · Sans plafond',
      euroLabel: 'Montant en Euros (€)',
      ariaryLabel: 'Équivalent indicatif en Ariary (Ar)',
      indicativeRate: 'Taux indicatif : 1 € ≈',
      depositAmountPrefix: 'Déposer un dossier de',
      applyToSimulator: 'Appliquer au simulateur',
    },
    card: {
      typeInvest: 'Investissement',
      typeOther: 'Autre sujet',
      diamondPriorityBanner: 'Membre Prestigieux Officiel · Mise en avant prioritaire',
      confirm: 'Confirmer',
      cancel: 'Annuler',
      amount: 'Montant',
      sharesSold: 'Parts cédées',
      revShare: 'Partage revenus',
      rateAndShares: 'Taux + Parts',
      proposedRate: 'Taux proposé',
      equityEntry: 'Entrée au capital',
      overMonthsPrefix: 'sur',
      monthsUnit: 'mois',
      counterpart: 'Contrepartie',
      maxMonthly: 'Mensualité max',
      dividendsShares: 'Dividendes / Parts',
      byRevenue: 'Selon recettes',
      perMonthDeclared: '/ mois déclarée',
      negotiable: 'À débattre',
      mixed: 'Mixte',
      guaranteeLabel: 'Garantie :',
      scorePrefix: 'Score',
      verifiedCompany: 'Société vérifiée',
      pieceSingular: 'pièce',
      piecePlural: 'pièces',
      markAccepted: 'Marquer ce dossier comme accepté',
      seePage: '+ Voir la page',
      negotiate: 'Négocier',
      stripAgreement: 'Accord conclu entre membres',
      stripNegotiation: 'En négociation',
      stripOpenInvest: 'Opportunité ouverte · Accord direct',
      stripOpenOther: 'Dossier ouvert · Accord direct',
    },
    catalog: {
      eyebrowInvest: "Onglet 1 · Demandes d'investissement & Projets Madagascar",
      eyebrowOther: 'Onglet 2 · Autres sujets & Besoins divers',
      titleInvest: "Dossiers d'investissement & financements",
      titleOther: "Dossiers d'autres sujets & accompagnements",
      subtitlePrep: 'Préparation du dossier gratuite · Publication en ligne à',
      subtitleDirect: 'Accord direct 100 % net',
      subtitleTransfers: 'Transferts MVola, Orange Money ou virement entre vous hors site.',
      depositInTab: 'Déposer dans cet onglet',
      investLabel: 'Investissement',
      otherLabel: 'Autre sujet',
      newDossierLabel: 'Nouveau dossier',
      tabInvestBtn: 'Onglet Investissement',
      tabOtherBtn: 'Onglet Autre sujet',
      allBtn: 'Tous',
      searchPlaceholder: 'Filtrer par ville, pays, nationalité, projet ou secteur...',
      allSectors: 'Tous secteurs',
      allStatuses: 'Tous statuts',
      openStatus: 'Ouverts',
      negotiationStatus: 'En négociation',
      agreementStatus: 'Accord conclu',
      allAmounts: 'Tous montants',
      under5k: '< 5 000 € (~25M Ar)',
      between5k20k: '5 000 € à 20 000 €',
      over20k: '> 20 000 € (~99M Ar+)',
      sortRecent: 'Plus récents (Diamond 1er)',
      sortAsc: 'Montant croissant',
      sortDesc: 'Montant décroissant',
      dossierShownSingular: 'dossier affiché',
      dossierShownPlural: 'dossiers affichés',
      resetFilters: 'Réinitialiser les filtres',
      eyebrowPublication: 'Publication de dossier · SolvaPact Madagascar',
      titlePublication: 'Publier et consulter les dossiers en ligne',
      depositPublicationBtn: 'Publier / Déposer un dossier',
      guidedPublicationBtn: 'Créer avec SolvaSolution IA',
      emptyPublicationTitle: 'Aucun dossier publié pour le moment',
      emptyTitlePrefix: "Aucun dossier dans l'onglet",
      emptyDesc:
        "Préparez votre dossier gratuitement avec SolvaSolution. Vous ne réglez 29,99 € (ou tarif réduit Fidélité) qu'au moment de la publication en ligne.",
      emptyBtn: 'Préparer un dossier gratuitement',
    },
    myDossiers: {
      title: 'Mes dossiers & Négociations',
      subtitle: 'Suivez vos demandes publiées et répondez en temps réel aux investisseurs intéressés.',
      deleteMineQuestion: 'Supprimer mes dossiers ?',
      yes: 'Oui',
      no: 'Non',
      clearAll: 'Tout effacer',
      newDossier: 'Nouveau dossier',
      liveInvestorsPrefix: 'Investisseurs intéressés en direct',
      activeChannel: 'Canal actif',
      updatedOn: 'Mis à jour le',
      contactShared: 'Coordonnées partagées',
      replyBtn: 'Répondre',
      emptyAuthTitle: "Vous n'avez pas encore de dossier publié",
      emptyGuestTitle: 'Connectez-vous pour retrouver vos dossiers',
      emptyAuthDescPrefix: 'Remplissez votre dossier gratuitement puis réglez',
      emptyAuthDescSuffix: 'à la dernière étape pour le publier.',
      emptyGuestDesc:
        'Connectez-vous gratuitement avec Google pour publier un dossier ou suivre vos échanges avec les investisseurs.',
      googleLoginBtn: 'Connexion Google gratuite',
    },
    footer: {
      newsTitle: 'SolvaPact Madagascar — Suivez nos actualités',
      newsDesc:
        'Madagascar et diaspora : découvrez nos annonces sur les réseaux sociaux et partagez vos retours.',
      discoverLink: 'Découvrir le fonctionnement',
      helpLink: 'SolvaSolution IA & Contact (solvapact.vercel.app@gmail.com)',
      directDeal: 'Accord direct 100 % net',
      paymentChannels: 'MVola / Orange Money / BNI / BOA',
      publicationPricePrefix: 'Publication à',
    },
    discovery: {
      badgeOnboarding: 'Compte activé · Guide de confiance SolvaPact Madagascar',
      badgeStandard: 'Guide complet de confiance · 100 % dédié à Madagascar',
      badgeStandardInvestor: 'Guide Investisseur · 100 % dédié à Madagascar',
      badgeStandardApplicant: 'Guide Demandeur · 100 % dédié à Madagascar',
      heroTrust1Title: 'Ancrage 100 % Madagascar',
      heroTrust1Desc:
        'Projets locaux et diaspora malgache réunis sur un réseau dédié avec repères en Euro et Ariary (~Ar).',
      heroTrust2Title: 'Sérieux & pièces vérifiées',
      heroTrust2Desc:
        'Identité vérifiée, profil détaillé, coordonnées complètes et consentement signé des investisseurs pour rassurer chaque membre.',
      heroTrust3Title: 'Transactions bancaires hors site',
      heroTrust3Desc:
        'Les transactions bancaires et règlements sont faits directement hors site entre les parties.',
      accessDossiersBtn: 'Accéder aux dossiers en ligne',
      accessInvestorSpaceBtn: 'Accéder à mon Espace Investisseur',
      accessApplicantSpaceBtn: 'Accéder à mon Espace Demandeur',
      investorDealsBtn: 'Voir mes Dossiers reçus & Suivi',
      investorProfileBtn: 'Configurer Mon profil Investisseur',
      prepFreeBtn: 'Préparer un dossier gratuitement',
      contactInvestorsBtn: 'Prendre contact (Investisseurs)',
      sec1Eyebrow: '1. À quoi sert votre espace ?',
      sec1Title: 'Un parcours clair et dédié à votre profil',
      sec2Eyebrow: '2. Comment fonctionne la plateforme ?',
      sec2Title: 'Un fonctionnement direct, transparent et sans banque',
      openLoyaltyBtn: 'Ouvrir mon Compte Fidélité',
      enterSiteBtn: 'Accéder à SolvaPact Madagascar',
    },
    help: {
      heroBadge: 'Assistant IA 24/7 & Contact Humain · Madagascar',
      heroTitle: 'SolvaSolution IA & Support Humain Direct',
      heroSubtitle:
        'Posez vos questions en direct à SolvaSolution ou adressez un message directement au responsable si votre situation demande un suivi humain.',
      greetingNamedPrefix: 'Bonjour',
      greetingNamedSuffix: ", je suis SolvaSolution, l'assistant IA de SolvaPact. Que puis-je faire pour vous ?",
      greetingAnon: "Bonjour, je suis SolvaSolution, l'assistant IA de SolvaPact. Que puis-je faire pour vous ?",
      starterQuestions: [
        'Aide-moi à rédiger et structurer mon dossier',
        'Comment publier mon dossier dans Publication ?',
        'Combien coûte la publication d’un dossier ?',
        'Comment fonctionne le Compte Fidélité (39,99 €) ?',
        'Comment fonctionnent les paiements et accords sur SolvaPact ?',
      ],
      userLabel: 'Vous',
      aiLabel: 'SolvaSolution · Assistant IA',
      thinking: 'SolvaSolution rédige sa réponse...',
      inputPlaceholder: 'Posez votre question à SolvaSolution...',
      askBtn: 'Demander',
      guidedHint: 'Accompagnement rédactionnel IA à chaque étape de votre dossier :',
      guidedBtn: 'Faire mon dossier avec SolvaSolution',
      humanTitle: 'Écrire au responsable humain',
      humanSubtitle:
        "Si SolvaSolution ne peut pas résoudre votre question ou si votre dossier demande une étude personnalisée, votre message est envoyé directement à notre adresse :",
      copyBtn: 'Copier',
      copiedBtn: 'Copié',
      sendBtn: 'Envoyer directement au responsable SolvaPact',
      faqTitle: 'Questions fréquentes SolvaPact',
    },
    connectView: {
      eyebrow: 'Prendre contact · Annuaire direct des investisseurs',
      title: 'Envoyez directement votre dossier aux investisseurs inscrits',
      subtitle:
        'Retrouvez ici la liste des investisseurs qui ont coché le statut Investisseur, signé la lettre de consentement et confirmé être OK pour recevoir des dossiers venant de demandeurs. Choisissez votre investisseur, transmettez-lui votre dossier en 1 clic ou écrivez-lui directement — en accord direct entre vous, sans intermédiaire bancaire.',
      myCardVisible: 'Ma fiche Investisseur (Visible)',
      becomeVisible: 'Devenir investisseur visible / Consentement',
      signInBtn: 'Se connecter (Demandeur ou Investisseur)',
      gateTitle: 'Connectez-vous pour consulter les coordonnées et envoyer votre dossier',
      gateDesc:
        "Pour protéger l'e-mail et le téléphone de nos investisseurs contre le spam, l'annuaire est réservé aux membres connectés gratuitement. Lors de la connexion, cochez simplement Demandeur ou Investisseur (avec option de refuser ou d'accepter la lettre de consentement).",
      gateBtn: 'Connexion gratuite avec Google',
      inboxTitle: 'Dossiers reçus directement',
      inboxSubtitle: "Les demandeurs qui vous ont ciblé depuis l'onglet Prendre contact apparaissent ici en temps réel.",
      consentActive: 'OK pour recevoir des dossiers · Consentement accepté',
      signConsentBtn: 'Apparaître dans la liste ? Signer le consentement',
      searchPlaceholder: 'Rechercher par nom, nationalité, ville/pays, type ou secteur...',
      visibleCountSingular: 'investisseur visible',
      visibleCountPlural: 'investisseurs visibles',
      allCities: 'Toutes les villes',
      youTag: '(Vous)',
    },
    authGate: {
      headerSub: 'Investissement Direct · Projets · Accords Privés',
      freeAccessBadge: 'Connexion sécurisée · Accès immédiat',
      eyebrow: 'Plateforme P2P Sans Intermédiaire Bancaire · Madagascar',
      headline: 'Connectez-vous et accédez à votre espace dédié',
      intro:
        "SolvaPact propulse vos projets à Madagascar sans passer par la case banque. Choisissez votre rôle ci-contre pour ouvrir directement votre page dédiée Investisseur (voir tous les projets) ou Demandeur (déposer un dossier).",
      registerTab: 'Créer mon compte (Gratuit)',
      loginTab: 'Déjà inscrit ? Se connecter',
      chooseRoleTitle: 'Choisissez votre profil pour accéder à votre page dédiée',
      chooseRoleSubtitle:
        'Sélectionnez Investisseur pour consulter les projets à financer, ou Demandeur pour déposer votre dossier et trouver un financement.',
      investorCardTitle: 'Je suis Investisseur',
      investorCardDesc: 'Voir les projets à Madagascar, négocier en direct et recevoir des dossiers ciblés',
      investorCardBadge: 'Page dédiée · Voir les projets',
      applicantCardTitle: 'Je suis Demandeur',
      applicantCardDesc: 'Déposer un dossier, simuler en € / Ar et contacter les investisseurs',
      applicantCardBadge: 'Page dédiée · Déposer un dossier',
      googleContinueInvestor: 'Continuer en tant qu’Investisseur avec Google',
      googleContinueApplicant: 'Continuer en tant que Demandeur avec Google',
    },
  },
  en: {
    languageName: 'English',
    header: {
      discover: 'Discover',
      publication: 'Publish',
      investments: 'Investments',
      investmentsShort: 'Invest.',
      otherTopics: 'Other topics',
      otherTopicsShort: 'Other',
      connect: 'Connect',
      simulator: 'Simulator',
      myDossiers: 'My dossiers',
      loyaltyShort: 'Loyalty',
      myProfile: 'My profile',
      dailyReport: 'Daily report',
      reportShort: 'Report',
      helpAi: 'Help & AI',
      signIn: 'Sign in',
      logout: 'Sign out',
      loyaltyAccount: 'Loyalty Account',
      depositDossier: 'Submit a dossier',
      investorRole: 'Investor',
      applicantRole: 'Applicant',
      investorSpace: 'Investor Space',
      investorDeals: 'Received & Deals',
      applicantSpace: 'Applicant Space',
      profileTooltip: 'Update my role (Applicant / Investor) and consent letter',
      switchLanguage: 'Switch language',
    },
    hero: {
      eyebrow: 'SolvaPact Madagascar & Diaspora',
      tagline: 'Connecting your Madagascar projects directly with people who can act.',
      subline1: 'Investments, Equity & P2P Loans',
      subline2: 'Other topics & Projects',
      subline3: 'Direct private agreement',
      headline: 'Find an investor to fund your projects in Madagascar.',
      description:
        'SolvaPact powers your projects in Madagascar without going through a bank. We connect entrepreneurs and investors directly on a 100% secure platform. Get fast, transparent, low-cost financing to bring your ideas to life today.',
      depositBtn: 'Submit a dossier',
      connectBtn: 'Connect (Investors)',
      exploreBtn: 'Explore dossiers',
      stat1Label: 'Submitted requests',
      stat2Value: '100% net',
      stat2Label: 'Private deal · Direct transfer',
      stat3Value: 'Private contracts',
      stat3Label: 'Private agreements & verified docs',
      captionLeft: 'Madagascar Network',
      captionRight: '100% net between parties',
      fallbackDesc:
        'Direct matchmaking between project creators and investors in Madagascar and the diaspora.',
    },
    market: {
      investTitle: 'Investments',
      investSubtitle: 'Projects, equity (%), equipment & funding',
      otherTitle: 'Other topics',
      otherSubtitle: 'Solidarity, custom needs & support',
      depositBtn: 'Submit',
      statusAgreement: 'Agreed',
      statusNegotiation: 'Negotiating',
      statusOpen: 'Open',
      confirm: 'Confirm',
      cancel: 'Cancel',
      months: 'months',
      seeBtn: '+ View',
      negotiateBtn: 'Negotiate',
      emptyPrefix: 'No',
      emptySuffix: 'dossiers yet',
      emptyHint: 'Published dossiers will scroll right here.',
    },
    hub: {
      eyebrow: 'SolvaPact Madagascar Toolkit',
      title: 'Go from idea to direct agreement with complete clarity',
      subtitle:
        'Built for direct exchanges between project owners in Madagascar and local or diaspora investors.',
      step1Title: '1. Preparation',
      step1Desc: 'Free dossier creation on your own or guided with SolvaSolution AI.',
      step2Title: '2. Agreement / Connection',
      step2Desc: 'Negotiate directly on the platform using your dossier and contact details.',
      step3Title: '3. Finalization',
      step3Desc:
        'All payment and settlement matters are handled off-site, but terms can be negotiated right here.',
      createDossierTitle: 'Create my dossier',
      createDossierSub: '100% free preparation',
      connectTitle: 'Connect',
      connectSub: 'Investors & entrepreneurs',
      openSimulator: 'Open simulator & € ↔ Ar converter',
      askSolva: 'Ask SolvaSolution AI',
      converterEyebrow: 'Madagascar Express Converter',
      converterTitle: 'Euro (€) ↔ Ariary (Ar) · No ceiling',
      euroLabel: 'Amount in Euros (€)',
      ariaryLabel: 'Indicative equivalent in Ariary (Ar)',
      indicativeRate: 'Indicative rate: €1 ≈',
      depositAmountPrefix: 'Submit a dossier for',
      applyToSimulator: 'Apply to simulator',
    },
    card: {
      typeInvest: 'Investment',
      typeOther: 'Other topic',
      diamondPriorityBanner: 'Official Prestigious Member · Priority placement',
      confirm: 'Confirm',
      cancel: 'Cancel',
      amount: 'Amount',
      sharesSold: 'Equity offered',
      revShare: 'Revenue share',
      rateAndShares: 'Rate + Equity',
      proposedRate: 'Proposed rate',
      equityEntry: 'Equity stake',
      overMonthsPrefix: 'over',
      monthsUnit: 'months',
      counterpart: 'Return',
      maxMonthly: 'Max monthly',
      dividendsShares: 'Dividends / Shares',
      byRevenue: 'Revenue-based',
      perMonthDeclared: '/ month declared',
      negotiable: 'Negotiable',
      mixed: 'Hybrid',
      guaranteeLabel: 'Guarantee:',
      scorePrefix: 'Score',
      verifiedCompany: 'Verified company',
      pieceSingular: 'doc',
      piecePlural: 'docs',
      markAccepted: 'Mark dossier as accepted',
      seePage: '+ View details',
      negotiate: 'Negotiate',
      stripAgreement: 'Agreement reached between members',
      stripNegotiation: 'In negotiation',
      stripOpenInvest: 'Open opportunity · Direct deal',
      stripOpenOther: 'Open dossier · Direct deal',
    },
    catalog: {
      eyebrowInvest: 'Tab 1 · Investment Requests & Madagascar Projects',
      eyebrowOther: 'Tab 2 · Other Topics & Custom Needs',
      titleInvest: 'Investment & financing dossiers',
      titleOther: 'Other topics & tailored requests',
      subtitlePrep: 'Free dossier preparation · Online publication at',
      subtitleDirect: '100% net direct agreement',
      subtitleTransfers: 'MVola, Orange Money or bank transfers arranged directly off-site.',
      depositInTab: 'Submit in this tab',
      investLabel: 'Investment',
      otherLabel: 'Other topic',
      newDossierLabel: 'New dossier',
      tabInvestBtn: 'Investment Tab',
      tabOtherBtn: 'Other Topic Tab',
      allBtn: 'All',
      searchPlaceholder: 'Filter by city, country, nationality, project or sector...',
      allSectors: 'All sectors',
      allStatuses: 'All statuses',
      openStatus: 'Open',
      negotiationStatus: 'In negotiation',
      agreementStatus: 'Agreement reached',
      allAmounts: 'All amounts',
      under5k: '< €5,000 (~25M Ar)',
      between5k20k: '€5,000 to €20,000',
      over20k: '> €20,000 (~99M Ar+)',
      sortRecent: 'Most recent (Diamond 1st)',
      sortAsc: 'Amount: Low to High',
      sortDesc: 'Amount: High to Low',
      dossierShownSingular: 'dossier shown',
      dossierShownPlural: 'dossiers shown',
      resetFilters: 'Reset filters',
      eyebrowPublication: 'Dossier Publication · SolvaPact Madagascar',
      titlePublication: 'Publish and browse live dossiers',
      depositPublicationBtn: 'Publish / Submit a dossier',
      guidedPublicationBtn: 'Build with SolvaSolution AI',
      emptyPublicationTitle: 'No published dossiers yet',
      emptyTitlePrefix: 'No dossiers in the',
      emptyDesc:
        'Prepare your dossier for free with SolvaSolution. You only pay €29.99 (or your Loyalty discount rate) when publishing online.',
      emptyBtn: 'Prepare a dossier for free',
    },
    myDossiers: {
      title: 'My dossiers & Negotiations',
      subtitle: 'Track your published requests and reply in real time to interested investors.',
      deleteMineQuestion: 'Delete all my dossiers?',
      yes: 'Yes',
      no: 'No',
      clearAll: 'Clear all',
      newDossier: 'New dossier',
      liveInvestorsPrefix: 'Live interested investors',
      activeChannel: 'Active channel',
      updatedOn: 'Updated on',
      contactShared: 'Contact details shared',
      replyBtn: 'Reply',
      emptyAuthTitle: 'You have not published a dossier yet',
      emptyGuestTitle: 'Sign in to access your dossiers',
      emptyAuthDescPrefix: 'Prepare your dossier for free, then pay',
      emptyAuthDescSuffix: 'at the final step to publish it.',
      emptyGuestDesc:
        'Sign in for free with Google to publish a dossier or follow your conversations with investors.',
      googleLoginBtn: 'Free Google Sign-In',
    },
    footer: {
      newsTitle: 'SolvaPact Madagascar — Follow our updates',
      newsDesc:
        'Madagascar and diaspora: follow our announcements on social media and share feedback.',
      discoverLink: 'Discover how it works',
      helpLink: 'SolvaSolution AI & Contact (solvapact.vercel.app@gmail.com)',
      directDeal: '100% net direct agreement',
      paymentChannels: 'MVola / Orange Money / BNI / BOA',
      publicationPricePrefix: 'Publication at',
    },
    discovery: {
      badgeOnboarding: 'Account activated · SolvaPact Madagascar Trust Guide',
      badgeStandard: 'Complete Trust Guide · 100% Dedicated to Madagascar',
      badgeStandardInvestor: 'Investor Guide · 100% Dedicated to Madagascar',
      badgeStandardApplicant: 'Applicant Guide · 100% Dedicated to Madagascar',
      heroTrust1Title: '100% Anchored in Madagascar',
      heroTrust1Desc:
        'Local projects and the Malagasy diaspora brought together on a dedicated network with Euro and Ariary (~Ar) figures.',
      heroTrust2Title: 'Verified profiles & documents',
      heroTrust2Desc:
        'Verified identity, detailed profile, full contact details, and signed investor consent letters to build mutual trust.',
      heroTrust3Title: 'Off-site bank transactions',
      heroTrust3Desc:
        'All banking transactions and settlements are handled directly off-site between parties.',
      accessDossiersBtn: 'Browse live dossiers',
      accessInvestorSpaceBtn: 'Enter my Investor Space',
      accessApplicantSpaceBtn: 'Enter my Applicant Space',
      investorDealsBtn: 'View Received Dossiers & Deals',
      investorProfileBtn: 'Configure my Investor Profile',
      prepFreeBtn: 'Prepare a dossier for free',
      contactInvestorsBtn: 'Connect (Investors)',
      sec1Eyebrow: '1. How does your workspace help?',
      sec1Title: 'A clear experience tailored to your profile',
      sec2Eyebrow: '2. How does the platform work?',
      sec2Title: 'Direct, transparent, and without banking intermediaries',
      openLoyaltyBtn: 'Open my Loyalty Account',
      enterSiteBtn: 'Enter SolvaPact Madagascar',
    },
    help: {
      heroBadge: '24/7 AI Assistant & Human Support · Madagascar',
      heroTitle: 'SolvaSolution AI & Direct Human Support',
      heroSubtitle:
        'Ask SolvaSolution anything in real time, or send a direct message to our team if your situation needs personal review.',
      greetingNamedPrefix: 'Hello',
      greetingNamedSuffix: ', I am SolvaSolution, the SolvaPact AI assistant. How can I help you today?',
      greetingAnon: 'Hello, I am SolvaSolution, the SolvaPact AI assistant. How can I help you today?',
      starterQuestions: [
        'Help me write and structure my dossier',
        'How do I publish my dossier in Publish?',
        'How much does publishing a dossier cost?',
        'How does the Loyalty Account (€39.99) work?',
        'How do payments and agreements work on SolvaPact?',
      ],
      userLabel: 'You',
      aiLabel: 'SolvaSolution · AI Assistant',
      thinking: 'SolvaSolution is writing a reply...',
      inputPlaceholder: 'Ask SolvaSolution a question...',
      askBtn: 'Ask',
      guidedHint: 'Step-by-step AI writing guidance for your dossier:',
      guidedBtn: 'Build my dossier with SolvaSolution',
      humanTitle: 'Message our human team',
      humanSubtitle:
        'If SolvaSolution cannot resolve your question or your dossier needs human review, your message goes directly to:',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      sendBtn: 'Send directly to SolvaPact Manager',
      faqTitle: 'SolvaPact Frequently Asked Questions',
    },
    connectView: {
      eyebrow: 'Connect · Direct Investor Directory',
      title: 'Send your dossier directly to registered investors',
      subtitle:
        'Find investors who selected the Investor role, signed the consent letter, and confirmed they are open to receiving dossiers from applicants. Pick an investor, send your dossier in 1 click or write directly — under a direct agreement with no banking intermediary.',
      myCardVisible: 'My Investor Card (Visible)',
      becomeVisible: 'Become a visible investor / Consent',
      signInBtn: 'Sign in (Applicant or Investor)',
      gateTitle: 'Sign in to view contact details and send your dossier',
      gateDesc:
        'To protect investor emails and phone numbers from spam, the directory is reserved for free signed-in members. Choose Applicant or Investor upon sign-in (with full choice to accept or decline directory consent).',
      gateBtn: 'Free Sign-In with Google',
      inboxTitle: 'Dossiers received directly',
      inboxSubtitle: 'Applicants who sent you a dossier from the Connect tab appear here in real time.',
      consentActive: 'Open to receiving dossiers · Consent accepted',
      signConsentBtn: 'Appear in directory? Sign consent',
      searchPlaceholder: 'Search by name, nationality, city/country, type or sector...',
      visibleCountSingular: 'visible investor',
      visibleCountPlural: 'visible investors',
      allCities: 'All cities',
      youTag: '(You)',
    },
    authGate: {
      headerSub: 'Direct Investment · Projects · Private Agreements',
      freeAccessBadge: 'Secure sign-in · Instant access',
      eyebrow: 'P2P Platform Without Banking Intermediaries · Madagascar',
      headline: 'Sign in and enter your dedicated workspace',
      intro:
        'SolvaPact powers your projects in Madagascar without going through a bank. Choose your role to go straight to your dedicated Investor page (browse projects) or Applicant page (submit a dossier).',
      registerTab: 'Create my account (Free)',
      loginTab: 'Already registered? Sign in',
      chooseRoleTitle: 'Choose your profile to enter your dedicated page',
      chooseRoleSubtitle:
        'Select Investor to browse projects to fund, or Applicant to submit your dossier and find financing.',
      investorCardTitle: 'I am an Investor',
      investorCardDesc: 'Browse Madagascar projects, negotiate directly and receive targeted dossiers',
      investorCardBadge: 'Dedicated page · View projects',
      applicantCardTitle: 'I am an Applicant',
      applicantCardDesc: 'Submit a dossier, simulate in € / Ar and contact investors directly',
      applicantCardBadge: 'Dedicated page · Submit dossier',
      googleContinueInvestor: 'Continue as Investor with Google',
      googleContinueApplicant: 'Continue as Applicant with Google',
    },
  },
  mg: {
    languageName: 'Malagasy',
    header: {
      discover: 'Fantaro',
      publication: 'Famoahana',
      investments: 'Fampiasam-bola',
      investmentsShort: 'Fampiasam.',
      otherTopics: 'Lohahevitra hafa',
      otherTopicsShort: 'Hafa',
      connect: 'Mifandraisa',
      simulator: 'Mpikajy',
      myDossiers: 'Ireo dosieko',
      loyaltyShort: 'Fahatokiana',
      myProfile: 'Ny momba ahy',
      dailyReport: 'Tatitra',
      reportShort: 'Tatitra',
      helpAi: 'Fanampiana & IA',
      signIn: 'Hiditra',
      logout: 'Hivoaka',
      loyaltyAccount: 'Kaonty Fahatokiana',
      depositDossier: 'Handefa dosie',
      investorRole: 'Mpampiasa vola',
      applicantRole: 'Mpangataka',
      investorSpace: 'Sehatra Mpampiasa vola',
      investorDeals: 'Dosie voaray & Suivi',
      applicantSpace: 'Sehatra Mpangataka',
      profileTooltip: 'Hanova ny sata (Mpangataka / Mpampiasa vola) sy ny taratasy fanekena',
      switchLanguage: 'Hanova fiteny',
    },
    hero: {
      eyebrow: 'SolvaPact Madagasikara & Diaspora',
      tagline: 'Fifandraisana mivantana eo amin’ny tetikasanao eto Madagasikara sy ireo afaka manampy.',
      subline1: 'Fampiasam-bola, Petrabola & Findramam-bola',
      subline2: 'Lohahevitra hafa & Tetikasa',
      subline3: 'Fifanarahana mivantana',
      headline: 'Mitadiava mpampiasa vola hamatsy ny tetikasanao eto Madagasikara.',
      description:
        'Ny SolvaPact dia manosika ny tetikasanao eto Madagasikara tsy mila mandalo banky. Mampifandray mivantana ny mpandraharaha sy ny mpampiasa vola eo amin’ny sehatra azo antoka 100 % izahay. Mahazoa famatsiam-bola haingana, mangarahara ary mora vidy hanatanterahana ny hevitrao anio.',
      depositBtn: 'Handefa dosie',
      connectBtn: 'Mifandraisa (Mpampiasa vola)',
      exploreBtn: 'Hijery ireo dosie',
      stat1Label: 'Fangatahana voaray',
      stat2Value: '100 % mivantana',
      stat2Label: 'Fifanarahana manokana · Tsy misy mpanelanelana',
      stat3Value: 'Fifanarahana',
      stat3Label: 'Fifanarahana sy antontan-taratasy voamarina',
      captionLeft: 'Tambajotra Madagasikara',
      captionRight: '100 % mivantana eo amin’ny roa tonta',
      fallbackDesc:
        'Fifandraisana mivantana eo amin’ny tompon-tetikasa sy mpampiasa vola eto Madagasikara sy ny diaspora.',
    },
    market: {
      investTitle: 'Fampiasam-bola',
      investSubtitle: 'Tetikasa, petrabola (%), fitaovana & famatsiam-bola',
      otherTitle: 'Lohahevitra hafa',
      otherSubtitle: 'Fifanampiana, filàna manokana & fanohanana',
      depositBtn: 'Handefa',
      statusAgreement: 'Vita fifanarahana',
      statusNegotiation: 'Fifampiraharahana',
      statusOpen: 'Misokatra',
      confirm: 'Hamafiso',
      cancel: 'Hanafoana',
      months: 'volana',
      seeBtn: '+ Hijery',
      negotiateBtn: 'Hiresaka',
      emptyPrefix: 'Tsy misy dosie',
      emptySuffix: 'amin’izao fotoana izao',
      emptyHint: 'Hiseho eto avy hatrany ireo dosie voavoaka.',
    },
    hub: {
      eyebrow: 'Fitaovana SolvaPact Madagasikara',
      title: 'Avy amin’ny hevitra mankany amin’ny fifanarahana mivantana sy mazava',
      subtitle:
        'Natao manokana ho an’ny fifanakalozana eo amin’ny tompon-tetikasa eto Madagasikara sy ny mpampiasa vola eto an-toerana na diaspora.',
      step1Title: '1. Fanomanana',
      step1Desc:
        'Famoronana dosie maimaim-poana ataonao irery na miaraka amin’ny fanampian’i SolvaSolution IA.',
      step2Title: '2. Fifanarahana / Fifandraisana',
      step2Desc:
        'Fifampiraharahana atao eto amin’ny tranonkala amin’ny alalan’ny dosie sy ny mombamomba anao.',
      step3Title: '3. Famaranana',
      step3Desc:
        'Izay rehetra momba ny fandoavam-bola dia tsy tantanin’ny tranonkala, fa azo ifanarahana eto.',
      createDossierTitle: 'Hamorona ny dosieko',
      createDossierSub: 'Fanomanana maimaim-poana 100 %',
      connectTitle: 'Mifandraisa',
      connectSub: 'Mpampiasa vola & mpandraharaha',
      openSimulator: 'Hanokatra ny mpikajy sy mpanova € ↔ Ar',
      askSolva: 'Hanontany an’i SolvaSolution IA',
      converterEyebrow: 'Fikajiana haingana Madagasikara',
      converterTitle: 'Euro (€) ↔ Ariary (Ar) · Tsy misy fetra',
      euroLabel: 'Vola amin’ny Euro (€)',
      ariaryLabel: 'Sandany tombanana amin’ny Ariary (Ar)',
      indicativeRate: 'Taham-panakalozana : 1 € ≈',
      depositAmountPrefix: 'Handefa dosie mitentina',
      applyToSimulator: 'Ampiasaina ao amin’ny mpikajy',
    },
    card: {
      typeInvest: 'Fampiasam-bola',
      typeOther: 'Lohahevitra hafa',
      diamondPriorityBanner: 'Mpikambana Manokana Ofisialy · Laharana voalohany',
      confirm: 'Hamafiso',
      cancel: 'Hanafoana',
      amount: 'Vola ilaina',
      sharesSold: 'Anjara omena',
      revShare: 'Fizarana tombombarotra',
      rateAndShares: 'Zana-bola + Anjara',
      proposedRate: 'Zana-bola atolotra',
      equityEntry: 'Fidirana amin’ny renivola',
      overMonthsPrefix: 'mandritra ny',
      monthsUnit: 'volana',
      counterpart: 'Tambiny',
      maxMonthly: 'Aloa isam-bolana max',
      dividendsShares: 'Tombombarotra / Anjara',
      byRevenue: 'Araka ny fidiram-bola',
      perMonthDeclared: '/ volana voalaza',
      negotiable: 'Azo ifanarahana',
      mixed: 'Mitambatra',
      guaranteeLabel: 'Antoka :',
      scorePrefix: 'Naoty',
      verifiedCompany: 'Orinasa voamarina',
      pieceSingular: 'taratasy',
      piecePlural: 'taratasy',
      markAccepted: 'Mariho fa nekena ity dosie ity',
      seePage: '+ Hijery ny antsipiriany',
      negotiate: 'Hiresaka',
      stripAgreement: 'Vita fifanarahana teo amin’ny mpikambana',
      stripNegotiation: 'Eo am-pifampiraharahana',
      stripOpenInvest: 'Tetikasa misokatra · Fifanarahana mivantana',
      stripOpenOther: 'Dosie misokatra · Fifanarahana mivantana',
    },
    catalog: {
      eyebrowInvest: 'Sokajy 1 · Fangatahana fampiasam-bola & Tetikasa Madagasikara',
      eyebrowOther: 'Sokajy 2 · Lohahevitra hafa & Filàna manokana',
      titleInvest: 'Ireo dosie fampiasam-bola sy famatsiam-bola',
      titleOther: 'Ireo dosie lohahevitra hafa sy fanohanana',
      subtitlePrep: 'Fanomanana dosie maimaim-poana · Famoahana an-tserasera amin’ny',
      subtitleDirect: 'Fifanarahana mivantana 100 %',
      subtitleTransfers: 'MVola, Orange Money na famindrana banky ifanaovanareo ivelan’ny tranonkala.',
      depositInTab: 'Handefa ato amin’ity sokajy ity',
      investLabel: 'Fampiasam-bola',
      otherLabel: 'Lohahevitra hafa',
      newDossierLabel: 'Dosie vaovao',
      tabInvestBtn: 'Sokajy Fampiasam-bola',
      tabOtherBtn: 'Sokajy Lohahevitra hafa',
      allBtn: 'Rehetra',
      searchPlaceholder: 'Sivana araka ny tanàna, firenena, zom-pirenena, tetikasa na sehatra...',
      allSectors: 'Sehatra rehetra',
      allStatuses: 'Sata rehetra',
      openStatus: 'Misokatra',
      negotiationStatus: 'Eo am-pifampiraharahana',
      agreementStatus: 'Vita fifanarahana',
      allAmounts: 'Vola rehetra',
      under5k: '< 5 000 € (~25M Ar)',
      between5k20k: '5 000 € hatramin’ny 20 000 €',
      over20k: '> 20 000 € (~99M Ar+)',
      sortRecent: 'Vaovao indrindra (Diamond aloha)',
      sortAsc: 'Vola kely mankany amin’ny lehibe',
      sortDesc: 'Vola lehibe mankany amin’ny kely',
      dossierShownSingular: 'dosie miseho',
      dossierShownPlural: 'dosie miseho',
      resetFilters: 'Hamerina ny sivana',
      eyebrowPublication: 'Famoahana dosie · SolvaPact Madagasikara',
      titlePublication: 'Mamoaka sy mijery ireo dosie an-tserasera',
      depositPublicationBtn: 'Hamoaka / Handefa dosie',
      guidedPublicationBtn: 'Miaraka amin’i SolvaSolution IA',
      emptyPublicationTitle: 'Tsy mbola misy dosie navoaka',
      emptyTitlePrefix: 'Tsy misy dosie ato amin’ny sokajy',
      emptyDesc:
        'Omano maimaim-poana miaraka amin’i SolvaSolution ny dosienao. 29,99 € (na sarany mihena amin’ny Kaonty Fahatokiana) ihany no aloa rehefa hamoaka azy an-tserasera.',
      emptyBtn: 'Hanomana dosie maimaim-poana',
    },
    myDossiers: {
      title: 'Ireo dosieko & Fifampiraharahana',
      subtitle: 'Araho ny fangatahanao nivoaka ary valio mivantana ireo mpampiasa vola liana.',
      deleteMineQuestion: 'Hamafa ny dosieko rehetra?',
      yes: 'Eny',
      no: 'Tsia',
      clearAll: 'Fafao daholo',
      newDossier: 'Dosie vaovao',
      liveInvestorsPrefix: 'Mpampiasa vola liana mivantana',
      activeChannel: 'Fantsona mavitrika',
      updatedOn: 'Nohavaozina tamin’ny',
      contactShared: 'Mombamomba nozaraina',
      replyBtn: 'Hamaly',
      emptyAuthTitle: 'Mbola tsy nanana dosie nivoaka ianao',
      emptyGuestTitle: 'Midira hijerena ireo dosienao',
      emptyAuthDescPrefix: 'Fenoy maimaim-poana ny dosienao dia aloavy ny',
      emptyAuthDescSuffix: 'amin’ny dingana farany hamoahana azy.',
      emptyGuestDesc:
        'Midira maimaim-poana amin’ny Google raha hamoaka dosie na hanaraka ny resaka amin’ny mpampiasa vola.',
      googleLoginBtn: 'Fidirana Google maimaim-poana',
    },
    footer: {
      newsTitle: 'SolvaPact Madagasikara — Araho ny vaovaonay',
      newsDesc:
        'Madagasikara sy diaspora : araho ny vaovao ao amin’ny tambajotra sosialy ary zarao ny hevitrao.',
      discoverLink: 'Fantaro ny fomba fiasa',
      helpLink: 'SolvaSolution IA & Fifandraisana (solvapact.vercel.app@gmail.com)',
      directDeal: 'Fifanarahana mivantana 100 %',
      paymentChannels: 'MVola / Orange Money / BNI / BOA',
      publicationPricePrefix: 'Famoahana amin’ny',
    },
    discovery: {
      badgeOnboarding: 'Kaonty mavitrika · Torolàlana fitokisana SolvaPact Madagasikara',
      badgeStandard: 'Torolàlana feno · Natao manokana ho an’i Madagasikara',
      badgeStandardInvestor: 'Torolàlana Mpampiasa vola · Natao manokana ho an’i Madagasikara',
      badgeStandardApplicant: 'Torolàlana Mpangataka · Natao manokana ho an’i Madagasikara',
      heroTrust1Title: '100 % ho an’i Madagasikara',
      heroTrust1Desc:
        'Tetikasa eto an-toerana sy diaspora malagasy tafavory ao anaty tambajotra iray misy sanda Euro sy Ariary (~Ar).',
      heroTrust2Title: 'Mombamomba & taratasy voamarina',
      heroTrust2Desc:
        'Mari-panamarinana mazava, mombamomba feno, adiresy ary taratasy fanekena nosoniavin’ny mpampiasa vola ho antoky ny fitokisana.',
      heroTrust3Title: 'Fandoavana any amin’ny banky ivelan’ny tranonkala',
      heroTrust3Desc:
        'Ny fifanakalozana ara-banky rehetra dia atao mivantana ivelan’ny tranonkala eo amin’ny roa tonta.',
      accessDossiersBtn: 'Hijery ireo dosie an-tserasera',
      accessInvestorSpaceBtn: 'Hiditra ao amin’ny Sehatra Mpampiasa vola',
      accessApplicantSpaceBtn: 'Hiditra ao amin’ny Sehatra Mpangataka',
      investorDealsBtn: 'Hijery ny Dosie voaray & Suivi',
      investorProfileBtn: 'Hanamboatra ny Mombamomba ahy',
      prepFreeBtn: 'Hanomana dosie maimaim-poana',
      contactInvestorsBtn: 'Mifandraisa (Mpampiasa vola)',
      sec1Eyebrow: '1. Inona no asan’ity sehatra ity?',
      sec1Title: 'Lalana mazava natokana ho an’ny sokajinao',
      sec2Eyebrow: '2. Ahoana ny fiasan’ny sehatra?',
      sec2Title: 'Fomba fiasa mivantana, mangarahara tsy mila banky',
      openLoyaltyBtn: 'Hanokatra Kaonty Fahatokiana',
      enterSiteBtn: 'Hiditra ao amin’ny SolvaPact Madagasikara',
    },
    help: {
      heroBadge: 'Mpanampy IA 24/7 & Ekipa olombelona · Madagasikara',
      heroTitle: 'SolvaSolution IA & Fanohanana Mivantana',
      heroSubtitle:
        'Apetraho mivantana amin’i SolvaSolution ny fanontanianao na mandefasa hafatra ho an’ny tompon’andraikitra raha mila fanaraha-maso manokana.',
      greetingNamedPrefix: 'Salama',
      greetingNamedSuffix: ', izaho no SolvaSolution, mpanampy IA an’ny SolvaPact. Inona no azoko anampiana anao?',
      greetingAnon: 'Salama, izaho no SolvaSolution, mpanampy IA an’ny SolvaPact. Inona no azoko anampiana anao?',
      starterQuestions: [
        'Ampio aho hanoratra sy handrindra ny dosieko',
        'Ahoana ny famoahana ny dosieko ao amin’ny Famoahana?',
        'Ohatrinona ny sarany raha hamoaka dosie?',
        'Ahoana ny fiasan’ny Kaonty Fahatokiana (39,99 €)?',
        'Ahoana ny fandoavana sy fifanarahana ato amin’ny SolvaPact?',
      ],
      userLabel: 'Ianao',
      aiLabel: 'SolvaSolution · Mpanampy IA',
      thinking: 'Eo am-panomanana ny valiny i SolvaSolution...',
      inputPlaceholder: 'Apetraho amin’i SolvaSolution ny fanontanianao...',
      askBtn: 'Hanontany',
      guidedHint: 'Fanampiana IA amin’ny fanoratana ny dingana tsirairay amin’ny dosienao :',
      guidedBtn: 'Hanao ny dosieko miaraka amin’i SolvaSolution',
      humanTitle: 'Hanoratra ho an’ny tompon’andraikitra',
      humanSubtitle:
        'Raha tsy voavahan’i SolvaSolution ny olanao na mila fandinihana manokana ny dosienao dia alefa mivantana aty amin’ity adiresy ity ny hafatrao :',
      copyBtn: 'Adikao',
      copiedBtn: 'Voakaopy',
      sendBtn: 'Alefa mivantana any amin’ny SolvaPact',
      faqTitle: 'Fanontaniana matetika momba ny SolvaPact',
    },
    connectView: {
      eyebrow: 'Mifandraisa · Lisitra mivantana ny mpampiasa vola',
      title: 'Alefaso mivantana any amin’ny mpampiasa vola misoratra ny dosienao',
      subtitle:
        'Hita eto ny lisitry ny mpampiasa vola nifidy ny sata Mpampiasa vola, nanao sonia ny taratasy fanekena ary nanaiky handray dosie avy amin’ny mpangataka. Fidio ny mpampiasa vola, alefaso amin’ny tsindry iray ny dosie na manorata mivantana — amin’ny fifanarahana mivantana tsy misy banky mpanelanelana.',
      myCardVisible: 'Ny takelako Mpampiasa vola (Hita)',
      becomeVisible: 'Hisy ho hita / Taratasy fanekena',
      signInBtn: 'Hiditra (Mpangataka na Mpampiasa vola)',
      gateTitle: 'Midira hijerena ny mombamomba sy handefasana ny dosienao',
      gateDesc:
        'Mba hiarovana ny mailaka sy telefaonan’ny mpampiasa vola amin’ny spam dia natokana ho an’ny mpikambana miditra maimaim-poana ity lisitra ity. Rehefa miditra dia fidio fotsiny ny Mpangataka na Mpampiasa vola.',
      gateBtn: 'Fidirana maimaim-poana amin’ny Google',
      inboxTitle: 'Dosie voaray mivantana',
      inboxSubtitle: 'Ireo mpangataka nandefa dosie taminao avy ao amin’ny Mifandraisa dia miseho eto avy hatrany.',
      consentActive: 'Manaiky handray dosie · Fanekena nekena',
      signConsentBtn: 'Hiseho ao anaty lisitra? Manaova sonia fanekena',
      searchPlaceholder: 'Mitadiava anarana, zom-pirenena, tanàna/firenena, karazana na sehatra...',
      visibleCountSingular: 'mpampiasa vola hita',
      visibleCountPlural: 'mpampiasa vola hita',
      allCities: 'Tanàna rehetra',
      youTag: '(Ianao)',
    },
    authGate: {
      headerSub: 'Fampiasam-bola Mivantana · Tetikasa · Fifanarahana Manokana',
      freeAccessBadge: 'Fidirana azo antoka · Maimaim-poana',
      eyebrow: 'Sehatra P2P tsy misy banky mpanelanelana · Madagasikara',
      headline: 'Midira ary mandehana mivantana amin’ny sehatrao natokana',
      intro:
        'Ny SolvaPact dia manosika ny tetikasanao eto Madagasikara tsy mila mandalo banky. Fidio ny anjara asanao mba hidirana avy hatrany ao amin’ny pejin’ny Mpampiasa vola (hijery tetikasa) na Mpangataka (handefa dosie).',
      registerTab: 'Mamorona kaonty (Maimaim-poana)',
      loginTab: 'Efa manana kaonty? Hiditra',
      chooseRoleTitle: 'Fidio ny sokajinao hidirana amin’ny pejy natokana ho anao',
      chooseRoleSubtitle:
        'Fidio Mpampiasa vola hijerena ireo tetikasa azo vatsiana, na Mpangataka handefasana dosie sy hitadiavana mpamatsy vola.',
      investorCardTitle: 'Mpampiasa vola aho',
      investorCardDesc: 'Hijery ireo tetikasa eto Madagasikara, hiresaka mivantana sy handray dosie',
      investorCardBadge: 'Pejy natokana · Hijery tetikasa',
      applicantCardTitle: 'Mpangataka aho',
      applicantCardDesc: 'Handefa dosie, hikajy € / Ar ary hifandray mivantana amin’ny mpampiasa vola',
      applicantCardBadge: 'Pejy natokana · Handefa dosie',
      googleContinueInvestor: 'Tohizo amin’ny Google (Mpampiasa vola)',
      googleContinueApplicant: 'Tohizo amin’ny Google (Mpangataka)',
    },
  },
};

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en' || saved === 'mg') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'fr';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: TRANSLATIONS[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
