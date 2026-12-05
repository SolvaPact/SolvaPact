export type DossierType = 'investissement' | 'autre';

export type InvestmentReturnMode = 'remboursement' | 'parts_sociales' | 'redevance_ca' | 'hybride';

export interface ProjectDetails {
  projectCountry?: string;
  projectRegion?: string;
  projectCity?: string;
  projectStage?: string;
  legalStructure?: string;
  ownContribution?: number;
  useOfFunds?: string;
  timeline?: string;
  projectedRevenue?: string;
  equityExitNote?: string;
  employmentTenure?: string;
  teamSize?: string;
  targetCustomers?: string;
  existingTraction?: string;
  repaymentOrExitPlan?: string;
}

export interface VerifiedCompanyInfo {
  registryType: 'INSEE_FR' | 'NIF_STAT_MG';
  identifier: string;
  legalName: string;
  legalForm?: string;
  city?: string;
  activity?: string;
  verifiedAt: string;
}

export type RiskGrade = 'A' | 'B' | 'C' | 'D';

export type LoyaltyTier = 'none' | 'standard' | 'bronze' | 'silver' | 'gold' | 'diamond';

export interface ApplicantInfo {
  name: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  pseudonym: string;
  nationality?: string;
  country?: string;
  city: string;
  postalCode?: string;
  profession: string;
  experienceYears?: number;
  bioSummary?: string;
  legalStatusOrStructure?: string;
  monthlyIncome: number;
  existingCharges: number;
  verifiedIdentity: boolean;
  verifiedIncome: boolean;
  riskGrade: RiskGrade;
  loyaltyTier?: LoyaltyTier;
  loyaltyTitle?: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  category: 'identite' | 'revenus' | 'justificatif_dette' | 'garantie';
  size: string;
  verified: boolean;
  date: string;
  hasDownloadableFile?: boolean;
}

export interface AttachmentUploadPayload {
  id: string;
  name: string;
  mimeType: string;
  sizeLabel: string;
  dataUrl: string;
}

export interface Dossier {
  id: string;
  ownerUid?: string;
  title: string;
  type: DossierType;
  category: string;
  amountRequested: number;
  originalDebtAmount?: number;
  targetInterestRate?: number;
  targetDiscount?: number;
  maxMonthlyPayment: number;
  termMonths: number;
  investmentReturnMode?: InvestmentReturnMode;
  equityPercentage?: number;
  counterpartSummary?: string;
  projectDetails?: ProjectDetails;
  verifiedCompany?: VerifiedCompanyInfo;
  description: string;
  contextStory: string;
  guaranteeType: string;
  applicant: ApplicantInfo;
  documents: DocumentItem[];
  status: 'open' | 'in_negotiation' | 'agreement_reached' | 'funded';
  createdAt: string;
  offersCount: number;
  urgency: 'normale' | 'prioritaire' | 'urgente';
  publicationPaidAmount?: number;
  paymentVerifiedMode?: string;
  isDiamondPriority?: boolean;
}

export interface User {
  id: string;
  uid?: string;
  name: string;
  firstName?: string;
  lastName?: string;
  age?: number;
  email: string;
  role: 'demandeur' | 'investisseur';
  nationality?: string;
  country?: string;
  profession?: string;
  experienceYears?: number;
  bioSummary?: string;
  city: string;
  postalCode?: string;
  phone?: string;
  reasonForJoining?: string;
  createdAt: string;
  acceptedTermsAt?: string;
  loyaltyActive?: boolean;
  loyaltyExp?: number;
  loyaltyActivatedAt?: string;
  diamondPublicationsCount?: number;
  investorDirectoryConsent?: boolean;
  investorContactEmail?: string;
  investorType?: string;
  investorFocus?: string;
  investorTicketRange?: string;
  investorPreferredZones?: string;
  investorPreferredStructures?: string;
  investorBio?: string;
  investorConsentAt?: string;
}

export interface InvestorDirectoryEntry {
  uid: string;
  displayName: string;
  nationality?: string;
  country?: string;
  city: string;
  profession?: string;
  investorType?: string;
  experienceYears?: number;
  contactEmail: string;
  contactPhone?: string;
  investmentFocus?: string;
  ticketRange?: string;
  preferredZones?: string;
  preferredStructures?: string;
  bio?: string;
  loyaltyTier?: LoyaltyTier;
  consentGiven: boolean;
  consentAcceptedAt: string;
  active: boolean;
  createdAt?: string;
}

