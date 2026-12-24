import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, Send, WifiOff } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { UI } from '../i18n/translations';
import { PageHeader, Part2Notice } from '../components/ui';

type AssistantMode = 'article' | 'case' | 'summary' | 'compare' | 'methodology';

interface LocalPromptEntry {
  id: string;
  mode: AssistantMode;
  prompt: string;
  createdAt: string;
}

const MODES: Array<{ id: AssistantMode; label: Record<'fr' | 'ar' | 'en', string> }> = [
  { id: 'article', label: { fr: 'Expliquer un article', ar: 'شرح مادة قانونية', en: 'Explain an article' } },
  { id: 'case', label: { fr: 'Analyser une décision', ar: 'تحليل قرار قضائي', en: 'Analyze a ruling' } },
  { id: 'summary', label: { fr: 'Résumer un document', ar: 'تلخيص وثيقة', en: 'Summarize a document' } },
  { id: 'compare', label: { fr: 'Comparer des textes', ar: 'مقارنة النصوص', en: 'Compare texts' } },
  { id: 'methodology', label: { fr: 'Plan & méthodologie', ar: 'خطة ومنهجية', en: 'Outline & methodology' } },
];

export const AssistantPage: React.FC = () => {
  const { language, isOnline, recordHistory } = useMizan();
  const [mode, setMode] = useState<AssistantMode>('article');
  const [draft, setDraft] = useState('');
  const [useLibrary, setUseLibrary] = useState(true);
  const [useWeb, setUseWeb] = useState(false);
  const [queue, setQueue] = useState<LocalPromptEntry[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setQueue((prev) => [
      {
        id: `msg-${Date.now()}`,
        mode,
        prompt: trimmed,
        createdAt: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
    recordHistory({
      type: 'assistant',
      label: trimmed.slice(0, 60),
      page: 'assistant',
    });
    setDraft('');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'مساعد موثق بالمصادر' : language === 'en' ? 'Source-aware assistant' : 'Assistance documentée et sourcée'}
        title={language === 'ar' ? 'مساعد ميزان الذكي' : language === 'en' ? 'MIZAN Intelligent Assistant' : 'Assistant intelligent MIZAN'}
        subtitle={
          language === 'ar'
            ? 'مصمم للتمييز بين النص الرسمي والتحليل الفقهي مع الإشارة الصريحة إلى حالات عدم التوفر أو التعارض.'
            : language === 'en'
            ? 'Designed to distinguish official texts from doctrine and explicitly surface missing or conflicting sources.'
            : 'Conçu pour distinguer texte officiel, analyse et doctrine, citer ses sources et signaler explicitement toute absence de source fiable.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'لم يُربط نموذج الذكاء الاصطناعي بعد (المرحلة 2). لا تُولّد هذه الواجهة أي إجابات قانونية وهمية: تُحفظ أسئلتك هنا كنماذج تحضيرية فقط.'
            : language === 'en'
            ? 'The AI model is not yet connected (Part 2). This interface never fabricates legal answers: submitted prompts are queued locally as preparation only.'
            : 'Le service IA (Gemini côté serveur) n’est pas encore connecté (Partie 2). Aucune réponse juridique simulée n’est générée : vos questions restent en attente locale uniquement.'
        }
      />

      {!isOnline && (
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--status-review-bg)] px-4 py-3 text-sm text-[var(--status-review)]">
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {language === 'ar'
              ? 'أنت غير متصل بالإنترنت. خدمات المساعد والبحث على الويب تتطلب اتصالاً.'
              : language === 'en'
              ? 'You are offline. AI assistant and web search require an internet connection.'
              : 'Vous êtes hors ligne. Les fonctions IA et la recherche en ligne nécessitent une connexion Internet.'}
          </span>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Main conversation workspace */}
        <div className="lg:col-span-8 space-y-6">
          {/* Mode selector */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Mode d'assistance">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
                  mode === m.id
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {m.label[language]}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4"
          >
            <label htmlFor="assistant-input" className="block text-sm font-medium text-[var(--ink-primary)]">
              {language === 'ar' ? 'اطرح سؤالك القانوني أو الأكاديمي' : language === 'en' ? 'Enter your legal or academic question' : 'Formulez votre question juridique ou académique'}
            </label>
            <textarea
              id="assistant-input"
              rows={4}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'مثال: اشرح الفرق بين الإلغاء الصريح والإلغاء الضمني مع ذكر المنهجية...'
                  : 'Ex. Expliquez la méthodologie d’un commentaire d’arrêt ou la différence entre abrogation expresse et tacite...'
              }
              className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] resize-y"
            />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-secondary)]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useLibrary}
                    onChange={(e) => setUseLibrary(e.target.checked)}
                    className="accent-[var(--accent)]"
                  />
                  <span>
                    {language === 'ar' ? 'البحث في المكتبة' : language === 'en' ? 'Search library' : 'Bibliothèque MIZAN'}
                  </span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useWeb}
                    onChange={(e) => setUseWeb(e.target.checked)}
                    className="accent-[var(--accent)]"
                  />
                  <span>
                    {language === 'ar' ? 'مصادر الويب الرسمية (المرحلة 2)' : language === 'en' ? 'Official web sources (Part 2)' : 'Recherche web officielle (Partie 2)'}
                  </span>
                </label>
              </div>
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)] disabled:opacity-40 whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                {language === 'ar' ? 'تحضير السؤال' : language === 'en' ? 'Queue prompt' : 'Préparer la demande'}
              </button>
            </div>
          </form>

          {/* Local queue of prompts */}
          <div className="space-y-4">
            {queue.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-8 text-center text-sm text-[var(--ink-muted)]">
                {language === 'ar'
                  ? 'لا توجد أسئلة محضرة بعد. ستظهر كل إجابة مستقبلية في المرحلة الثانية مع مصادرها وحالة موثوقيتها.'
                  : 'Aucune question préparée pour le moment. En Partie 2, chaque réponse affichera ses sources, liens originaux, date de vérification et distinction texte officiel / doctrine.'}
              </div>
            ) : (
              queue.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
                    <span>{MODES.find((m) => m.id === item.mode)?.label[language]}</span>
                    <span className="tabular-nums">{item.createdAt}</span>
                  </div>
                  <p className="text-sm font-medium text-[var(--ink-primary)] whitespace-pre-wrap">
                    {item.prompt}
                  </p>
                  <div className="pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)]">
                    <span className="font-semibold text-[var(--status-review)]">
                      {language === 'ar'
                        ? 'بانتظار الربط بخدمة الذكاء الاصطناعي (المرحلة 2)'
                        : language === 'en'
                        ? 'Pending AI service connection (Part 2)'
                        : 'En attente du service IA serveur (Partie 2)'}
                    </span>
                    <span className="mx-1.5 text-[var(--ink-muted)]" aria-hidden="true">·</span>
                    <span>
                      {language === 'ar'
                        ? 'لا تُعرض أي إجابة مختلقة.'
                        : language === 'en'
                        ? 'No fabricated answer is displayed.'
                        : 'Aucune réponse inventée n’est affichée.'}
                    </span>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        {/* Reliability Protocol Sidebar */}
        <aside className="lg:col-span-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-5">
          <div>
            <h2 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
              {language === 'ar' ? 'معايير الموثوقية الإلزامية' : language === 'en' ? 'Mandatory reliability states' : 'États de fiabilité obligatoires'}
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)] leading-relaxed">
              {language === 'ar'
                ? 'تصنف كل إجابة قانونية مستقبلية في إحدى الحالات الثلاث:'
                : 'Chaque réponse juridique future distinguera explicitement trois états :'}
            </p>
          </div>

          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--status-confirmed-bg)] text-[var(--status-confirmed)]">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>{language === 'ar' ? '1. معلومة مؤكدة' : language === 'en' ? '1. Confirmed' : '1. Information confirmée'}</strong> —{' '}
                {language === 'ar' ? 'مرجع رسمي وتاريخ تحقق واضح.' : 'source officielle et date de vérification.'}
              </span>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--status-review-bg)] text-[var(--status-review)]">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>{language === 'ar' ? '2. تحتاج إلى تحقق' : language === 'en' ? '2. Needs review' : '2. Nécessite vérification'}</strong> —{' '}
                {language === 'ar' ? 'خلاف فقهي أو نص قيد المراجعة.' : 'doctrine, contradiction ou texte à confirmer.'}
              </span>
            </li>
            <li className="flex items-start gap-2.5 p-3 rounded-lg bg-[var(--status-missing-bg)] text-[var(--status-missing)]">
              <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>{language === 'ar' ? '3. غياب مصدر موثوق' : language === 'en' ? '3. No reliable source' : '3. Absence de source fiable'}</strong> —{' '}
                {language === 'ar' ? 'يُصرّح بذلك دون اختلاق أي نص.' : 'déclaration explicite sans invention.'}
              </span>
            </li>
          </ul>

          <p className="pt-4 border-t border-[var(--border-hairline)] text-xs leading-relaxed text-[var(--ink-muted)]">
            {UI.disclaimerLegal[language]}
          </p>
        </aside>
      </div>
    </div>
  );
};
