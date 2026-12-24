import React, { useState } from 'react';
import { FileText, Upload } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { countWords, detectMissingCitations, validateLegalUpload } from '../utils/logic';
import { PageHeader, Part2Notice } from '../components/ui';

interface AnalyzedLocalFile {
  name: string;
  sizeBytes: number;
  extension: string;
  canReadTextLocally: boolean;
  textPreview?: string;
  wordCount?: number;
  unreferencedMentions?: string[];
}

export const AnalysisPage: React.FC = () => {
  const { language, recordHistory } = useMizan();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [files, setFiles] = useState<AnalyzedLocalFile[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const chosen = e.target.files?.[0];
    if (!chosen) return;

    const check = validateLegalUpload({ name: chosen.name, size: chosen.size });
    if (!check.valid) {
      if (check.reason === 'unsupported_type') {
        setErrorMsg(
          language === 'ar'
            ? 'صيغة غير مدعومة. الصيغ المقبولة: PDF, DOC, DOCX, TXT, MD.'
            : language === 'en'
            ? 'Unsupported format. Allowed: PDF, DOC, DOCX, TXT, MD.'
            : 'Format non pris en charge. Formats autorisés : PDF, DOC, DOCX, TXT, MD.'
        );
      } else if (check.reason === 'file_too_large') {
        setErrorMsg(
          language === 'ar'
            ? 'حجم الملف يتجاوز الحد الأقصى (15 ميغابايت).'
            : language === 'en'
            ? 'File size exceeds the 15 MB limit.'
            : 'La taille du fichier dépasse la limite de 15 Mo.'
        );
      } else {
        setErrorMsg(
          language === 'ar' ? 'الملف فارغ.' : language === 'en' ? 'The file is empty.' : 'Le fichier sélectionné est vide.'
        );
      }
      e.target.value = '';
      return;
    }

    const record: AnalyzedLocalFile = {
      name: chosen.name,
      sizeBytes: chosen.size,
      extension: check.extension,
      canReadTextLocally: check.canReadTextLocally,
    };

    if (check.canReadTextLocally) {
      const text = await chosen.text();
      record.textPreview = text.slice(0, 2500);
      record.wordCount = countWords(text);
      record.unreferencedMentions = detectMissingCitations(text).slice(0, 5);
    }

    setFiles((prev) => [record, ...prev]);
    recordHistory({ type: 'document', label: chosen.name, page: 'analysis' });
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'استيراد وفحص الوثائق' : language === 'en' ? 'Document intake & review' : 'Importation & analyse documentaire'}
        title={language === 'ar' ? 'تحليل الوثائق' : language === 'en' ? 'Document Analysis' : 'Analyse réelle des documents'}
        subtitle={
          language === 'ar'
            ? 'تحقق محلي من صيغة وحجم ملفات PDF وWord والنصوص، وقراءة فورية للملفات النصية (.txt, .md).'
            : language === 'en'
            ? 'Local format and size validation for PDF, Word, and text files, with immediate local reading for .txt and .md documents.'
            : 'Validation locale du format et de la taille (PDF, Word, TXT, MD) avec lecture immédiate des fichiers texte en local.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'استخراج نصوص PDF/Word وOCR والتلخيص الذكي وحفظ الملفات الخاصة ستُربط بالخادم في المرحلة الثانية. لا يُرفع أي ملف خارج جهازك في المرحلة الأولى.'
            : language === 'en'
            ? 'PDF/Word parsing, OCR, structured AI summaries, and private file storage connect server-side in Part 2. No file leaves your device in Part 1.'
            : 'L’extraction PDF/Word, l’OCR, les résumés IA structurés, l’extraction de tableaux et le stockage privé sécurisé seront connectés en Partie 2. Aucun fichier ne quitte votre appareil actuellement.'
        }
      />

      {/* Upload drop zone */}
      <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-12 text-center cursor-pointer hover:border-[var(--accent)] transition-colors">
        <Upload className="h-7 w-7 text-[var(--brass)] mb-3" aria-hidden="true" />
        <span className="text-sm font-semibold text-[var(--ink-primary)]">
          {language === 'ar'
            ? 'اختر ملف PDF أو Word أو نصي للفحص المحلي'
            : language === 'en'
            ? 'Choose a PDF, Word, or text file to inspect locally'
            : 'Sélectionner un fichier PDF, Word ou texte (max 15 Mo)'}
        </span>
        <span className="mt-1 text-xs text-[var(--ink-muted)]">
          .pdf · .doc · .docx · .txt · .md
        </span>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt,.md"
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>

      {errorMsg && (
        <p
          role="alert"
          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--status-missing-bg)] px-4 py-3 text-sm text-[var(--status-missing)]"
        >
          {errorMsg}
        </p>
      )}

      {/* Analyzed files list */}
      {files.length > 0 && (
        <div className="space-y-5">
          {files.map((f, idx) => (
            <article
              key={`${f.name}-${idx}`}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-semibold text-[var(--ink-primary)]">{f.name}</h2>
                    <p className="text-xs text-[var(--ink-muted)] tabular-nums mt-0.5">
                      {f.extension.toUpperCase()} · {(f.sizeBytes / 1024).toFixed(1)} Ko
                      {typeof f.wordCount === 'number' ? ` · ${f.wordCount} mots` : ''}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[var(--status-confirmed)]">
                  {language === 'ar' ? 'تم التحقق من الصيغة والحجم' : language === 'en' ? 'Format & size validated' : 'Format et taille validés'}
                </span>
              </div>

              {f.canReadTextLocally && f.textPreview ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold text-[var(--ink-secondary)] mb-1.5">
                      {language === 'ar' ? 'معاينة المحتوى النصي المحلي' : language === 'en' ? 'Local text preview' : 'Aperçu du texte extrait localement'}
                    </h3>
                    <pre className="whitespace-pre-wrap rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 text-xs leading-relaxed text-[var(--ink-primary)] max-h-60 overflow-y-auto font-sans">
                      {f.textPreview}
                    </pre>
                  </div>

                  {f.unreferencedMentions && f.unreferencedMentions.length > 0 && (
                    <div className="rounded-lg bg-[var(--status-review-bg)] p-4 text-xs text-[var(--status-review)] space-y-1.5">
                      <p className="font-semibold">
                        {language === 'ar'
                          ? 'مقاطع قد تحتاج إلى توثيق مرجعي:'
                          : language === 'en'
                          ? 'Passages that may require citation:'
                          : 'Passages locaux mentionnant une norme sans référence explicite :'}
                      </p>
                      <ul className="list-disc ps-5 space-y-1">
                        {f.unreferencedMentions.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {language === 'ar'
                    ? 'تم قبول الملف بنجاح. سيتم تفعيل استخراج نص PDF/Word وOCR وتقسيم الفصول والأسئلة الموثقة برقم الصفحة عند ربط الخادم في المرحلة الثانية.'
                    : language === 'en'
                    ? 'File validated locally. PDF/Word parsing, OCR, chapter breakdown, and page-grounded Q&A will run server-side in Part 2.'
                    : 'Fichier validé localement. L’extraction complète des pages PDF/Word, l’OCR, le résumé structuré et les questions-réponses avec références de pages seront traités côté serveur en Partie 2.'}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
