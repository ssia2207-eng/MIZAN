import React, { useState } from 'react';
import { Lock, UserPlus } from 'lucide-react';
import { useMizan } from '../context/MizanContext';
import { PageHeader, Part2Notice } from '../components/ui';

export const CollaborationPage: React.FC = () => {
  const { language, projects, invites, addInviteLocal, revokeInviteLocal } = useMizan();
  const [projectTitle, setProjectTitle] = useState(projects[0]?.title || '');
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState<'read' | 'comment' | 'edit'>('comment');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    addInviteLocal({
      projectTitle: projectTitle || projects[0]?.title || 'Projet MIZAN',
      email: email.trim(),
      permission,
    });
    setEmail('');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={language === 'ar' ? 'مساحة خاصة دون منتدى عام' : language === 'en' ? 'Private workspace — no public forum' : 'Partage privé uniquement — aucun forum public'}
        title={language === 'ar' ? 'التعاون الخاص' : language === 'en' ? 'Private Collaboration' : 'Collaboration privée'}
        subtitle={
          language === 'ar'
            ? 'مشاركة خاصة للمشاريع الأكاديمية والمراجع المرخصة مع صلاحيات القراءة والتعليق والتعديل.'
            : language === 'en'
            ? 'Private sharing for academic projects and permitted references with read, comment, and edit permissions.'
            : 'Partagez des projets académiques et références autorisées par invitation privée avec permissions contrôlées.'
        }
      />

      <Part2Notice
        lang={language}
        message={
          language === 'ar'
            ? 'إرسال الدعوات الفعلية والتحقق من الصلاحيات على الخادم يُفعّلان في المرحلة الثانية. لا يصبح أي محتوى خاص عاماً دون موافقة صاحبه.'
            : language === 'en'
            ? 'Sending invitations and server-side permission checks activate in Part 2. Private content never becomes public without owner consent.'
            : 'L’envoi réel d’invitations, le retrait instantané des accès côté serveur et le signalement d’abus seront connectés en Partie 2. Aucun contenu privé ne devient public sans accord du propriétaire.'
        }
      />

      <form
        onSubmit={handleInvite}
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
      >
        <h2 className="flex items-center gap-2 font-serif-display text-lg font-semibold text-[var(--ink-primary)]">
          <UserPlus className="h-4 w-4 text-[var(--brass)]" aria-hidden="true" />
          {language === 'ar' ? 'تحضير دعوة خاصة' : language === 'en' ? 'Prepare a private invitation' : 'Préparer une invitation privée'}
        </h2>
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="col-proj" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'المشروع' : 'Projet académique'}
            </label>
            <select
              id="col-proj"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-4">
            <label htmlFor="col-email" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'البريد الإلكتروني للمتعاون' : 'E-mail du collaborateur'}
            </label>
            <input
              id="col-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@universite.dz"
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="col-perm" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
              {language === 'ar' ? 'الصلاحية' : 'Permission'}
            </label>
            <select
              id="col-perm"
              value={permission}
              onChange={(e) => setPermission(e.target.value as 'read' | 'comment' | 'edit')}
              className="w-full h-10 px-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--ink-primary)]"
            >
              <option value="read">{language === 'ar' ? 'قراءة' : 'Lecture'}</option>
              <option value="comment">{language === 'ar' ? 'تعليق' : 'Commentaire'}</option>
              <option value="edit">{language === 'ar' ? 'تعديل' : 'Modification'}</option>
            </select>
          </div>
          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              className="w-full h-10 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-hover)]"
            >
              {language === 'ar' ? 'إضافة محلياً' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </form>

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
          <Lock className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
          {language === 'ar' ? 'الدعوات المحضرة محلياً' : 'Invitations préparées (aperçu local)'}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-start">
            <thead className="bg-[var(--bg-subtle)] text-xs text-[var(--ink-secondary)]">
              <tr>
                <th className="text-start px-5 py-3 font-medium">{language === 'ar' ? 'المشروع' : 'Projet'}</th>
                <th className="text-start px-5 py-3 font-medium">E-mail</th>
                <th className="text-start px-5 py-3 font-medium">{language === 'ar' ? 'الصلاحية' : 'Permission'}</th>
                <th className="text-start px-5 py-3 font-medium">{language === 'ar' ? 'الحالة' : 'Statut'}</th>
                <th className="text-end px-5 py-3 font-medium">{language === 'ar' ? 'إجراء' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-xs">
              {invites.map((inv) => (
                <tr key={inv.id}>
                  <td className="px-5 py-3.5 text-[var(--ink-primary)] font-medium">{inv.projectTitle}</td>
                  <td className="px-5 py-3.5 text-[var(--ink-secondary)]">{inv.email}</td>
                  <td className="px-5 py-3.5 text-[var(--ink-secondary)]">{inv.permission}</td>
                  <td className="px-5 py-3.5 text-[var(--ink-muted)]">{inv.status}</td>
                  <td className="px-5 py-3.5 text-end">
                    {inv.status !== 'revoked' ? (
                      <button
                        type="button"
                        onClick={() => revokeInviteLocal(inv.id)}
                        className="text-[var(--status-missing)] hover:underline"
                      >
                        {language === 'ar' ? 'سحب الإذن' : 'Retirer'}
                      </button>
                    ) : (
                      <span className="text-[var(--ink-muted)]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
