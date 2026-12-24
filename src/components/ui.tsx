import React, { useState } from 'react';
import { BookOpen, Info } from 'lucide-react';
import type { Language } from '../types/mizan';
import { UI } from '../i18n/translations';

export const PageHeader: React.FC<{
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: React.ReactNode;
}> = ({ title, subtitle, eyebrow, action }) => (
  <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 mb-8 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0 max-w-3xl">
      {eyebrow && (
        <p className="text-xs font-medium tracking-wide text-[var(--brass)] mb-2">{eyebrow}</p>
      )}
      <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] [text-wrap:balance]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const Part2Notice: React.FC<{
  lang: Language;
  message: string;
  compact?: boolean;
}> = ({ lang, message, compact }) => (
  <div
    role="note"
    className={`flex items-start gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] ${
      compact ? 'px-3.5 py-2.5 text-xs' : 'p-4 text-sm'
    }`}
  >
    <Info className="h-4 w-4 shrink-0 mt-0.5 text-[var(--brass)]" aria-hidden="true" />
    <div className="min-w-0 leading-relaxed">
      <span className="font-semibold text-[var(--ink-primary)]">{UI.part2Tag[lang]}</span>
      <span className="mx-1.5 text-[var(--ink-muted)]" aria-hidden="true">
        ·
      </span>
      <span>{message}</span>
    </div>
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-12 text-center">
    <BookOpen className="h-7 w-7 text-[var(--ink-muted)] mb-3" aria-hidden="true" />
    <h3 className="text-base font-semibold text-[var(--ink-primary)]">{title}</h3>
    <p className="mt-1.5 max-w-md text-sm text-[var(--ink-secondary)]">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ImageWithFallback: React.FC<{
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}> = ({ src, alt, className = '', aspectClass = 'aspect-[16/9]' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--bg-subtle)] border border-[var(--border-hairline)] ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="text-center px-6">
          <BookOpen className="h-8 w-8 mx-auto text-[var(--brass)] mb-2" aria-hidden="true" />
          <p className="font-serif-display text-lg text-[var(--ink-secondary)]">MIZAN</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
};