export interface DirectSubmission {
  id: string;
  senderUid: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  senderNationality?: string;
  senderCountry?: string;
  senderCity: string;
  senderProfession?: string;
  senderBio?: string;
  investorUid: string;
  investorName: string;
  investorEmail: string;
  dossierId?: string;
  dossierTitle: string;
  dossierType: DossierType;
  category: string;
  projectCountry?: string;
  projectCity?: string;
  projectStage?: string;
  amountRequested: number;
  termMonths: number;
  investmentReturnMode?: InvestmentReturnMode;
  equityPercentage?: number;
  useOfFunds?: string;
  guaranteeSummary?: string;
  dossierSummary: string;
  personalMessage: string;
  status: 'envoye' | 'consulte' | 'interesse' | 'archive';
  createdAt?: string;
}

export interface Offer {
  id: string;
  dossierId: string;
  investorName: string;
  investorAvatar?: string;
  proposedAmount: number;
  proposedInterestRate: number;
  proposedTermMonths: number;
  discountPercentage?: number;
  proposedMonthlyPayment: number;
  conditions: string;
  status: 'pending' | 'countered' | 'accepted' | 'declined';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderRole: 'demandeur' | 'investisseur' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
  attachedOffer?: Offer;
}

export interface FirestoreNegotiationThread {
  id: string;
  dossierId: string;
  dossierTitle: string;
  dossierType: DossierType;
  creatorUid: string;
  creatorPseudonym: string;
  investorUid: string;
  investorName: string;
  sharedCreatorEmail?: string;
  sharedCreatorPhone?: string;
  status: 'active' | 'agreement_signed' | 'closed';
  proposedAmount?: number;
  proposedTermMonths?: number;
  proposedRateOrEquity?: string;
  createdAtLabel?: string;
  updatedAtLabel?: string;
}

export interface FirestoreNegotiationMessage {
  id: string;
  senderUid: string;
  creatorUid: string;
  investorUid: string;
  senderName: string;
  senderRole: 'demandeur' | 'investisseur' | 'system';
  text: string;
  createdAtLabel?: string;
}

export interface NegotiationThread {
  id: string;
  dossierId: string;
  dossierTitle: string;
  dossierType: DossierType;
  applicantName: string;
  applicantPseudonym: string;
  investorName: string;
  currentOffer: Offer;
  offerHistory: Offer[];
  messages: ChatMessage[];
  status: 'active' | 'agreement_signed' | 'closed';
  updatedAt: string;
  disbursementStatus?: 'en_attente_reglement' | 'fonds_liberes' | 'quittance_validee';
  disbursementMethod?: 'carte_bancaire' | 'virement_sepa';
  disbursementDate?: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerEmail: string;
  itemDescription: string;
  amountHT: number;
  vatRate: number;
  vatAmount: number;
  amountTTC: number;
  paymentMethod: string;
  transactionId?: string;
  type: 'publication' | 'loyalty';
}

export type ActiveTab =
  | 'espace_investisseur'
  | 'suivi_investisseur'
  | 'espace_demandeur'
  | 'decouverte'
  | 'explorer'
  | 'publication'
  | 'investissement'
  | 'autre'
  | 'prendre_contact'
  | 'mes_dossiers'
  | 'simulateur'
  | 'aide';

export type AnalyticsEventType =
  | 'dossier_published'
  | 'loyalty_created'
  | 'dossier_accepted'
  | 'satisfaction_review';

export interface SatisfactionReview {
  id: string;
  dossierId?: string;
  dossierTitle?: string;
  rating: number;
  comment: string;
  userName?: string;
  timestamp: string;
}

export interface DailyReportSummary {
  date: string;
  dossiersPosted: number;
  dossierRevenue: number;
  loyaltyAccountsCreated: number;
  loyaltyRevenue: number;
  dossiersAccepted: number;
  averageRating: number | null;
  reviews: SatisfactionReview[];
}
