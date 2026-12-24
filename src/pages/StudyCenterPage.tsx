import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { INITIAL_QUIZ_QUESTIONS } from '../data/seed';
import { PATHWAY_LABELS } from '../i18n/translations';
import { PageHeader, Part2Notice } from '../components/ui';
import type { StudyPathwayId } from '../types/mizan';

type StudyTab = 'flashcards' | 'quiz' | 'exam';
const PATHWAYS: StudyPathwayId[] = [
  'foundations',
  'exams',
  'methodology',
  'memorization',
  'comprehension',
];

export const StudyCenterPage: React.FC = () => {
  const {
    language,
    flashcards,
    reviewFlashcard,
    quizStats,
    recordQuizAttempt,
    resetStudyProgress,
  } = useMizan();

  const [tab, setTab] = useState<StudyTab>('flashcards');
  const [pathway, setPathway] = useState<StudyPathwayId | 'all'>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  // Timed mock exam state (20 minutes)
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const filteredCards = useMemo(
    () => (pathway === 'all' ? flashcards : flashcards.filter((c) => c.pathwayId === pathway)),
    [flashcards, pathway]
  );

  const currentCard = filteredCards[cardIndex % Math.max(1, filteredCards.length)] || null;

  const filteredQuiz = useMemo(
    () =>
      pathway === 'all'
        ? INITIAL_QUIZ_QUESTIONS
        : INITIAL_QUIZ_QUESTIONS.filter((q) => q.pathwayId === pathway),
    [pathway]
  );

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleCardScore = (remembered: boolean) => {
    if (!currentCard) return;
    reviewFlashcard(currentCard.id, remembered);
    setShowAnswer(false);
    setCardIndex((i) => i + 1);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'الاسترجاع النشط والمراجعة المتباعدة' : language === 'en' ? 'Active recall & spaced repetition' : 'Rappel actif & révision espacée'}
        title={language === 'ar' ? 'مركز الدراسة والامتحانات' : language === 'en' ? 'Study & Exam Center' : 'Centre d’étude et d’examens'}
        subtitle={
          language === 'ar'
            ? 'بطاقات بحلول مخفية، اختبارات تفاعلية بتصحيح منهجي، وامتحان تجريبي مؤقت. تُحفظ النتيجة محلياً.'
            : language === 'en'
            ? 'Hidden-answer flashcards, interactive quizzes with reasoned feedback, and a timed mock exam saved locally.'
            : 'Cartes à réponse masquée, QCM / Vrai-Faux corrigés et examen blanc chronométré. Progression enregistrée localement.'
        }
        action={
          <button
            type="button"
            onClick={resetStudyProgress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-hairline)] text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {language === 'ar' ? 'إعادة التقدم' : language === 'en' ? 'Reset progress' : 'Réinitialiser'}
          </button>
        }
      />

      <Part2Notice
        lang={language}
        compact
        message={
          language === 'ar'
            ? 'توليد البطاقات تلقائياً من الدروس المرفوعة والمزامنة السحابية يُربطان في المرحلة الثانية.'
            : 'La génération automatique de fiches à partir de vos cours importés et la synchronisation multi-appareils seront connectées en Partie 2.'
        }
      />

      {/* Local progress strip */}
      <div className="grid gap-4 sm:grid-cols-3 border-y border-[var(--border-hairline)] py-5 text-sm">
        <div>
          <p className="text-xs text-[var(--ink-muted)]">
            {language === 'ar' ? 'أسئلة مجاب عنها' : language === 'en' ? 'Quiz attempts' : 'Questions traitées'}
          </p>
          <p className="mt-1 font-serif-display text-2xl font-semibold tabular-nums text-[var(--ink-primary)]">
            {quizStats.answered}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--ink-muted)]">
            {language === 'ar' ? 'إجابات صحيحة' : language === 'en' ? 'Correct answers' : 'Réponses exactes'}
          </p>
          <p className="mt-1 font-serif-display text-2xl font-semibold tabular-nums text-[var(--status-confirmed)]">
            {quizStats.correct}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--ink-muted)]">
            {language === 'ar' ? 'نقاط تحتاج مراجعة' : language === 'en' ? 'To review' : 'Points faibles programmés'}
          </p>
          <p className="mt-1 font-serif-display text-2xl font-semibold tabular-nums text-[var(--status-review)]">
            {quizStats.weakIds.length}
          </p>
        </div>
      </div>

      {/* Pathways filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setPathway('all');
            setCardIndex(0);
          }}
          className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap ${
            pathway === 'all'
              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
          }`}
        >
          {language === 'ar' ? 'جميع المسارات (5)' : language === 'en' ? 'All pathways (5)' : 'Tous les parcours (5)'}
        </button>
        {PATHWAYS.map((pw) => (
          <button
            key={pw}
            type="button"
            onClick={() => {
              setPathway(pw);
              setCardIndex(0);
              setShowAnswer(false);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border whitespace-nowrap ${
              pathway === pw
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {PATHWAY_LABELS[pw][language]}
          </button>
        ))}
      </div>

      {/* Mode tabs */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] w-fit" role="tablist">
        {(
          [
            ['flashcards', { fr: 'Cartes mémoire', ar: 'بطاقات الحفظ', en: 'Flashcards' }],
            ['quiz', { fr: 'QCM & Vrai/Faux', ar: 'اختبارات تفاعلية', en: 'Quizzes' }],
            ['exam', { fr: 'Examen chronométré', ar: 'امتحان مؤقت', en: 'Timed exam' }],
          ] as Array<[StudyTab, Record<'fr' | 'ar' | 'en', string>]>
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              tab === id
                ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-sm'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {lbl[language]}
          </button>
        ))}
      </div>

      {/* Tab 1: Active Recall Flashcards */}
      {tab === 'flashcards' && currentCard && (
        <div className="max-w-2xl space-y-4">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] tabular-nums">
              <span>{PATHWAY_LABELS[currentCard.pathwayId][language]}</span>
              <span>
                {language === 'ar' ? `الصندوق ${currentCard.box}/5 · المراجعة بعد ${currentCard.nextReviewDayOffset} يوم` : `Boîte ${currentCard.box}/5 · Prochaine révision : J+${currentCard.nextReviewDayOffset}`}
              </span>
            </div>

            <h2 className="font-serif-display text-2xl font-semibold leading-snug text-[var(--ink-primary)]">
              {currentCard.prompt[language]}
            </h2>

            {showAnswer ? (
              <div className="pt-5 border-t border-[var(--border-hairline)] space-y-3">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                  {currentCard.answer[language]}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">{currentCard.sourceNote[language]}</p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowAnswer(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                {language === 'ar' ? 'إظهار الإجابة' : language === 'en' ? 'Reveal answer' : 'Afficher la réponse'}
              </button>
            )}
          </div>

          {showAnswer && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowAnswer(false)}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                {language === 'ar' ? 'إخفاء' : language === 'en' ? 'Hide' : 'Masquer'}
              </button>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCardScore(false)}
                  className="px-4 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--status-missing)] hover:bg-[var(--status-missing-bg)]"
                >
                  {language === 'ar' ? 'أحتاج مراجعتها (اليوم)' : language === 'en' ? 'Review again' : 'À revoir (J+1)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCardScore(true)}
                  className="px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
                >
                  {language === 'ar' ? 'أتذكرها جيداً' : language === 'en' ? 'Got it' : 'Acquis'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Interactive QCM / True-False */}
      {tab === 'quiz' && (
        <div className="space-y-5 max-w-3xl">
          {filteredQuiz.map((q) => {
            const chosen = selectedAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;

            return (
              <article
                key={q.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
              >
                <p className="text-xs text-[var(--ink-muted)]">
                  {PATHWAY_LABELS[q.pathwayId][language]} · {q.referenceNote[language]}
                </p>
                <h2 className="font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
                  {q.question[language]}
                </h2>
                <div className="space-y-2">
                  {q.options?.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isRight = answered && idx === q.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          recordQuizAttempt(q.id, idx === q.correctIndex);
                        }}
                        className={`w-full text-start px-4 py-2.5 rounded-md border text-sm transition-colors ${
                          isRight
                            ? 'border-[var(--status-confirmed)] bg-[var(--status-confirmed-bg)] text-[var(--status-confirmed)] font-medium'
                            : isSelected && !correct
                            ? 'border-[var(--status-missing)] bg-[var(--status-missing-bg)] text-[var(--status-missing)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {opt[language]}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)] pt-3 border-t border-[var(--border-hairline)]">
                    <strong className={correct ? 'text-[var(--status-confirmed)]' : 'text-[var(--status-missing)]'}>
                      {correct
                        ? language === 'ar' ? 'إجابة صحيحة — ' : language === 'en' ? 'Correct — ' : 'Bonne réponse — '
                        : language === 'ar' ? 'إجابة غير صحيحة — ' : language === 'en' ? 'Incorrect — ' : 'À revoir — '}
                    </strong>
                    {q.explanation[language]}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 3: Timed Mock Exam */}
      {tab === 'exam' && (
        <div className="max-w-2xl rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
            <div>
              <h2 className="font-serif-display text-xl font-semibold text-[var(--ink-primary)]">
                {language === 'ar' ? 'محاكاة امتحان مؤقت (20 دقيقة)' : language === 'en' ? 'Timed mock exam (20 min)' : 'Examen blanc chronométré (20 min)'}
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-1">
                {language === 'ar'
                  ? 'تمرن على إدارة الوقت قبل الانتقال إلى الإجابة المنهجية.'
                  : 'Entraînez-vous à structurer un syllogisme juridique sous contrainte de temps.'}
              </p>
            </div>
            <div className="font-mono-ref text-3xl font-semibold text-[var(--accent)] tabular-nums">
              {mins}:{secs}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {timerRunning
                ? language === 'ar' ? 'إيقاف مؤقت' : language === 'en' ? 'Pause' : 'Pause'
                : language === 'ar' ? 'بدء' : language === 'en' ? 'Start' : 'Démarrer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(20 * 60);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {language === 'ar' ? 'إعادة الضبط' : language === 'en' ? 'Reset' : 'Réinitialiser'}
            </button>
          </div>

          <div className="space-y-2 pt-2">
            <label htmlFor="exam-essay" className="block text-xs font-medium text-[var(--ink-secondary)]">
              {language === 'ar'
                ? 'سؤال تحريري منهجي: اشرح لماذا لا يصح الخلط بين النص الرسمي والرأي الفقهي في الاستدلال القانوني.'
                : language === 'en'
                ? 'Essay prompt: Explain why official legal texts and scholarly doctrine must be kept distinct in legal reasoning.'
                : 'Sujet rédactionnel : Expliquez pourquoi il est indispensable de distinguer le texte officiel de la doctrine dans un raisonnement juridique.'}
            </label>
            <textarea
              id="exam-essay"
              rows={7}
              placeholder={language === 'ar' ? 'اكتب خطة وإجابة موجزة (مقدمة، قاعدة، تطبيق، خلاصة)...' : 'Rédigez votre plan structuré : Majeure, Mineure, Conclusion...'}
              className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--ink-primary)] resize-y"
            />
          </div>
        </div>
      )}
    </div>
  );
};
