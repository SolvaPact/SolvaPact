import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import solvaBackdrop from '../assets/images/solvasolution_ai_backdrop_1794656956781.jpg';
import { useLanguage } from '../contexts/LanguageContext';
import {
  BASE_PUBLICATION_PRICE,
  EXP_PER_DOSSIER,
  LOYALTY_ACTIVATION_PRICE,
  formatEuro,
  getLoyaltyStatus,
} from '../utils/finance';
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  HelpCircle,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  AlertCircle,
} from 'lucide-react';

function sanitizeDisplayText(text: string): string {
  return text
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[*•]+\s+/gm, '— ')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/__([^_\n]+)__/g, '$1')
    .replace(/`+/g, '')
    .replace(/\*{2,}/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

interface HelpViewProps {
  onNavigateToTab: (tab: any) => void;
  currentUser?: User | null;
  onStartGuidedDossier?: () => void;
}

interface AiChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestHumanSupport?: boolean;
  retryQuestion?: string;
  isError?: boolean;
}

export const HelpView: React.FC<HelpViewProps> = ({
  onNavigateToTab,
  currentUser,
  onStartGuidedDossier,
}) => {
  const { language, t } = useLanguage();
  const ownerEmail = 'solvapact.vercel.app@gmail.com';
  const loyalty = getLoyaltyStatus(currentUser);

  const welcomeGreeting = currentUser?.name
    ? `${t.help.greetingNamedPrefix} ${currentUser.name}${t.help.greetingNamedSuffix}`
    : t.help.greetingAnon;

  // SolvaSolution AI Chat State
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome-solvasolution',
      role: 'model',
      text: welcomeGreeting,
    },
  ]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === 'welcome-solvasolution') {
        return [{ id: 'welcome-solvasolution', role: 'model', text: welcomeGreeting }];
      }
      return prev;
    });
  }, [welcomeGreeting]);

  const [chatInput, setChatInput] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [backdropError, setBackdropError] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Direct Human Escalation Form State
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [subject, setSubject] = useState('dossier');
  const [message, setMessage] = useState('');
  const [includeAiTranscript, setIncludeAiTranscript] = useState(false);
  const [ticketSubmitting, setTicketSubmitting] = useState(false);
  const [ticketError, setTicketError] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiThinking]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(ownerEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const buildTranscriptText = () =>
    messages
      .map((m) => `${m.role === 'user' ? 'Client' : 'SolvaSolution (IA)'} : ${m.text}`)
      .join('\n\n');

  const handleEscalateToHuman = (prefillReason?: string) => {
    setIncludeAiTranscript(true);
    setSubject('autre');
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.text;
    const summaryPrefix =
      prefillReason ||
      (lastUserMessage
        ? `Demande transférée depuis SolvaSolution concernant : "${lastUserMessage}"\n\nPrécisions complémentaires : `
        : "Bonjour, SolvaSolution n'a pas pu répondre entièrement à ma question. Voici ma demande : ");

    setMessage((prev) => (prev.trim() ? prev : summaryPrefix));
    document.getElementById('human-support-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendToSolvaSolution = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isAiThinking) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const cleanHistory = messages
      .filter((m) => m.id !== 'welcome-solvasolution' && !m.isError)
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput('');
    setIsAiThinking(true);

    const payload = JSON.stringify({
      message: trimmed,
      history: cleanHistory,
      language,
      userContext: currentUser
        ? {
            name: currentUser.name,
            profession: currentUser.profession,
            loyaltyTier: loyalty.label,
            exp: loyalty.exp,
          }
        : undefined,
    });

    try {
      let response: Response | null = null;
      let lastError: unknown = null;

      for (let attempt = 0; attempt < 2; attempt++) {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 45000);
        try {
          response = await fetch('/api/solvasolution/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            signal: controller.signal,
          });
          window.clearTimeout(timeoutId);
          if (response.status < 500) break;
        } catch (err) {
          window.clearTimeout(timeoutId);
          lastError = err;
          if (err instanceof DOMException && err.name === 'AbortError') {
            break;
          }
        }
        if (attempt === 0) {
          await new Promise((resolve) => setTimeout(resolve, 600));
        }
      }

      if (!response) {
        throw lastError || new Error('Network unreachable');
      }

      const rawText = await response.text();
      let data: { reply?: string; error?: string; suggestHumanSupport?: boolean } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error('Invalid JSON response');
      }

      const rawReplyText =
        data.reply ||
        data.error ||
        "Je ne parviens pas à répondre pour le moment. Vous pouvez transmettre directement votre question au responsable de SolvaPact ci-contre.";
      const replyText = sanitizeDisplayText(rawReplyText);

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'model',
          text: replyText,
          suggestHumanSupport: Boolean(data.suggestHumanSupport || !response.ok),
          retryQuestion: !response.ok ? trimmed : undefined,
          isError: !response.ok,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          role: 'model',
          text: "Connexion momentanément interrompue avec SolvaSolution (délai dépassé ou serveur en cours de réveil). Vous pouvez réessayer votre question ou la transférer directement au responsable.",
          suggestHumanSupport: true,
          retryQuestion: trimmed,
          isError: true,
        },
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendToSolvaSolution(chatInput);
  };

  const handleSubmitHumanForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketError(null);

    if (!message.trim() || !name.trim() || !email.trim()) {
      setTicketError('Veuillez renseigner votre nom, votre e-mail et votre message.');
      return;
    }

    const subjectMap: Record<string, string> = {
      dossier: 'Aide concernant la préparation ou publication de dossier (29,99 €)',
      fidelite: 'Question sur le Compte Fidélité (39,99 € / EXP)',
      nego: 'Assistance sur une négociation ou un protocole sous seing privé',
      technique: 'Signalement technique sur la plateforme',
      autre: 'Demande transmise au responsable SolvaPact',
    };

    const transcript = includeAiTranscript ? buildTranscriptText() : undefined;
    const priorityPrefix = loyalty.isDiamond
      ? '[PRIORITAIRE · MEMBRE PRESTIGIEUX OFFICIEL] '
      : '';
    const subjectLine = `${priorityPrefix}[Support SolvaPact] ${subjectMap[subject] || "Demande d'aide"}`;
    const bodyContent = `Bonjour,${
      loyalty.isDiamond ? '\nStatut client : Membre Prestigieux Officiel Diamond (Traitement prioritaire)' : ''
    }\n\nNom : ${name}\nEmail : ${email}\nSujet : ${
      subjectMap[subject] || subject
    }\n\nMessage du client :\n${message}${
      transcript ? `\n\n--- Historique avec SolvaSolution (IA) ---\n${transcript}` : ''
    }\n\n---\nEnvoyé depuis le Centre d'Aide SolvaPact`;

    const mailtoUrl = `mailto:${ownerEmail}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyContent)}`;

    setTicketSubmitting(true);
    try {
      const res = await fetch('/api/support/ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: `${priorityPrefix}${subjectMap[subject] || subject}`,
          message: message.trim(),
          aiTranscript: transcript,
        }),
      });

      const data = (await res.json()) as { ticketId?: string; error?: string };
      if (!res.ok) {
        setTicketError(data.error || "Erreur lors de l'enregistrement de votre demande.");
        setTicketSubmitting(false);
        return;
      }

      setSubmittedTicket({
        ticketId: data.ticketId || `SP-SUP-${Math.floor(10000 + Math.random() * 90000)}`,
        mailtoUrl,
      });
    } catch {
      setSubmittedTicket({
        ticketId: `SP-SUP-${Math.floor(10000 + Math.random() * 90000)}`,
        mailtoUrl,
      });
    } finally {
      setTicketSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300">
          <Bot className="w-4 h-4 text-emerald-400" />
          <span>{t.help.heroBadge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t.help.heroTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
          {t.help.heroSubtitle}
        </p>
      </div>

      {/* Main Split: SolvaSolution AI Chatbox + Direct Human Escalation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: SolvaSolution AI Chatbox (7 cols) */}
        <div className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
          {/* Chat Header */}
          <div className="p-5 bg-slate-950 text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-white">SolvaSolution</h2>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    IA
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {formatEuro(BASE_PUBLICATION_PRICE)} · SolvaPact Madagascar
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleEscalateToHuman()}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-colors shrink-0 cursor-pointer"
            >
              {t.help.humanTitle}
            </button>
          </div>

          {/* Starter Questions */}
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="text-slate-500 font-semibold shrink-0 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </span>
            {t.help.starterQuestions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isAiThinking}
                onClick={() => sendToSolvaSolution(q)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Feed with Futuristic AI Backdrop */}
          <div className="relative h-[400px] bg-slate-950 overflow-hidden">
            {!backdropError && (
              <img
                src={solvaBackdrop}
                alt=""
                aria-hidden="true"
                onError={() => setBackdropError(true)}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-85 pointer-events-none select-none"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/45 to-slate-950/70 pointer-events-none"
            />

            <div className="relative z-10 h-full overflow-y-auto thin-scrollbar p-5 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] font-semibold text-slate-300 mb-1 drop-shadow-xs">
                    {m.role === 'user' ? currentUser?.firstName || t.help.userLabel : t.help.aiLabel}
                  </span>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-md ${
                      m.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-xs border border-emerald-400/30'
                        : 'bg-slate-900/90 backdrop-blur-md text-slate-100 rounded-tl-xs border border-emerald-400/25'
                    }`}
                  >
                    {m.text}
                  </div>

                  {m.role === 'model' && (m.suggestHumanSupport || m.retryQuestion) && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {m.retryQuestion && (
                        <button
                          type="button"
                          disabled={isAiThinking}
                          onClick={() => sendToSolvaSolution(m.retryQuestion!)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 shadow-sm"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Réessayer</span>
                        </button>
                      )}
                      {m.suggestHumanSupport && (
                        <button
                          type="button"
                          onClick={() => handleEscalateToHuman()}
                          className="px-3 py-1.5 rounded-lg bg-amber-50/95 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>{ownerEmail}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isAiThinking && (
                <div className="flex items-start gap-2">
                  <div className="px-4 py-3 rounded-2xl rounded-tl-xs bg-slate-900/90 backdrop-blur-md border border-emerald-400/30 text-xs text-emerald-200 flex items-center gap-2 shadow-md">
                    <div className="w-3.5 h-3.5 border-2 border-emerald-400/40 border-t-emerald-400 rounded-full animate-spin" />
                    <span>{t.help.thinking}</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleChatSubmit}
            className="p-4 border-t border-slate-200 bg-slate-50 flex items-center gap-2.5"
          >
            <input
              type="text"
              placeholder={t.help.inputPlaceholder}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button
              type="submit"
              disabled={isAiThinking || !chatInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
            >
              <span>{t.help.askBtn}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {onStartGuidedDossier && currentUser?.role !== 'investisseur' && (
            <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span className="text-[11px] text-slate-300">
                {t.help.guidedHint}
              </span>
              <button
                type="button"
                onClick={onStartGuidedDossier}
                className="sm:ml-auto px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.help.guidedBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: Direct Human Escalation Form (5 cols) */}
        <div id="human-support-form" className="lg:col-span-5 space-y-6">
          {/* Direct Email Box */}
          <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
                  Relais Humain Direct
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {t.help.humanTitle}
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t.help.humanSubtitle}
            </p>

            {loyalty.isDiamond && (
              <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-200 text-xs text-cyan-900 font-semibold">
                ✦ Traitement prioritaire activé · Votre statut Membre Prestigieux Officiel (Diamond) est transmis automatiquement avec votre ticket.
              </div>
            )}

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-slate-900 truncate">
                {ownerEmail}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.help.copiedBtn : t.help.copyBtn}</span>
              </button>
            </div>

            {submittedTicket ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span>Demande enregistrée ({submittedTicket.ticketId})</span>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Votre ticket a été sauvegardé avec succès pour le responsable de SolvaPact. Cliquez ci-dessous pour finaliser l'envoi direct par e-mail avec tout le récapitulatif pré-rempli :
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={submittedTicket.mailtoUrl}
                    target="_top"
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Envoyer par e-mail à {ownerEmail}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedTicket(null);
                      setMessage('');
                    }}
                    className="text-xs font-semibold text-emerald-900 underline cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitHumanForm} className="space-y-3.5">
                {ticketError && (
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{ticketError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Thomas Martin"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Votre e-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Objet de la demande *
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                  >
                    <option value="dossier">Préparation ou publication de dossier ({formatEuro(BASE_PUBLICATION_PRICE)})</option>
                    <option value="fidelite">Compte Fidélité ({formatEuro(LOYALTY_ACTIVATION_PRICE)}) & Paliers EXP</option>
                    <option value="nego">Négociation ou protocole sous seing privé</option>
                    <option value="technique">Problème technique</option>
                    <option value="autre">Question sans réponse de l'IA / Autre demande</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Votre message pour l'équipe humaine *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Expliquez votre situation afin que je puisse vous répondre personnellement..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <label className="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeAiTranscript}
                    onChange={(e) => setIncludeAiTranscript(e.target.checked)}
                    className="rounded border-slate-300 text-slate-900"
                  />
                  <span>Joindre mon échange avec SolvaSolution pour gagner du temps</span>
                </label>

                <button
                  type="submit"
                  disabled={ticketSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>
                    {ticketSubmitting
                      ? '...'
                      : t.help.sendBtn}
                  </span>
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                Réponse sous 24h ouvrées
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Confidentialité garantie
              </span>
            </div>
          </div>

          {/* Quick Shortcuts (Role-aware) */}
          <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-5 shadow-xl space-y-2.5 text-xs">
            <h4 className="font-bold text-slate-900">Accès rapides :</h4>
            {currentUser?.role === 'investisseur' ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateToTab('espace_investisseur')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-emerald-50 border border-emerald-200/70 flex items-center justify-between text-emerald-900 font-semibold cursor-pointer"
                >
                  <span>Espace Investisseur · Voir les projets à financer</span>
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToTab('suivi_investisseur')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-700 font-medium cursor-pointer"
                >
                  <span>Dossiers reçus en direct &amp; Négociations</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateToTab('publication')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-orange-50 border border-orange-200/70 flex items-center justify-between text-orange-800 font-semibold cursor-pointer"
                >
                  <span>Page Publication · Déposer et consulter les dossiers</span>
                  <ExternalLink className="w-3.5 h-3.5 text-orange-500" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateToTab('prendre_contact')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-700 font-medium cursor-pointer"
                >
                  <span>Prendre contact &amp; Annuaire des investisseurs</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onNavigateToTab('decouverte')}
              className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-700 font-medium cursor-pointer"
            >
              <span>Revoir le guide de découverte SolvaPact</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateToTab('simulateur')}
              className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-700 font-medium cursor-pointer"
            >
              <span>Calculateur gratuit de mensualités &amp; rendements</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center gap-2 text-slate-900">
          <HelpCircle className="w-5 h-5 text-slate-700" />
          <h3 className="text-xl font-bold">{t.help.faqTitle}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="p-4 bg-white rounded-xl border border-slate-200/80 space-y-2">
            <h4 className="font-bold text-slate-900">
              Combien coûte l'utilisation de SolvaPact ?
            </h4>
            <p className="text-slate-600 leading-relaxed text-xs">
              La création de compte, l'accès à la plateforme et la préparation de votre dossier sont <strong>100 % gratuits</strong>. Vous ne réglez <strong>{formatEuro(BASE_PUBLICATION_PRICE)}</strong> qu'au moment de publier votre dossier en ligne, sans aucun abonnement.
            </p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200/80 space-y-2">
            <h4 className="font-bold text-slate-900">
              Comment se passent la négociation et les virements ?
            </h4>
            <p className="text-slate-600 leading-relaxed text-xs">
              SolvaPact est exclusivement une plateforme de mise en relation. En cliquant sur « Négocier » sur un dossier publié, vous accédez aux coordonnées du créateur (e-mail / Gmail, téléphone, prénom, nom) pour <strong>négocier et effectuer vos transferts (MVola, Orange Money, virement) directement en dehors du site</strong>, 100 % net entre vous.
            </p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200/80 space-y-2">
            <h4 className="font-bold text-slate-900">
              Comment fonctionne le Compte Fidélité à {formatEuro(LOYALTY_ACTIVATION_PRICE)} ?
            </h4>
            <p className="text-slate-600 leading-relaxed text-xs">
              Pour un paiement unique de {formatEuro(LOYALTY_ACTIVATION_PRICE)}, chaque dossier publié vous rapporte <strong>+{EXP_PER_DOSSIER} EXP</strong> : 0 EXP dès l&apos;activation = Bronze (Membre Vérifié, -10 %), 20 EXP / 2 dossiers = Silver (Membre Fidèle, -17 %), 40 EXP / 4 dossiers = Gold (Membre Précieux, -23 %), 60 EXP / 6 dossiers = <strong>Diamond (Membre Prestigieux Officiel, -35 % soit 19,49 €, réduction encore plus grande jusqu&apos;à -50 % pendant les périodes de réduction, mise en avant et support prioritaires)</strong>.
            </p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200/80 space-y-2">
            <h4 className="font-bold text-slate-900">
              Les accords signés sur SolvaPact sont-ils légaux ?
            </h4>
            <p className="text-slate-600 leading-relaxed text-xs">
              Oui, les protocoles sont rédigés selon les articles <strong>1892</strong> et <strong>2044</strong> du Code Civil français sous seing privé, ayant force obligatoire entre les parties.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
