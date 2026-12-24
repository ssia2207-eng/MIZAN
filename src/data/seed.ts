import type {
  AppNotification,
  ApprovalRequest,
  CollaborationInvite,
  DictionaryEntry,
  LibraryDocument,
  OfficialSourceRecord,
  ResearchProject,
  StudyFlashcard,
  StudyQuizQuestion,
} from '../types/mizan';

export const HERO_IMAGES = {
  libraryHero: '/src/assets/images/mizan_hero_library_1798105779473.jpg',
  legalCodex: '/src/assets/images/mizan_legal_codex_1798105778471.jpg',
  studyDesk: '/src/assets/images/mizan_study_desk_1798105779351.jpg',
};

/**
 * Notice: No fabricated laws, decrees, article numbers, or court rulings are
 * presented as official here. Entries marked `isIllustrativeStructure: true`
 * demonstrate the document model, hybrid storage, and lifecycle comparison UI
 * until the verified documentary database is connected in Part 2.
 */
export const STRUCTURAL_DOCUMENTS: LibraryDocument[] = [
  {
    id: 'tpl-constitution-dz',
    category: 'constitution',
    title: {
      fr: 'Fiche modèle — Texte constitutionnel (Algérie)',
      ar: 'بطاقة نموذجية — النص الدستوري (الجزائر)',
      en: 'Template record — Constitutional text (Algeria)',
    },
    referenceCode: 'TPL-CONST-DZ',
    issuer: {
      fr: 'Source officielle à vérifier (JORADP)',
      ar: 'المصدر الرسمي قيد التوثيق (الجريدة الرسمية)',
      en: 'Official source pending verification (JORADP)',
    },
    dateIssued: '2020-12-30',
    domain: {
      fr: 'Droit constitutionnel',
      ar: 'القانون الدستوري',
      en: 'Constitutional law',
    },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Modèle de fiche pour la Constitution algérienne : les articles officiels complets et leur historique consolidé seront importés et vérifiés en Partie 2 depuis le Journal officiel.',
      ar: 'نموذج بطاقة للدستور الجزائري: سيتم استيراد المواد الرسمية الكاملة وسجلها المحيّن وتوثيقها في المرحلة الثانية من الجريدة الرسمية.',
      en: 'Template card for the Algerian Constitution: full verified articles and consolidated amendment history will be imported in Part 2 from the Official Gazette.',
    },
    excerptOrNote: {
      fr: 'Contenu intégral volontairement non renseigné dans la Partie 1 afin de n’afficher aucun texte constitutionnel non vérifié. Utilisez le lien officiel ci-dessus pour consulter la publication authentique.',
      ar: 'لم يُدرج النص الكامل عمدًا في المرحلة الأولى تفاديًا لأي نص غير موثق. استخدم الرابط الرسمي أعلاه للاطلاع على النشر الأصلي.',
      en: 'Full text intentionally omitted in Part 1 to avoid showing any unverified constitutional text. Use the official link above to consult the authentic publication.',
    },
    isIllustrativeStructure: true,
    lifecycle: [
      {
        id: 'lc-1',
        date: '2020-12-30',
        type: 'original',
        label: {
          fr: 'Version de référence (emplacement)',
          ar: 'النسخة المرجعية (هيكلية)',
          en: 'Reference version (placeholder)',
        },
        summary: {
          fr: 'Emplacement réservé à l’édition publiée au Journal officiel après vérification documentaire.',
          ar: 'موضع مخصص للنسخة المنشورة في الجريدة الرسمية بعد التحقق التوثيقي.',
          en: 'Slot reserved for the edition published in the Official Gazette after verification.',
        },
        contentPreview: {
          fr: '[Texte intégral connecté en Partie 2 — source : JORADP]',
          ar: '[النص الكامل يُربط في المرحلة 2 — المصدر: الجريدة الرسمية]',
          en: '[Full text connected in Part 2 — source: JORADP]',
        },
        referenceNote: 'À vérifier / Pending verification',
      },
      {
        id: 'lc-2',
        date: '2024-01-01',
        type: 'complement',
        label: {
          fr: 'Suivi des textes d’application (exemple de flux)',
          ar: 'متابعة النصوص التطبيقية (مثال لمسار العمل)',
          en: 'Implementing texts tracking (workflow example)',
        },
        summary: {
          fr: 'Démontre la comparaison chronologique entre version de base et compléments approuvés par l’administration.',
          ar: 'يوضح المقارنة الزمنية بين النسخة الأساسية والنصوص المكملة المعتمدة إداريًا.',
          en: 'Demonstrates chronological comparison between a base version and approved supplements.',
        },
        contentPreview: {
          fr: '[Comparaison côte à côte alimentée en Partie 2 après validation administrative]',
          ar: '[مقارنة جنباً إلى جنب تُفعّل في المرحلة 2 بعد المصادقة الإدارية]',
          en: '[Side-by-side comparison enabled in Part 2 after administrative approval]',
        },
        referenceNote: 'Structure uniquement / Structure only',
      },
    ],
  },
  {
    id: 'tpl-law-civil',
    category: 'laws',
    title: {
      fr: 'Fiche modèle — Code / Loi organique ou ordinaire',
      ar: 'بطاقة نموذجية — تقنين / قانون عضوي أو عادي',
      en: 'Template record — Code / Organic or Ordinary Law',
    },
    referenceCode: 'TPL-LOI-001',
    issuer: {
      fr: 'Secrétariat général du Gouvernement (à indexer)',
      ar: 'الأمانة العامة للحكومة (قيد الفهرسة)',
      en: 'General Secretariat of Government (to index)',
    },
    dateIssued: '2023-05-15',
    domain: { fr: 'Droit civil & commercial', ar: 'القانون المدني والتجاري', en: 'Civil & commercial law' },
    verificationStatus: 'template',
    storageMode: 'full_text_allowed',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Illustre le stockage hybride autorisé pour les textes législatifs publics : affichage du texte intégral lorsque la licence et la vérification administrative sont validées.',
      ar: 'يوضح نموذج التخزين الهجين المسموح به للنصوص التشريعية العامة عند توفر الترخيص والتوثيق الإداري.',
      en: 'Illustrates authorized hybrid storage for public statutes once licensing and administrative verification are confirmed.',
    },
    excerptOrNote: {
      fr: 'Aucune disposition législative fictive n’est saisie ici. En Partie 2, chaque article sera relié à son numéro officiel, sa date d’effet et ses éventuelles modifications.',
      ar: 'لا تتضمن هذه البطاقة أي مواد قانونية وهمية. في المرحلة الثانية سيُربط كل نص برقمه الرسمي وتاريخ سريانه وتعديلاته.',
      en: 'No fictional statutory provisions are entered here. In Part 2, each article links to its official number, effective date, and amendments.',
    },
    isIllustrativeStructure: true,
    lifecycle: [
      {
        id: 'lc-law-1',
        date: '2021-06-10',
        type: 'original',
        label: {
          fr: 'Promulgation initiale (structure)',
          ar: 'الإصدار الأولي (نموذج)',
          en: 'Initial promulgation (structure)',
        },
        summary: {
          fr: 'Point d’entrée historique d’un texte de loi dans le cycle de vie MIZAN.',
          ar: 'نقطة البداية التاريخية للنص القانوني ضمن دورة الحياة في ميزان.',
          en: 'Historical entry point of a statute in MIZAN’s lifecycle tracker.',
        },
        contentPreview: {
          fr: '[Texte original — à importer depuis source officielle vérifiée]',
          ar: '[النص الأصلي — يُستورد من مصدر رسمي موثق]',
          en: '[Original text — to import from verified official source]',
        },
        referenceNote: 'Structure uniquement',
      },
      {
        id: 'lc-law-2',
        date: '2023-05-15',
        type: 'modification',
        label: {
          fr: 'Loi modificative (structure)',
          ar: 'قانون معدل (نموذج)',
          en: 'Amending law (structure)',
        },
        summary: {
          fr: 'Montre comment une modification ultérieure s’attache à l’article concerné sans effacer la version antérieure.',
          ar: 'يوضح كيفية ربط التعديل اللاحق بالمادة المعنية دون محو النسخة السابقة.',
          en: 'Shows how a later amendment attaches to an article without erasing the prior version.',
        },
        contentPreview: {
          fr: '[Texte modifié — avec comparaison des différences après validation]',
          ar: '[النص المعدل — مع عرض الفروقات بعد المصادقة]',
          en: '[Amended text — with diff comparison after approval]',
        },
        referenceNote: 'Structure uniquement',
      },
    ],
  },
  {
    id: 'tpl-ordinance',
    category: 'ordinances',
    title: {
      fr: 'Fiche modèle — Ordonnance présidentielle',
      ar: 'بطاقة نموذجية — أمر رئاسي',
      en: 'Template record — Presidential Ordinance',
    },
    referenceCode: 'TPL-ORD-001',
    issuer: {
      fr: 'Présidence de la République (à indexer)',
      ar: 'رئاسة الجمهورية (قيد الفهرسة)',
      en: 'Presidency of the Republic (to index)',
    },
    dateIssued: '2022-03-01',
    domain: { fr: 'Droit public', ar: 'القانون العام', en: 'Public law' },
    verificationStatus: 'template',
    storageMode: 'full_text_allowed',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Structure destinée aux ordonnances publiées au Journal officiel avec suivi des approbations parlementaires et abrogations.',
      ar: 'بنية مخصصة للأوامر المنشورة في الجريدة الرسمية مع تتبع المصادقة والإلغاء.',
      en: 'Structure for ordinances published in the Official Gazette with tracking for ratification and repeals.',
    },
    excerptOrNote: {
      fr: 'Modèle d’affichage prêt pour la base de données Partie 2.',
      ar: 'نموذج عرض جاهز للربط بقاعدة البيانات في المرحلة الثانية.',
      en: 'Display model ready for the Part 2 database.',
    },
    isIllustrativeStructure: true,
    lifecycle: [
      {
        id: 'lc-ord-1',
        date: '2022-03-01',
        type: 'original',
        label: { fr: 'Publication initiale', ar: 'النشر الأولي', en: 'Initial publication' },
        summary: {
          fr: 'Enregistrement de la date et du numéro du Journal officiel.',
          ar: 'تسجيل تاريخ وعدد الجريدة الرسمية.',
          en: 'Recording the Official Gazette date and issue number.',
        },
        contentPreview: {
          fr: '[À connecter à la base officielle]',
          ar: '[بانتظار الربط بالقاعدة الرسمية]',
          en: '[Pending official database connection]',
        },
        referenceNote: 'Structure uniquement',
      },
    ],
  },
  {
    id: 'tpl-decree',
    category: 'decrees',
    title: {
      fr: 'Fiche modèle — Décret présidentiel ou exécutif',
      ar: 'بطاقة نموذجية — مرسوم رئاسي أو تنفيذي',
      en: 'Template record — Presidential or Executive Decree',
    },
    referenceCode: 'TPL-DEC-001',
    issuer: {
      fr: 'Journal officiel de la République algérienne',
      ar: 'الجريدة الرسمية للجمهورية الجزائرية',
      en: 'Official Gazette of Algeria',
    },
    dateIssued: '2024-02-12',
    domain: { fr: 'Droit administratif', ar: 'القانون الإداري', en: 'Administrative law' },
    verificationStatus: 'template',
    storageMode: 'full_text_allowed',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Format de référence pour les décrets d’application liés à une loi cadre.',
      ar: 'صيغة مرجعية للمراسيم التنفيذية المرتبطة بالقوانين الإطار.',
      en: 'Reference format for implementing decrees linked to parent legislation.',
    },
    excerptOrNote: {
      fr: 'Les décrets réels seront indexés uniquement après validation de leur provenance.',
      ar: 'ستُفهرس المراسيم الحقيقية فقط بعد التحقق من مصدرها.',
      en: 'Actual decrees will be indexed only after provenance verification.',
    },
    isIllustrativeStructure: true,
    lifecycle: [
      {
        id: 'lc-dec-1',
        date: '2024-02-12',
        type: 'original',
        label: { fr: 'Version initiale', ar: 'النسخة الأولى', en: 'Initial version' },
        summary: {
          fr: 'Suivi réglementaire lié au texte supérieur.',
          ar: 'متابعة تنظيمية مرتبطة بالنص الأعلى.',
          en: 'Regulatory tracking linked to the parent statute.',
        },
        contentPreview: {
          fr: '[Texte non renseigné — aperçu de structure]',
          ar: '[نص غير مدرج — نموذج هيكلي]',
          en: '[Text omitted — structural preview]',
        },
        referenceNote: 'Structure uniquement',
      },
    ],
  },
  {
    id: 'tpl-order',
    category: 'orders',
    title: {
      fr: 'Fiche modèle — Arrêté ministériel ou interministériel',
      ar: 'بطاقة نموذجية — قرار وزاري أو وزاري مشترك',
      en: 'Template record — Ministerial Order',
    },
    referenceCode: 'TPL-ARR-001',
    issuer: { fr: 'Ministère compétent (à préciser)', ar: 'الوزارة المختصة (تُحدد لاحقاً)', en: 'Competent Ministry' },
    dateIssued: '2024-04-05',
    domain: { fr: 'Réglementation sectorielle', ar: 'التنظيم القطاعي', en: 'Sector regulation' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Référence structurée pour les arrêtés techniques et sectoriels.',
      ar: 'مرجع منظم للقرارات التقنية والقطاعية.',
      en: 'Structured reference for technical and sectoral orders.',
    },
    excerptOrNote: {
      fr: 'Mode métadonnées + lien source officielle.',
      ar: 'وضع البيانات الوصفية + رابط المصدر الرسمي.',
      en: 'Metadata + official source link mode.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-gazette',
    category: 'official_gazette',
    title: {
      fr: 'Répertoire — Journal officiel (JORADP)',
      ar: 'فهرس — الجريدة الرسمية للجمهورية الجزائرية',
      en: 'Directory — Official Gazette (JORADP)',
    },
    referenceCode: 'SRC-JORADP',
    issuer: {
      fr: 'Imprimerie officielle (portail public)',
      ar: 'المطبعة الرسمية (بوابة عامة)',
      en: 'Official Printing Press (public portal)',
    },
    dateIssued: '2025-01-01',
    domain: { fr: 'Publications officielles', ar: 'المنشورات الرسمية', en: 'Official publications' },
    verificationStatus: 'official',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Portail officiel de référence pour vérifier l’authenticité, le numéro et la date de publication des textes juridiques algériens.',
      ar: 'البوابة الرسمية المرجعية للتحقق من صحة وأرقام وتواريخ نشر النصوص القانونية الجزائرية.',
      en: 'Official reference portal to verify authenticity, issue numbers, and publication dates of Algerian legal texts.',
    },
    excerptOrNote: {
      fr: 'Lien officiel réel. L’indexation automatisée et le suivi des nouveaux numéros seront évalués et connectés en Partie 2 selon les conditions d’accès autorisées.',
      ar: 'رابط رسمي حقيقي. سيتم تقييم الفهرسة الآلية ومتابعة الأعداد الجديدة وربطها في المرحلة الثانية وفق شروط الوصول المسموح بها.',
      en: 'Real official link. Automated monitoring will be evaluated and connected in Part 2 subject to permitted access terms.',
    },
    isIllustrativeStructure: false,
    lifecycle: [],
  },
  {
    id: 'tpl-jurisprudence',
    category: 'jurisprudence',
    title: {
      fr: 'Portail — Cour suprême (jurisprudence publiée)',
      ar: 'بوابة — المحكمة العليا (الاجتهاد القضائي المنشور)',
      en: 'Portal — Supreme Court (published jurisprudence)',
    },
    referenceCode: 'SRC-CS-DZ',
    issuer: {
      fr: 'Cour suprême d’Algérie',
      ar: 'المحكمة العليا الجزائرية',
      en: 'Supreme Court of Algeria',
    },
    dateIssued: '2025-01-01',
    domain: { fr: 'Jurisprudence', ar: 'الاجتهاد القضائي', en: 'Jurisprudence' },
    verificationStatus: 'official',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.coursupreme.dz',
    summary: {
      fr: 'Accès direct au portail officiel de la Cour suprême. Aucune décision fictive n’est créée localement.',
      ar: 'وصول مباشر إلى البوابة الرسمية للمحكمة العليا. لا يتم إنشاء أي قرارات وهمية محلياً.',
      en: 'Direct access to the official Supreme Court portal. No fictional rulings are created locally.',
    },
    excerptOrNote: {
      fr: 'Mode hybride protégé : conservation des métadonnées et redirection vers la source originale sans republier de contenu soumis à conditions.',
      ar: 'وضع هجين محمي: حفظ البيانات الوصفية والإحالة إلى المصدر الأصلي دون إعادة نشر محتوى محمي.',
      en: 'Protected hybrid mode: stores metadata and redirects to the original source without republishing restricted content.',
    },
    isIllustrativeStructure: false,
    lifecycle: [],
  },
  {
    id: 'tpl-conseil-etat',
    category: 'jurisprudence',
    title: {
      fr: 'Portail — Conseil d’État (contentieux administratif)',
      ar: 'بوابة — مجلس الدولة (المنازعات الإدارية)',
      en: 'Portal — Council of State (administrative litigation)',
    },
    referenceCode: 'SRC-CE-DZ',
    issuer: { fr: 'Conseil d’État d’Algérie', ar: 'مجلس الدولة الجزائري', en: 'Council of State of Algeria' },
    dateIssued: '2025-01-01',
    domain: { fr: 'Droit administratif', ar: 'القانون الإداري', en: 'Administrative law' },
    verificationStatus: 'official',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.conseil-etat.dz',
    summary: {
      fr: 'Portail institutionnel du Conseil d’État pour la consultation des publications officielles du contentieux administratif.',
      ar: 'البوابة المؤسساتية لمجلس الدولة للاطلاع على المنشورات الرسمية للمنازعات الإدارية.',
      en: 'Institutional portal of the Council of State for official administrative litigation publications.',
    },
    excerptOrNote: {
      fr: 'Redirection externe vers la source officielle. À indexer avec validation administrative en Partie 2.',
      ar: 'إحالة خارجية نحو المصدر الرسمي. تُفهرس مع المصادقة الإدارية في المرحلة الثانية.',
      en: 'External link to the official source. To be indexed with administrative review in Part 2.',
    },
    isIllustrativeStructure: false,
    lifecycle: [],
  },
  {
    id: 'tpl-books',
    category: 'books',
    title: {
      fr: 'Fiche modèle — Ouvrage juridique protégé (métadonnées seules)',
      ar: 'بطاقة نموذجية — مؤلف قانوني محمي (بيانات وصفية فقط)',
      en: 'Template record — Protected legal book (metadata only)',
    },
    referenceCode: 'TPL-LIV-001',
    issuer: { fr: 'Éditeur / auteur (droits réservés)', ar: 'الناشر / المؤلف (حقوق محفوظة)', en: 'Publisher / author (copyrighted)' },
    dateIssued: '2023-09-01',
    domain: { fr: 'Doctrine', ar: 'الفقه القانوني', en: 'Doctrine' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Respect strict du droit d’auteur : indexation bibliographique (titre, auteur, édition, résumé court) sans republication du texte intégral.',
      ar: 'احترام صارم لحقوق التأليف: فهرسة ببليوغرافية (العنوان، المؤلف، الطبعة) دون إعادة نشر النص الكامل.',
      en: 'Strict copyright respect: bibliographic indexing without republishing protected full text.',
    },
    excerptOrNote: {
      fr: 'Système hybride — seul un lien vers l’éditeur ou la bibliothèque universitaire autorisée est affiché.',
      ar: 'نظام هجين — يُعرض فقط رابط الناشر أو المكتبة الجامعية المرخصة.',
      en: 'Hybrid system — displays only the authorized publisher or university library link.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-theses',
    category: 'theses',
    title: {
      fr: 'Fiche modèle — Mémoire ou thèse universitaire',
      ar: 'بطاقة نموذجية — مذكرة أو أطروحة جامعية',
      en: 'Template record — University dissertation or thesis',
    },
    referenceCode: 'TPL-THS-001',
    issuer: { fr: 'Faculté de droit (dépôt institutionnel)', ar: 'كلية الحقوق (المستودع المؤسساتي)', en: 'Faculty of Law (repository)' },
    dateIssued: '2024-06-20',
    domain: { fr: 'Recherche universitaire', ar: 'البحث الجامعي', en: 'Academic research' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Structure destinée au référencement des travaux de master et doctorat avec accord de diffusion et citation normalisée.',
      ar: 'بنية لفهرسة مذكرات الماستر وأطروحات الدكتوراه مع إذن النشر وتوثيق الاقتباس.',
      en: 'Structure for indexing master and doctoral works with publication consent and normalized citations.',
    },
    excerptOrNote: {
      fr: 'Soumission par les utilisateurs et enseignants soumise à modération en Partie 2.',
      ar: 'يخضع إيداع المستخدمين والأساتذة للمراجعة الإدارية في المرحلة الثانية.',
      en: 'User and teacher submissions go through moderation review in Part 2.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-treaties',
    category: 'treaties',
    title: {
      fr: 'Fiche modèle — Traité ou convention internationale',
      ar: 'بطاقة نموذجية — معاهدة أو اتفاقية دولية',
      en: 'Template record — International treaty or convention',
    },
    referenceCode: 'TPL-INT-001',
    issuer: { fr: 'Source internationale & ratification nationale', ar: 'مصدر دولي ومصادقة وطنية', en: 'International source & national ratification' },
    dateIssued: '2022-11-10',
    domain: { fr: 'Droit international', ar: 'القانون الدولي', en: 'International law' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Permet d’associer un instrument international au texte national de ratification et aux éventuelles réserves.',
      ar: 'يتيح ربط الاتفاقية الدولية بنص المصادقة الوطنية والتحفظات إن وجدت.',
      en: 'Links an international instrument to its national ratification text and reservations.',
    },
    excerptOrNote: {
      fr: 'Données à alimenter après vérification documentaire.',
      ar: 'تُضاف البيانات بعد التحقق التوثيقي.',
      en: 'Data to populate after documentary verification.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-regulations',
    category: 'regulations',
    title: {
      fr: 'Fiche modèle — Texte réglementaire ou circulaire',
      ar: 'بطاقة نموذجية — نص تنظيمي أو منشور',
      en: 'Template record — Regulation or circular',
    },
    referenceCode: 'TPL-REG-001',
    issuer: { fr: 'Administration publique', ar: 'الإدارة العمومية', en: 'Public administration' },
    dateIssued: '2024-01-18',
    domain: { fr: 'Réglementation', ar: 'التنظيم', en: 'Regulation' },
    verificationStatus: 'unverified',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Exemple de statut « Non vérifié » avant passage en file de modération et validation par la bibliothèque.',
      ar: 'مثال لحالة «غير موثق» قبل المرور عبر مسار المراجعة والمصادقة.',
      en: 'Example of an "Unverified" status prior to moderation review.',
    },
    excerptOrNote: {
      fr: 'Ne jamais considérer une fiche non vérifiée comme opposable sans consultation de la source originale.',
      ar: 'لا يُعتد أبداً ببطاقة غير موثقة قبل الرجوع إلى المصدر الأصلي.',
      en: 'Never treat an unverified record as authoritative without checking the original source.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-doctrine',
    category: 'doctrine',
    title: {
      fr: 'Fiche modèle — Étude doctrinale et commentaire',
      ar: 'بطاقة نموذجية — دراسة فقهية وتعليق',
      en: 'Template record — Doctrinal study & commentary',
    },
    referenceCode: 'TPL-DOC-001',
    issuer: { fr: 'Revue universitaire / chercheur', ar: 'مجلة جامعية / باحث', en: 'University journal / researcher' },
    dateIssued: '2024-03-22',
    domain: { fr: 'Doctrine juridique', ar: 'الفقه القانوني', en: 'Legal doctrine' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Sépare explicitement l’analyse doctrinale du texte officiel afin d’éviter toute confusion entre norme et interprétation.',
      ar: 'يفصل بوضوح بين التحليل الفقهي والنص الرسمي تفادياً لأي خلط بين القاعدة والتفسير.',
      en: 'Explicitly separates doctrinal analysis from official text to prevent confusion between law and interpretation.',
    },
    excerptOrNote: {
      fr: 'L’assistant MIZAN reprendra cette distinction dans chaque réponse.',
      ar: 'يعتمد مساعد ميزان هذا الفصل في كل إجابة.',
      en: 'The MIZAN assistant will preserve this distinction in every reply.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-journals',
    category: 'journals',
    title: {
      fr: 'Fiche modèle — Revue ou article scientifique',
      ar: 'بطاقة نموذجية — مجلة أو مقال علمي',
      en: 'Template record — Journal or scientific article',
    },
    referenceCode: 'TPL-REV-001',
    issuer: { fr: 'Plateforme académique / éditeur', ar: 'منصة أكاديمية / ناشر', en: 'Academic platform / publisher' },
    dateIssued: '2024-07-10',
    domain: { fr: 'Publications scientifiques', ar: 'المنشورات العلمية', en: 'Scientific publications' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.asjp.cerist.dz',
    summary: {
      fr: 'Indexation vers des revues scientifiques algériennes hébergées sur des portails universitaires officiels (ex. ASJP).',
      ar: 'فهرسة نحو المجلات العلمية الجزائرية المستضافة على البوابات الجامعية الرسمية (مثل ASJP).',
      en: 'Indexing pointing to Algerian scholarly journals hosted on official university portals (e.g., ASJP).',
    },
    excerptOrNote: {
      fr: 'Lien externe vers le portail académique ASJP (CERIST).',
      ar: 'رابط خارجي نحو البوابة الأكاديمية ASJP.',
      en: 'External link to the ASJP academic portal (CERIST).',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-courses',
    category: 'courses',
    title: {
      fr: 'Fiche modèle — Support de cours universitaire',
      ar: 'بطاقة نموذجية — محاضرة ودعم جامعي',
      en: 'Template record — University course handout',
    },
    referenceCode: 'TPL-CRS-001',
    issuer: { fr: 'Enseignant contributeur (soumis à approbation)', ar: 'أستاذ مساهم (خاضع للمصادقة)', en: 'Contributing teacher (subject to approval)' },
    dateIssued: '2024-09-15',
    domain: { fr: 'Pédagogie juridique', ar: 'البيداغوجيا القانونية', en: 'Legal pedagogy' },
    verificationStatus: 'template',
    storageMode: 'full_text_allowed',
    officialUrl: 'https://www.asjp.cerist.dz',
    summary: {
      fr: 'Les enseignants peuvent préparer des cours et exercices ; leur publication publique requiert l’approbation administrative en Partie 2.',
      ar: 'يمكن للأساتذة إعداد الدروس والتمارين؛ ويتطلب نشرها العام المصادقة الإدارية في المرحلة الثانية.',
      en: 'Teachers can prepare courses and exercises; public publication requires administrative approval in Part 2.',
    },
    excerptOrNote: {
      fr: 'Connecté au Centre d’étude pour générer des fiches et révisions.',
      ar: 'مرتبط بمركز الدراسة لإنشاء البطاقات والمراجعات.',
      en: 'Connected to the Study Center for revision sheets and active recall.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
  {
    id: 'tpl-comparative',
    category: 'comparative',
    title: {
      fr: 'Fiche modèle — Source comparative étrangère',
      ar: 'بطاقة نموذجية — مصدر مقارن أجنبي',
      en: 'Template record — Comparative foreign source',
    },
    referenceCode: 'TPL-CMP-001',
    issuer: { fr: 'Juridiction étrangère (recherche comparée)', ar: 'قضاء أجنبي (بحث مقارن)', en: 'Foreign jurisdiction (comparative research)' },
    dateIssued: '2023-11-05',
    domain: { fr: 'Droit comparé', ar: 'القانون المقارن', en: 'Comparative law' },
    verificationStatus: 'template',
    storageMode: 'metadata_link_only',
    officialUrl: 'https://www.joradp.dz',
    summary: {
      fr: 'Permet de distinguer clairement les références étrangères des textes applicables en droit algérien.',
      ar: 'يتيح التمييز الواضح بين المراجع الأجنبية والنصوص المطبقة في القانون الجزائري.',
      en: 'Clearly distinguishes foreign comparative references from binding Algerian law.',
    },
    excerptOrNote: {
      fr: 'Utile pour les mémoires, thèses et études de droit comparé.',
      ar: 'مفيد للمذكرات والأطروحات ودراسات القانون المقارن.',
      en: 'Useful for dissertations, theses, and comparative studies.',
    },
    isIllustrativeStructure: true,
    lifecycle: [],
  },
];

export const OFFICIAL_SOURCES: OfficialSourceRecord[] = [
  {
    id: 'src-joradp',
    name: {
      fr: 'Journal officiel de la République algérienne (JORADP)',
      ar: 'الجريدة الرسمية للجمهورية الجزائرية',
      en: 'Official Gazette of Algeria (JORADP)',
    },
    organization: {
      fr: 'Secrétariat général du Gouvernement',
      ar: 'الأمانة العامة للحكومة',
      en: 'General Secretariat of the Government',
    },
    url: 'https://www.joradp.dz',
    accessType: 'manual_review',
    cadence: {
      fr: 'Vérification périodique (Partie 2)',
      ar: 'فحص دوري (المرحلة 2)',
      en: 'Periodic review (Part 2)',
    },
    statusNote: {
      fr: 'Aucun flux automatisé connecté en Partie 1. En Partie 2 : contrôle d’accessibilité légal, puis dépôt dans la file de vérification administrative avant publication.',
      ar: 'لا يوجد ربط آلي في المرحلة الأولى. في المرحلة الثانية: فحص قانوني لإمكانية الوصول ثم إحالة للمراجعة الإدارية قبل النشر.',
      en: 'No automated feed connected in Part 1. In Part 2: permitted-access check followed by administrative verification queue prior to publication.',
    },
    verificationQueueCount: 0,
  },
  {
    id: 'src-coursupreme',
    name: {
      fr: 'Cour suprême d’Algérie',
      ar: 'المحكمة العليا الجزائرية',
      en: 'Supreme Court of Algeria',
    },
    organization: {
      fr: 'Institution judiciaire',
      ar: 'مؤسسة قضائية',
      en: 'Judicial institution',
    },
    url: 'https://www.coursupreme.dz',
    accessType: 'public_web',
    cadence: {
      fr: 'Indexation contrôlée (Partie 2)',
      ar: 'فهرسة مضبوطة (المرحلة 2)',
      en: 'Controlled indexing (Part 2)',
    },
    statusNote: {
      fr: 'Portail officiel de jurisprudence. Toute fiche ajoutée exige vérification de la référence et de l’autorisation de diffusion.',
      ar: 'البوابة الرسمية للاجتهاد القضائي. تتطلب كل بطاقة مضافة التحقق من المرجع وإذن النشر.',
      en: 'Official jurisprudence portal. Every indexed entry requires reference and licensing verification.',
    },
    verificationQueueCount: 0,
  },
  {
    id: 'src-conseil-etat',
    name: {
      fr: 'Conseil d’État d’Algérie',
      ar: 'مجلس الدولة الجزائري',
      en: 'Council of State of Algeria',
    },
    organization: {
      fr: 'Juridiction administrative suprême',
      ar: 'أعلى هيئة قضائية إدارية',
      en: 'Supreme administrative court',
    },
    url: 'https://www.conseil-etat.dz',
    accessType: 'public_web',
    cadence: {
      fr: 'Indexation contrôlée (Partie 2)',
      ar: 'فهرسة مضبوطة (المرحلة 2)',
      en: 'Controlled indexing (Part 2)',
    },
    statusNote: {
      fr: 'Source prioritaire pour le droit administratif et les décisions publiées.',
      ar: 'مصدر ذو أولوية للقانون الإداري والقرارات المنشورة.',
      en: 'Priority source for administrative law and published decisions.',
    },
    verificationQueueCount: 0,
  },
  {
    id: 'src-asjp',
    name: {
      fr: 'Algerian Scientific Journal Platform (ASJP)',
      ar: 'المنصة الجزائرية للمجلات العلمية (ASJP)',
      en: 'Algerian Scientific Journal Platform (ASJP)',
    },
    organization: {
      fr: 'CERIST / Enseignement supérieur',
      ar: 'مركز البحث في الإعلام العلمي والتقني / التعليم العالي',
      en: 'CERIST / Higher Education',
    },
    url: 'https://www.asjp.cerist.dz',
    accessType: 'manual_review',
    cadence: {
      fr: 'Métadonnées + liens (Partie 2)',
      ar: 'بيانات وصفية + روابط (المرحلة 2)',
      en: 'Metadata + links (Part 2)',
    },
    statusNote: {
      fr: 'Plateforme universitaire de doctrine et revues scientifiques. Conservation uniquement des métadonnées et liens originaux pour respecter les droits d’auteur.',
      ar: 'منصة جامعية للفقه والمجلات العلمية. يُحفظ فيها فقط البيانات الوصفية والروابط الأصلية احتراماً لحقوق المؤلف.',
      en: 'University platform for doctrine and scholarly journals. Stores metadata and original links only to respect copyright.',
    },
    verificationQueueCount: 0,
  },
];

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [
  {
    id: 'dict-jurisprudence',
    terms: {
      fr: 'Jurisprudence',
      ar: 'الاجتهاد القضائي',
      en: 'Jurisprudence / Case Law',
    },
    domain: { fr: 'Sources du droit', ar: 'مصادر القانون', en: 'Sources of law' },
    definition: {
      fr: 'Ensemble des décisions rendues par les juridictions, notamment les hautes cours, permettant d’éclairer l’interprétation et l’application d’une règle de droit.',
      ar: 'مجموع الأحكام والقرارات الصادرة عن الجهات القضائية، لا سيما المحاكم العليا، بما يوضح تفسير القاعدة القانونية وتطبيقها.',
      en: 'The body of judicial decisions, especially from higher courts, guiding the interpretation and application of legal rules.',
    },
    simplified: {
      fr: 'La manière concrète dont les juges interprètent et appliquent les textes dans des affaires réelles.',
      ar: 'الطريقة العملية التي يفسر بها القضاة النصوص القانونية ويطبقونها في القضايا الواقعية.',
      en: 'How judges concretely interpret and apply legal texts in real cases.',
    },
    example: {
      fr: 'Dans une analyse juridique, on vérifie d’abord le texte officiel, puis la jurisprudence publiée des hautes juridictions.',
      ar: 'في التحليل القانوني يُراجع النص الرسمي أولاً، ثم الاجتهاد القضائي المنشور للهيئات العليا.',
      en: 'In legal analysis, one checks the official statute first, then published case law of higher courts.',
    },
    closeTerms: [
      { fr: 'Doctrine', ar: 'الفقه القانوني', en: 'Legal doctrine' },
      { fr: 'Loi', ar: 'القانون', en: 'Statute / Law' },
    ],
    referenceNote: {
      fr: 'Notion générale — références précises d’arrêts à lier en Partie 2.',
      ar: 'مفهوم عام — مراجع القرارات الدقيقة تُربط في المرحلة الثانية.',
      en: 'General concept — exact ruling citations to be linked in Part 2.',
    },
  },
  {
    id: 'dict-abrogation',
    terms: {
      fr: 'Abrogation',
      ar: 'الإلغاء',
      en: 'Repeal / Abrogation',
    },
    domain: { fr: 'Cycle de vie des textes', ar: 'دورة حياة النصوص', en: 'Legislative lifecycle' },
    definition: {
      fr: 'Acte par lequel une autorité compétente met fin, pour l’avenir, à la force obligatoire d’un texte juridique ou de certaines de ses dispositions.',
      ar: 'إنهاء القوة الإلزامية لنص قانوني أو لبعض أحكامه بالنسبة للمستقبل من قبل السلطة المختصة.',
      en: 'The act by which a competent authority terminates the binding effect of a legal text or some of its provisions for the future.',
    },
    simplified: {
      fr: 'Une règle cesse officiellement de s’appliquer à partir d’une date donnée.',
      ar: 'تتوقف قاعدة قانونية رسمياً عن التطبيق ابتداءً من تاريخ محدد.',
      en: 'A rule officially stops applying starting from a specified date.',
    },
    example: {
      fr: 'On distingue l’abrogation expresse (mentionnée explicitement dans un nouveau texte) de l’abrogation tacite (incompatibilité entre deux textes).',
      ar: 'نميز بين الإلغاء الصريح المنصوص عليه صراحةً، والإلغاء الضمني الناتج عن تعارض نصين.',
      en: 'Express repeal is stated explicitly in a new text, while implied repeal arises from incompatibility between provisions.',
    },
    closeTerms: [
      { fr: 'Annulation', ar: 'البطلان / الإلغاء القضائي', en: 'Annulment' },
      { fr: 'Modification', ar: 'التعديل', en: 'Amendment' },
    ],
    referenceNote: {
      fr: 'Notion générale — preuve documentaire obligatoire avant d’indiquer un texte abrogé.',
      ar: 'مفهوم عام — يشترط الدليل التوثيقي قبل وصف أي نص بأنه ملغى.',
      en: 'General concept — documentary proof required before marking any text repealed.',
    },
  },
  {
    id: 'dict-doctrine',
    terms: {
      fr: 'Doctrine',
      ar: 'الفقه القانوني',
      en: 'Legal Doctrine',
    },
    domain: { fr: 'Sources interprétatives', ar: 'المصادر التفسيرية', en: 'Interpretive sources' },
    definition: {
      fr: 'Ensemble des opinions, analyses, commentaires et ouvrages publiés par les professeurs, chercheurs et juristes sur le droit.',
      ar: 'مجموع الآراء والتحليلات والتعليقات والمؤلفات التي ينشرها الأساتذة والباحثون ورجال القانون حول القاعدة القانونية.',
      en: 'The body of scholarly opinions, analyses, commentaries, and treatises published by legal academics and practitioners.',
    },
    simplified: {
      fr: 'Ce que les spécialistes et professeurs expliquent et critiquent à propos des lois et des jugements.',
      ar: 'ما يقدمه المختصون والأساتذة من شروحات وتحليلات للقوانين والأحكام القضائية.',
      en: 'What legal scholars and professors explain and critique about statutes and rulings.',
    },
    example: {
      fr: 'La doctrine éclaire le débat juridique mais ne constitue pas, à elle seule, une norme officielle obligatoire.',
      ar: 'يثري الفقه النقاش القانوني لكنه لا يُعد بمفرده قاعدة رسمية ملزمة.',
      en: 'Doctrine illuminates legal debate but does not by itself create a binding official rule.',
    },
    closeTerms: [
      { fr: 'Jurisprudence', ar: 'الاجتهاد القضائي', en: 'Jurisprudence' },
      { fr: 'Commentaire', ar: 'التعليق', en: 'Commentary' },
    ],
    referenceNote: {
      fr: 'Notion générale — distinction stricte texte officiel / doctrine dans MIZAN.',
      ar: 'مفهوم عام — فصل صارم بين النص الرسمي والفقه في ميزان.',
      en: 'General concept — strict separation between official text and doctrine in MIZAN.',
    },
  },
  {
    id: 'dict-hierarchy',
    terms: {
      fr: 'Hiérarchie des normes',
      ar: 'تدرج القواعد القانونية',
      en: 'Hierarchy of Norms',
    },
    domain: { fr: 'Théorie générale du droit', ar: 'النظرية العامة للقانون', en: 'General legal theory' },
    definition: {
      fr: 'Principe d’organisation selon lequel chaque règle juridique doit être conforme à la règle qui lui est supérieure dans l’ordre juridique.',
      ar: 'مبدأ تنظيمي يقضي بوجوب توافق كل قاعدة قانونية مع القاعدة التي تعلوها في الترتيب القانوني.',
      en: 'An organizational principle requiring each legal rule to conform to higher-ranking norms in the legal order.',
    },
    simplified: {
      fr: 'Les règles sont classées en pyramide : la Constitution prime, suivie des lois puis des textes réglementaires.',
      ar: 'تُرتب القواعد في شكل هرمي: الدستور في القمة، تليه القوانين ثم النصوص التنظيمية.',
      en: 'Rules form a pyramid: the Constitution stands above statutes, followed by regulations.',
    },
    example: {
      fr: 'Un arrêté ministériel ne peut contredire une loi ni la Constitution.',
      ar: 'لا يجوز لقرار وزاري أن يخالف قانوناً أو دستوراً.',
      en: 'A ministerial order cannot contradict a statute or the Constitution.',
    },
    closeTerms: [
      { fr: 'Contrôle de constitutionnalité', ar: 'الرقابة على الدستورية', en: 'Constitutional review' },
      { fr: 'Légalité', ar: 'المشروعية', en: 'Legality' },
    ],
    referenceNote: {
      fr: 'Notion générale de droit public et théorie du droit.',
      ar: 'مفهوم عام في القانون العام ونظرية القانون.',
      en: 'General concept of public law and legal theory.',
    },
  },
  {
    id: 'dict-syllogism',
    terms: {
      fr: 'Syllogisme juridique',
      ar: 'القياس القضائي / القانوني',
      en: 'Legal Syllogism',
    },
    domain: { fr: 'Méthodologie', ar: 'المنهجية القانونية', en: 'Legal methodology' },
    definition: {
      fr: 'Raisonnement déductif en trois étapes : la majeure (règle de droit applicable), la mineure (faits qualifiés) et la conclusion (solution juridique).',
      ar: 'استدلال منطقي من ثلاث مراحل: المقدمة الكبرى (القاعدة القانونية)، المقدمة الصغرى (الوقائع المكيفة)، والنتيجة (الحل القانوني).',
      en: 'A three-step deductive reasoning: major premise (legal rule), minor premise (qualified facts), and conclusion (legal outcome).',
    },
    simplified: {
      fr: 'La méthode de base pour résoudre un cas pratique de manière rigoureuse.',
      ar: 'الطريقة الأساسية لحل القضايا العملية بأسلوب منهجي صارم.',
      en: 'The core method for solving practical legal cases rigorously.',
    },
    example: {
      fr: 'Ne jamais donner la réponse finale avant d’avoir identifié les faits pertinents et cité la règle applicable.',
      ar: 'لا تُعطَ النتيجة النهائية قبل تحديد الوقائع المؤثرة وذكر القاعدة المطبقة.',
      en: 'Never jump to the outcome before identifying relevant facts and stating the applicable rule.',
    },
    closeTerms: [
      { fr: 'Qualification juridique', ar: 'التكييف القانوني', en: 'Legal qualification' },
      { fr: 'Interprétation', ar: 'التفسير', en: 'Interpretation' },
    ],
    referenceNote: {
      fr: 'Méthodologie académique universitaire.',
      ar: 'منهجية أكاديمية جامعية.',
      en: 'Academic university methodology.',
    },
  },
  {
    id: 'dict-contradictoire',
    terms: {
      fr: 'Principe du contradictoire',
      ar: 'مبدأ الوجاهية',
      en: 'Adversarial / Contradictory Principle',
    },
    domain: { fr: 'Procédure', ar: 'الإجراءات القضائية', en: 'Procedure' },
    definition: {
      fr: 'Garantie procédurale exigeant que chaque partie ait connaissance des arguments et pièces présentés par l’autre partie et puisse y répondre.',
      ar: 'ضمانة إجرائية تقتضي أن يتمكن كل طرف من الاطلاع على حجج ومستندات الطرف الآخر والرد عليها.',
      en: 'Procedural safeguard requiring each party to be informed of and allowed to respond to the other party’s arguments and evidence.',
    },
    simplified: {
      fr: 'Aucun argument ou document ne doit être retenu contre une partie sans qu’elle ait pu en discuter.',
      ar: 'لا يُحتج بأي حجة أو وثيقة ضد طرف إلا بعد تمكينه من مناقشتها.',
      en: 'No argument or document may be used against a party without giving them a fair opportunity to respond.',
    },
    example: {
      fr: 'Fondement essentiel du droit à un procès équitable.',
      ar: 'ركيزة أساسية لضمان المحاكمة العادلة.',
      en: 'A cornerstone of the right to a fair trial.',
    },
    closeTerms: [
      { fr: 'Droits de la défense', ar: 'حقوق الدفاع', en: 'Rights of the defense' },
      { fr: 'Égalité des armes', ar: 'تكافؤ الفرص الإجرائي', en: 'Equality of arms' },
    ],
    referenceNote: {
      fr: 'Principe général de procédure — articles exacts à lier en Partie 2.',
      ar: 'مبدأ عام في الإجراءات — المواد الدقيقة تُربط في المرحلة الثانية.',
      en: 'General procedural principle — exact code articles to be linked in Part 2.',
    },
  },
];

export const INITIAL_FLASHCARDS: StudyFlashcard[] = [
  {
    id: 'fc-1',
    pathwayId: 'foundations',
    prompt: {
      fr: 'Quelle est la différence essentielle entre un texte officiel et la doctrine ?',
      ar: 'ما الفرق الجوهري بين النص الرسمي والفقه القانوني؟',
      en: 'What is the essential difference between an official text and doctrine?',
    },
    answer: {
      fr: 'Le texte officiel (Constitution, loi, décret…) crée une règle obligatoire. La doctrine regroupe les analyses et commentaires de spécialistes : elle éclaire le droit sans être contraignante à elle seule.',
      ar: 'النص الرسمي (الدستور، القانون، المرسوم…) ينشئ قاعدة ملزمة. أما الفقه فيضم تحليلات وتعليقات المختصين لتفسير القانون دون أن يكون ملزماً بذاته.',
      en: 'An official text creates binding law. Doctrine gathers scholarly commentary and analysis that informs interpretation without being binding on its own.',
    },
    sourceNote: {
      fr: 'Introduction au droit · Méthodologie MIZAN',
      ar: 'مدخل إلى العلوم القانونية · منهجية ميزان',
      en: 'Introduction to law · MIZAN methodology',
    },
    box: 1,
    nextReviewDayOffset: 0,
  },
  {
    id: 'fc-2',
    pathwayId: 'methodology',
    prompt: {
      fr: 'Quelles sont les trois étapes du syllogisme juridique dans un cas pratique ?',
      ar: 'ما هي المراحل الثلاث للقياس القانوني عند حل قضية عملية؟',
      en: 'What are the three steps of a legal syllogism in a practical case?',
    },
    answer: {
      fr: '1. Majeure : énoncer la règle applicable. 2. Mineure : confronter les faits qualifiés à la règle. 3. Conclusion : formuler la solution juridique précise.',
      ar: '1. المقدمة الكبرى: ذكر القاعدة المطبقة. 2. المقدمة الصغرى: تطبيق القاعدة على الوقائع المكيفة. 3. النتيجة: استخلاص الحل القانوني.',
      en: '1. Major premise: state the applicable rule. 2. Minor premise: apply the rule to qualified facts. 3. Conclusion: formulate the legal outcome.',
    },
    sourceNote: {
      fr: 'Méthodologie universitaire',
      ar: 'المنهجية الجامعية',
      en: 'University methodology',
    },
    box: 1,
    nextReviewDayOffset: 0,
  },
  {
    id: 'fc-3',
    pathwayId: 'memorization',
    prompt: {
      fr: 'Pourquoi le rappel actif (réponse masquée) est-il plus efficace que la relecture passive ?',
      ar: 'لماذا يُعد الاسترجاع النشط (إخفاء الإجابة) أكثر فعالية من القراءة السلبية؟',
      en: 'Why is active recall (hidden answer) more effective than passive rereading?',
    },
    answer: {
      fr: 'Forcer le cerveau à retrouver une règle sans l’avoir sous les yeux consolide la mémoire à long terme et révèle immédiatement les notions à revoir.',
      ar: 'محاولة استحضار القاعدة ذهنياً قبل إظهار الإجابة تقوي الذاكرة طويلة المدى وتكشف فوراً نقاط الضعف.',
      en: 'Forcing retrieval before revealing the answer strengthens long-term retention and exposes weak spots immediately.',
    },
    sourceNote: {
      fr: 'Techniques de révision espacée',
      ar: 'تقنيات المراجعة المتباعدة',
      en: 'Spaced repetition techniques',
    },
    box: 2,
    nextReviewDayOffset: 3,
  },
  {
    id: 'fc-4',
    pathwayId: 'exams',
    prompt: {
      fr: 'Que faut-il vérifier avant d’affirmer qu’une loi est « en vigueur » ou « abrogée » ?',
      ar: 'ما الذي يجب التحقق منه قبل الجزم بأن نصاً قانونياً «ساري المفعول» أو «ملغى»؟',
      en: 'What must be verified before claiming a statute is "in force" or "repealed"?',
    },
    answer: {
      fr: 'Vérifier la date de publication officielle, les éventuels textes modificatifs ou abrogatifs ultérieurs et la source documentaire fiable (ex. Journal officiel).',
      ar: 'التحقق من تاريخ النشر الرسمي، وأي نصوص معدلة أو ملغية لاحقة، والمصدر التوثيقي الموثوق (الجريدة الرسمية).',
      en: 'Verify official publication date, subsequent amending or repealing texts, and a reliable documentary source (e.g., Official Gazette).',
    },
    sourceNote: {
      fr: 'Rigueur documentaire MIZAN',
      ar: 'الدقة التوثيقية في ميزان',
      en: 'MIZAN documentary rigor',
    },
    box: 1,
    nextReviewDayOffset: 0,
  },
];

export const INITIAL_QUIZ_QUESTIONS: StudyQuizQuestion[] = [
  {
    id: 'q-1',
    type: 'mcq',
    pathwayId: 'foundations',
    question: {
      fr: 'Selon le principe de la hiérarchie des normes, quelle règle occupe le rang supérieur ?',
      ar: 'وفق مبدأ تدرج القواعد القانونية، أي قاعدة تحتل المرتبة الأعلى؟',
      en: 'Under the hierarchy of norms, which rule holds the highest rank?',
    },
    options: [
      { fr: 'L’arrêté ministériel', ar: 'القرار الوزاري', en: 'Ministerial order' },
      { fr: 'La Constitution', ar: 'الدستور', en: 'The Constitution' },
      { fr: 'La circulaire administrative', ar: 'المنشور الإداري', en: 'Administrative circular' },
      { fr: 'L’avis doctrinal', ar: 'الرأي الفقهي', en: 'Doctrinal opinion' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Dans la pyramide des normes, la Constitution prime sur les lois et les textes réglementaires.',
      ar: 'في هرم القواعد القانونية، يعلو الدستور على القوانين والنصوص التنظيمية.',
      en: 'In the hierarchy of norms, the Constitution stands above statutes and regulations.',
    },
    referenceNote: {
      fr: 'Théorie générale du droit (notion de base)',
      ar: 'النظرية العامة للقانون (مفهوم أساسي)',
      en: 'General legal theory (foundational concept)',
    },
  },
  {
    id: 'q-2',
    type: 'true_false',
    pathwayId: 'comprehension',
    question: {
      fr: 'Vrai ou faux : Un commentaire doctrinal publié dans une revue suffit à abroger une loi.',
      ar: 'صح أم خطأ: يكفي تعليق فقهي منشور في مجلة لإلغاء قانون.',
      en: 'True or false: A doctrinal commentary published in a journal is enough to repeal a law.',
    },
    options: [
      { fr: 'Vrai', ar: 'صح', en: 'True' },
      { fr: 'Faux', ar: 'خطأ', en: 'False' },
    ],
    correctIndex: 1,
    explanation: {
      fr: 'Seule une autorité compétente via un texte juridique de rang suffisant peut abroger une loi.',
      ar: 'لا يُلغى القانون إلا بنص قانوني صادر عن السلطة المختصة وبالمرتبة القانونية المطلوبة.',
      en: 'Only a competent authority acting through a legal instrument of sufficient rank may repeal a statute.',
    },
    referenceNote: {
      fr: 'Sources du droit & cycle de vie des textes',
      ar: 'مصادر القانون ودورة حياة النصوص',
      en: 'Sources of law & text lifecycle',
    },
  },
  {
    id: 'q-3',
    type: 'mcq',
    pathwayId: 'methodology',
    question: {
      fr: 'Dans un cas pratique, quelle étape précède directement la conclusion ?',
      ar: 'في حل قضية عملية، ما المرحلة التي تسبق النتيجة مباشرةً؟',
      en: 'In a practical case, which step directly precedes the conclusion?',
    },
    options: [
      { fr: 'La mineure (application de la règle aux faits)', ar: 'المقدمة الصغرى (تطبيق القاعدة على الوقائع)', en: 'The minor premise (applying rule to facts)' },
      { fr: 'La bibliographie générale', ar: 'قائمة المراجع العامة', en: 'General bibliography' },
      { fr: 'La mise en page', ar: 'تنسيق الصفحة', en: 'Page formatting' },
    ],
    correctIndex: 0,
    explanation: {
      fr: 'Le syllogisme enchaîne : majeure (règle), mineure (faits qualifiés confrontés à la règle), puis conclusion.',
      ar: 'يتسلسل القياس كالتالي: كبرى (القاعدة)، ثم صغرى (الوقائع المكيفة)، ثم النتيجة.',
      en: 'The syllogism flows: major premise (rule), minor premise (qualified facts), then conclusion.',
    },
    referenceNote: {
      fr: 'Méthodologie juridique',
      ar: 'المنهجية القانونية',
      en: 'Legal methodology',
    },
  },
];

export const INITIAL_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-draft-1',
    title: 'Brouillon de mémoire — Méthodologie & plan',
    field: 'Droit public / Recherche académique',
    updatedAt: '2026-12-24',
    chapters: [
      {
        id: 'ch-1',
        title: 'Introduction et problématique',
        content:
          'Définissez ici le cadre de votre recherche, l’intérêt scientifique du sujet et la problématique principale. Chaque référence législative ou article cité devra être vérifié auprès d’une source officielle avant validation finale.',
      },
      {
        id: 'ch-2',
        title: 'Chapitre 1 : Cadre conceptuel',
        content:
          'Exposez les définitions, la distinction entre textes officiels et doctrine, et les limites méthodologiques. Exemple de signalement : toute mention d’un décret ou d’une loi sans référence entre parenthèses sera signalée dans la vérification locale.',
      },
    ],
    bibliography: [
      {
        id: 'bib-1',
        author: 'Secrétariat général du Gouvernement',
        title: 'Journal officiel de la République algérienne (référence portail)',
        year: '2025',
        source: 'https://www.joradp.dz',
        type: 'text',
        verified: true,
      },
    ],
    versions: [
      {
        id: 'ver-1',
        savedAt: '2026-12-24 09:00',
        note: 'Structure initiale locale',
        wordCount: 72,
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: {
      fr: 'Mode Partie 1 — Interface Frontend',
      ar: 'وضع المرحلة 1 — الواجهة الأمامية',
      en: 'Part 1 Mode — Frontend Interface',
    },
    body: {
      fr: 'Vos préférences de langue, thème, favoris, progression d’étude et brouillons académiques sont enregistrés localement sur cet appareil.',
      ar: 'تُحفظ تفضيلات اللغة والمظهر والمفضلة وتقدم الدراسة والمسودات الأكاديمية محلياً على هذا الجهاز.',
      en: 'Your language, theme, favorites, study progress, and academic drafts are stored locally on this device.',
    },
    date: '2026-12-24',
    read: false,
    kind: 'info',
  },
  {
    id: 'notif-2',
    title: {
      fr: 'Intégrations prévues en Partie 2',
      ar: 'الربط المقرر في المرحلة 2',
      en: 'Integrations scheduled for Part 2',
    },
    body: {
      fr: 'L’authentification, la base documentaire officielle, l’assistant IA vérifié et les approbations serveur seront connectés après validation de la Partie 1.',
      ar: 'سيتم ربط المصادقة وقاعدة البيانات الرسمية والمساعد الذكي الموثق والمصادقات الخلفية بعد اعتماد المرحلة الأولى.',
      en: 'Authentication, official document database, verified AI assistant, and server-side approvals will connect after Part 1 sign-off.',
    },
    date: '2026-12-24',
    read: false,
    kind: 'backend',
  },
];

export const INITIAL_APPROVALS: ApprovalRequest[] = [
  {
    id: 'apr-1',
    title: {
      fr: 'Modèle — Validation de publication de cours universitaire',
      ar: 'نموذج — المصادقة على نشر درس جامعي',
      en: 'Template — Approve university course publication',
    },
    author: 'Rôle : Enseignant (exemple de flux)',
    role: 'teacher',
    proposedChange: {
      fr: 'Toute proposition publique soumise par un enseignant entre ici en attente de décision administrative.',
      ar: 'كل مقترح عام يقدمه الأستاذ يُدرج هنا بانتظار القرار الإداري.',
      en: 'Any public submission from a teacher lands here pending administrative decision.',
    },
    decision: 'pending',
    timestamp: '2026-12-24 09:30',
  },
  {
    id: 'apr-2',
    title: {
      fr: 'Modèle — Modification sensible des paramètres de source',
      ar: 'نموذج — تعديل حساس لإعدادات المصادر',
      en: 'Template — Sensitive source parameter update',
    },
    author: 'Rôle : Modérateur de bibliothèque (exemple)',
    role: 'moderator',
    proposedChange: {
      fr: 'Les modifications majeures et suppressions requièrent l’approbation explicite de la propriétaire de MIZAN (exécutée côté serveur en Partie 2).',
      ar: 'التعديلات الجوهرية والحذف تتطلب الموافقة الصريحة لمالكة ميزان (تُفرض على الخادم في المرحلة 2).',
      en: 'Major administrative changes and deletions require explicit approval from the MIZAN owner (server-enforced in Part 2).',
    },
    decision: 'pending',
    timestamp: '2026-12-24 10:15',
  },
];

export const INITIAL_COLLAB_INVITES: CollaborationInvite[] = [
  {
    id: 'col-1',
    projectTitle: 'Brouillon de mémoire — Méthodologie & plan',
    email: 'exemple.chercheur@universite.dz',
    permission: 'comment',
    status: 'pending',
    createdAt: '2026-12-24',
  },
];
