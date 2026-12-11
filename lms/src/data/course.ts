export type Difficulty = "debutant" | "intermediaire" | "avance";

export type Lesson = {
  slug: string;
  title: string;
  /** Chemin relatif à la racine formation-immobiliere/ */
  scriptFile: string;
  /** URL iframe (YouTube embed, Vimeo, Mux…) — à remplir après production vidéo */
  videoUrl: string | null;
  /** Narration audio MP3 (ex. généré avec Mistral Voxtral) — chemin dans `lms/public/` */
  audioUrl?: string | null;
  /**
   * Parcours interactif maison (vidéo → choix → QCM) défini dans `src/data/interactive-scenarios.ts`.
   */
  interactiveScenarioId?: string;
  /** Durée estimée en minutes (narration + lecture + exercices + quiz) */
  duration: number;
  /** Objectifs pédagogiques de la leçon */
  objectives: string[];
  /** Niveau de difficulté */
  difficulty: Difficulty;
};

export type CourseModule = {
  slug: string;
  title: string;
  /** Résumé court (affiché dans les cards) */
  summary: string;
  /** Description longue (affichée sur la page module) */
  description: string;
  lessons: Lesson[];
};

// ─── Helpers durée ────────────────────────────────────────────────────────────
export function getTotalCourseDurationMin(): number {
  return COURSE.reduce(
    (total, mod) => total + mod.lessons.reduce((acc, l) => acc + l.duration, 0),
    0
  );
}

export function getModuleDurationMin(moduleSlug: string): number {
  const mod = COURSE.find((m) => m.slug === moduleSlug);
  return mod ? mod.lessons.reduce((acc, l) => acc + l.duration, 0) : 0;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h${m.toString().padStart(2, "0")}`;
}

// ─── Cours ────────────────────────────────────────────────────────────────────
// Socle Loi ALUR 42h : M1 8h · M2 7h · M3 8h · M4 7h · M5 8h
//   · M6 Déontologie 4h = 2520 min. TRACFIN ajoute 3h au parcours principal,
// soit 45h au total. Les modules autonomes sont définis plus bas.
export const COURSE: CourseModule[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 1 — JURIDIQUE & CONFORMITÉ  (480 min = 8h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "juridique",
    title: "Module 1 — Juridique & conformité",
    summary: "ALUR 2026, compromis, diagnostics, mandats, copropriété.",
    description:
      "Maîtrisez tout le cadre légal de votre métier : obligations ALUR, rédaction sécurisée du compromis, lecture des diagnostics, stratégie mandats et gestion de la copropriété. Ce module est la colonne vertébrale juridique de votre pratique quotidienne.",
    lessons: [
      {
        slug: "loi-alur",
        title: "Loi ALUR — panorama 2026",
        scriptFile: "module1-juridique/scripts/01-loi-alur-2026.md",
        videoUrl: null,
        audioUrl: "/audio/01-loi-alur-2026.mp3",
        interactiveScenarioId: "alur-conformite-360-demo",
        duration: 75,
        difficulty: "intermediaire",
        objectives: [
          "Maîtriser les obligations ALUR 2026 applicables dès maintenant",
          "Identifier les sanctions encourues en cas de non-conformité",
          "Appliquer les nouvelles règles DPE à vos mandats",
          "Afficher vos honoraires en toute légalité",
        ],
      },
      {
        slug: "compromis",
        title: "Compromis de vente",
        scriptFile: "module1-juridique/scripts/02-compromis-vente.md",
        videoUrl: null,
        audioUrl: "/audio/02-compromis-vente.mp3",
        duration: 75,
        difficulty: "avance",
        objectives: [
          "Rédiger un compromis conforme sans risque de nullité",
          "Sécuriser les 7 conditions suspensives indispensables",
          "Gérer le délai de rétractation de 10 jours SRU (acquéreur particulier)",
          "Éviter les 5 erreurs qui font capoter une vente",
        ],
      },
      {
        slug: "diagnostics",
        title: "Diagnostics immobiliers",
        scriptFile: "module1-juridique/scripts/03-diagnostics-immobiliers.md",
        videoUrl: null,
        audioUrl: "/audio/03-diagnostics-immobiliers.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Lire et interpréter les 9 diagnostics obligatoires en 2026",
          "Identifier les diagnostics selon l'âge et la nature du bien",
          "Conseiller vendeur et acquéreur sur les implications",
          "Gérer les délais de validité et les renouvellements",
        ],
      },
      {
        slug: "mandats",
        title: "Mandats & stratégie",
        scriptFile: "module1-juridique/scripts/04-mandats-strategie.md",
        videoUrl: null,
        audioUrl: "/audio/04-mandats-strategie.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Rédiger un mandat exclusif juridiquement béton",
          "Fixer et afficher vos honoraires conformes ALUR",
          "Défendre votre exclusivité face aux remises en cause",
          "Optimiser votre portefeuille mandats par zone",
        ],
      },
      {
        slug: "copropriete",
        title: "Copropriété & location",
        scriptFile: "module1-juridique/scripts/05-copropriete-location.md",
        videoUrl: null,
        audioUrl: "/audio/05-copropriete-location.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Lire et synthétiser un règlement de copropriété",
          "Expliquer les charges et travaux votés aux acquéreurs",
          "Gérer les locations (Pinel, meublé) en copropriété",
          "Anticiper les litiges lors d'une transaction",
        ],
      },
      {
        slug: "parcours-interactif",
        title: "Parcours interactif — transparence des honoraires",
        scriptFile: "module1-juridique/scripts/06-parcours-interactif-transparence.md",
        videoUrl: null,
        audioUrl: "/audio/06-parcours-interactif-transparence.mp3",
        interactiveScenarioId: "honoraires-alur-demo",
        duration: 45,
        difficulty: "avance",
        objectives: [
          "Appliquer les règles ALUR dans un cas réel complexe",
          "Gérer une situation de transparence des honoraires",
          "Valider vos acquis du module par l'action",
        ],
      },
      {
        slug: "tracfin",
        title: "TRACFIN & lutte anti-blanchiment",
        scriptFile: "module1-juridique/scripts/07-tracfin-blanchiment.md",
        videoUrl: null,
        audioUrl: "/audio/07-tracfin-blanchiment.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Identifier les obligations TRACFIN des agents immobiliers",
          "Reconnaître les signaux d'alerte d'une opération suspecte",
          "Effectuer une déclaration de soupçon sur la plateforme ERMES",
          "Protéger son agence contre les sanctions pénales anti-blanchiment",
        ],
      },
      {
        slug: "baux-habitation",
        title: "Baux d'habitation — loi du 6 juillet 1989",
        scriptFile: "module1-juridique/scripts/09-baux-habitation.md",
        videoUrl: null,
        audioUrl: "/audio/09-baux-habitation.mp3",
        duration: 45,
        difficulty: "intermediaire",
        objectives: [
          "Maîtriser la loi du 6 juillet 1989 et ses évolutions récentes",
          "Rédiger un bail avec toutes les mentions et annexes obligatoires",
          "Appliquer l'encadrement des loyers dans les zones tendues",
          "Gérer les logements classés F et G selon la loi Climat",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 2 — TRANSACTION & NÉGOCIATION  (420 min = 7h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "transaction",
    title: "Module 2 — Transaction & négociation",
    summary: "Estimation, prospection, négociation, CRM.",
    description:
      "Du premier contact vendeur à la signature du mandat exclusif : techniques d'estimation fiables, scripts de prospection redoutables, méthodes de négociation avancées et CRM pour fidéliser sur le long terme. Le module opérationnel de votre business immobilier.",
    lessons: [
      {
        slug: "estimation",
        title: "Estimation immobilière",
        scriptFile: "module2-transaction/scripts/01-estimation-immobiliere.md",
        videoUrl: null,
        audioUrl: "/audio/01-estimation-immobiliere.mp3",
        interactiveScenarioId: "estimation-negociation-demo",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Utiliser 3 méthodes d'estimation complémentaires",
          "Défendre votre estimation face à un vendeur surévaluant",
          "Analyser les données DVF et prix au m² local",
          "Éviter les erreurs de surestimation qui bloquent les ventes",
        ],
      },
      {
        slug: "prospection",
        title: "Prospection & scripts",
        scriptFile: "module2-transaction/scripts/02-prospection-scripts.md",
        videoUrl: null,
        audioUrl: "/audio/02-prospection-scripts.mp3",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Créer un script téléphonique qui obtient des RDV",
          "Maîtriser les 5 techniques de prospection terrain",
          "Automatiser votre prospection digitale (alertes, farming)",
          "Bâtir un plan de prospection sur 90 jours",
        ],
      },
      {
        slug: "negociation-mandat",
        title: "Négociation du mandat",
        scriptFile: "module2-transaction/scripts/03-negociation-mandat.md",
        videoUrl: null,
        audioUrl: "/audio/03-negociation-mandat.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Décrocher le mandat exclusif dès le 1er RDV",
          "Répondre aux 7 objections classiques du vendeur",
          "Signer en un seul rendez-vous avec la méthode BET",
          "Fixer une durée et un prix de mandat stratégiques",
        ],
      },
      {
        slug: "negociation-avancee",
        title: "Négociation avancée",
        scriptFile: "module2-transaction/scripts/04-techniques-negociation-avancees.md",
        videoUrl: null,
        audioUrl: "/audio/04-techniques-negociation-avancees.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Maîtriser la méthode BATNA pour ne jamais céder",
          "Gérer les acheteurs difficiles et les lowballers",
          "Arbitrer une négociation vendeur/acheteur",
          "Transformer une offre basse en accord gagnant-gagnant",
        ],
      },
      {
        slug: "crm",
        title: "CRM & fidélisation",
        scriptFile: "module2-transaction/scripts/05-crm-fidelisation.md",
        videoUrl: null,
        audioUrl: "/audio/05-crm-fidelisation.mp3",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Paramétrer un CRM immobilier efficace en 1h",
          "Automatiser les relances et anniversaires clients",
          "Mettre en place un suivi post-vente sur 24 mois",
          "Générer 2 recommandations par transaction conclue",
        ],
      },
      {
        slug: "offre-achat-avant-contrats",
        title: "Offre d'achat & avant-contrats",
        scriptFile: "module2-transaction/scripts/06-offre-achat-avant-contrats.md",
        videoUrl: null,
        audioUrl: "/audio/06-offre-achat-avant-contrats.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Rédiger une offre d'achat juridiquement sécurisée",
          "Distinguer promesse unilatérale et synallagmatique",
          "Maîtriser les conditions suspensives et leurs conséquences",
          "Gérer le délai de rétractation de 10 jours francs (acquéreur particulier)",
        ],
      },
      {
        slug: "acte-authentique",
        title: "Réitération de l'acte authentique",
        scriptFile: "module2-transaction/scripts/07-acte-authentique-notaire.md",
        videoUrl: null,
        audioUrl: "/audio/07-acte-authentique-notaire.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Coordonner les vérifications avant la signature notariale",
          "Expliquer la composition des frais de notaire",
          "Anticiper les situations complexes : procuration, état daté, diagnostics périmés",
          "Accompagner ses clients de la promesse à la remise des clés",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 3 — FINANCEMENT & FISCALITÉ  (480 min = 8h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "financement",
    title: "Module 3 — Financement & fiscalité",
    summary: "Crédit, fiscalité, rentabilité, dispositifs, assurances.",
    description:
      "Devenez le conseiller financier de confiance de vos clients : crédit immobilier 2026, optimisation fiscale, calcul de rentabilité locative, dispositifs de défiscalisation et assurances. Ce module vous différencie de la majorité des agents.",
    lessons: [
      {
        slug: "credit",
        title: "Crédit immobilier 2026",
        scriptFile: "module3-financement/scripts/script01-credit-immobilier-2026.md",
        videoUrl: null,
        audioUrl: "/audio/script01-credit-immobilier-2026.mp3",
        interactiveScenarioId: "credit-structuration-demo",
        duration: 90,
        difficulty: "intermediaire",
        objectives: [
          "Calculer la capacité d'emprunt maximale en 5 minutes",
          "Expliquer les 6 étapes d'obtention d'un crédit",
          "Identifier les causes de refus bancaire et les anticiper",
          "Orienter vers les bons courtiers et partenaires bancaires",
        ],
      },
      {
        slug: "fiscalite",
        title: "Fiscalité immobilière",
        scriptFile: "module3-financement/scripts/script02-fiscalite-immobiliere.md",
        videoUrl: null,
        audioUrl: "/audio/script02-fiscalite-immobiliere.mp3",
        duration: 90,
        difficulty: "avance",
        objectives: [
          "Comparer régime micro-foncier vs réel simplifié",
          "Calculer et optimiser la plus-value immobilière",
          "Conseiller sur l'IFI et les stratégies d'exonération",
          "Optimiser la fiscalité en location meublée (LMNP)",
        ],
      },
      {
        slug: "rentabilite",
        title: "Calcul de rentabilité",
        scriptFile: "module3-financement/scripts/script03-calcul-rentabilite.md",
        videoUrl: null,
        audioUrl: "/audio/script03-calcul-rentabilite.mp3",
        interactiveScenarioId: "rentabilite-investisseur-demo",
        duration: 90,
        difficulty: "intermediaire",
        objectives: [
          "Calculer rendement brut, net et net-net",
          "Utiliser le simulateur de cashflow mensuel",
          "Analyser et comparer 2 investissements locatifs",
          "Identifier les zones à fort rendement en 2026",
        ],
      },
      {
        slug: "assurances",
        title: "Assurances immobilières",
        scriptFile: "module3-financement/scripts/script05-assurances-immobilieres.md",
        videoUrl: null,
        audioUrl: "/audio/script05-assurances-immobilieres.mp3",
        duration: 90,
        difficulty: "intermediaire",
        objectives: [
          "Présenter les 4 assurances obligatoires à vos clients",
          "Comparer PNO vs assurance loyers impayés (GLI)",
          "Conseiller sur les garanties emprunteur et délégation",
          "Accompagner un client lors d'un sinistre",
        ],
      },
      {
        slug: "fiscalite-avancee",
        title: "Fiscalité avancée — dispositifs et défiscalisation",
        scriptFile: "module3-financement/scripts/script07-fiscalite-avancee-dispositifs-defiscalisation.md",
        videoUrl: null,
        audioUrl: "/audio/script07-fiscalite-avancee-dispositifs-defiscalisation.mp3",
        duration: 120,
        difficulty: "avance",
        objectives: [
          "Maîtriser les dispositifs fiscaux actifs en 2026 : Denormandie, Malraux, Loc'Avantages",
          "Expliquer la fin du Pinel (31/12/2024) à vos clients investisseurs",
          "Comprendre l'historique des dispositifs pour conseiller sur les biens existants",
          "Identifier le rôle du CGP et les limites de votre conseil fiscal",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 4 — MARKETING DIGITAL  (420 min = 7h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "marketing",
    title: "Module 4 — Marketing digital",
    summary: "Photos, annonces, portails, réseaux, SEO.",
    description:
      "Vendez plus vite grâce à un marketing immobilier de haut niveau : photographie professionnelle, annonces qui convertissent, maîtrise des portails, stratégie réseaux sociaux et référencement Google local. Attirez les vendeurs ET les acheteurs.",
    lessons: [
      {
        slug: "photos",
        title: "Photos immobilières pro",
        scriptFile: "module4-marketing/scripts/01-photos-immobilieres-secrets-pros.md",
        videoUrl: null,
        audioUrl: "/audio/01-photos-immobilieres-secrets-pros.mp3",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Réaliser des photos professionnelles avec un smartphone",
          "Maîtriser la lumière naturelle et le HDR",
          "Retoucher avec Lightroom Mobile en 10 minutes",
          "Créer des visites virtuelles 360° sans équipement coûteux",
        ],
      },
      {
        slug: "annonces",
        title: "Annonces qui vendent",
        scriptFile: "module4-marketing/scripts/02-rediger-annonces-qui-vendent.md",
        videoUrl: null,
        audioUrl: "/audio/02-rediger-annonces-qui-vendent.mp3",
        interactiveScenarioId: "annonce-parfaite-demo",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Rédiger un titre accrocheur en moins de 10 mots",
          "Structurer une annonce en 5 blocs convertissants",
          "Intégrer les bons mots-clés pour le référencement",
          "Augmenter votre taux de clics de 40% en 1 semaine",
        ],
      },
      {
        slug: "portails",
        title: "SeLoger & Leboncoin",
        scriptFile: "module4-marketing/scripts/03-maitriser-seloger-leboncoin.md",
        videoUrl: null,
        audioUrl: "/audio/03-maitriser-seloger-leboncoin.mp3",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Optimiser votre profil agence sur SeLoger Pro",
          "Choisir le bon abonnement Leboncoin Immo",
          "Booster vos annonces aux heures de pic de trafic",
          "Analyser vos statistiques de visibilité et contacts",
        ],
      },
      {
        slug: "reseaux",
        title: "Réseaux sociaux 2026",
        scriptFile: "module4-marketing/scripts/04-reseaux-sociaux-strategie-2026.md",
        videoUrl: null,
        audioUrl: "/audio/04-reseaux-sociaux-strategie-2026.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Créer un calendrier éditorial immobilier sur 30 jours",
          "Filmer et monter des Reels immobiliers avec un iPhone",
          "Automatiser vos publications avec Buffer ou Later",
          "Générer des leads qualifiés via Instagram et Facebook Ads",
        ],
      },
      {
        slug: "seo",
        title: "SEO immobilier Google",
        scriptFile: "module4-marketing/scripts/05-seo-immobilier-google.md",
        videoUrl: null,
        audioUrl: "/audio/05-seo-immobilier-google.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Comprendre comment Google classe les agences locales",
          "Créer et optimiser votre fiche Google Business Profile",
          "Rédiger 1 article SEO par mois qui génère des appels",
          "Dominer les recherches locales en 6 mois",
        ],
      },
      {
        slug: "video-visite-virtuelle",
        title: "Vidéo immobilière & visite virtuelle 360°",
        scriptFile: "module4-marketing/scripts/06-video-visite-virtuelle.md",
        videoUrl: null,
        audioUrl: "/audio/06-video-visite-virtuelle.mp3",
        duration: 60,
        difficulty: "debutant",
        objectives: [
          "Filmer une visite professionnelle avec un smartphone et un gimbal",
          "Créer une visite virtuelle 360° avec Matterport",
          "Distribuer vos vidéos sur SeLoger, YouTube et Instagram Reels",
          "Analyser les performances vidéo pour optimiser vos annonces",
        ],
      },
      {
        slug: "personal-branding",
        title: "Personal branding & e-réputation",
        scriptFile: "module4-marketing/scripts/07-personal-branding-ereputation.md",
        videoUrl: null,
        audioUrl: "/audio/07-personal-branding-ereputation.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Construire une identité visuelle cohérente sur tous les canaux",
          "Optimiser sa fiche Google Business Profile pour dominer localement",
          "Gérer les avis clients et les crises d'e-réputation",
          "Se positionner comme expert sur LinkedIn pour attirer les mandants",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 5 — VISITE, CLOSING & FIDÉLISATION  (480 min = 8h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "terrain",
    title: "Module 5 — Visite, closing & fidélisation",
    summary: "Visites, argumentaire, closing, promesse, acte, post-vente.",
    description:
      "Le module terrain qui fait la différence sur le vrai marché : conduite de visite professionnelle, argumentaire qui convertit, techniques de closing avancées, sécurisation de la promesse et fidélisation active pour générer des recommandations.",
    lessons: [
      {
        slug: "visite",
        title: "Conduire une visite pro",
        scriptFile: "module5-terrain/scripts/01-conduire-visite-pro.md",
        videoUrl: null,
        audioUrl: "/audio/01-conduire-visite-pro.mp3",
        interactiveScenarioId: "visite-closing-demo",
        duration: 90,
        difficulty: "intermediaire",
        objectives: [
          "Préparer une visite efficacement en 15 minutes",
          "Conduire avec la méthode SONCAS",
          "Créer l'urgence naturellement sans pression",
          "Convertir visite → offre dans les 7 jours",
        ],
      },
      {
        slug: "argumentaire",
        title: "Argumentaire qui convertit",
        scriptFile: "module5-terrain/scripts/02-argumentaire-convertit.md",
        videoUrl: null,
        audioUrl: "/audio/02-argumentaire-convertit.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Construire votre pitch de présentation en 90 secondes",
          "Répondre aux 10 objections les plus fréquentes en visite",
          "Utiliser la méthode CAB (Caractéristique-Avantage-Bénéfice)",
          "Closer sur les bénéfices émotionnels plutôt que rationnels",
        ],
      },
      {
        slug: "closing",
        title: "Closing avancé",
        scriptFile: "module5-terrain/scripts/03-techniques-closing-avancees.md",
        videoUrl: null,
        audioUrl: "/audio/03-techniques-closing-avancees.mp3",
        duration: 90,
        difficulty: "avance",
        objectives: [
          "Identifier les 7 signaux d'achat verbaux et non-verbaux",
          "Proposer une offre d'achat au bon moment",
          "Gérer un vendeur hésitant sans le braquer",
          "Sécuriser la vente en moins de 48h",
        ],
      },
      {
        slug: "promesse",
        title: "Promesse & acte authentique",
        scriptFile: "module5-terrain/scripts/04-promesse-acte-authentique.md",
        videoUrl: null,
        audioUrl: "/audio/04-promesse-acte-authentique.mp3",
        duration: 90,
        difficulty: "avance",
        objectives: [
          "Rédiger une promesse unilatérale de vente sécurisée",
          "Sécuriser les conditions suspensives de crédit",
          "Gérer le délai légal de rétractation de 10 jours (acquéreur particulier)",
          "Préparer le passage chez le notaire sans accroc",
        ],
      },
      {
        slug: "fidelisation",
        title: "Fidélisation & recommandation",
        scriptFile: "module5-terrain/scripts/05-fidelisation-recommandation.md",
        videoUrl: null,
        audioUrl: "/audio/05-fidelisation-recommandation.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Mettre en place un suivi post-vente sur 90 jours",
          "Créer un programme de parrainage actif",
          "Générer 2 recommandations minimum par transaction",
          "Construire votre réputation 5 étoiles sur Google",
        ],
      },
      {
        slug: "prise-de-mandat-decouverte-client",
        title: "Prise de mandat & découverte client",
        scriptFile: "module5-terrain/scripts/08-prise-de-mandat-decouverte-client.md",
        videoUrl: null,
        audioUrl: "/audio/08-prise-de-mandat-decouverte-client.mp3",
        duration: 90,
        difficulty: "intermediaire",
        objectives: [
          "Qualifier un prospect par téléphone et préparer le R1 (R0)",
          "Conduire la visite du bien et la découverte vendeur (R1)",
          "Présenter une estimation argumentée et signer le mandat (R2)",
          "Identifier les besoins profonds d'un acquéreur avec la méthode iceberg",
          "Structurer un suivi acquéreur sur 30 jours pour convertir sans forcer",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE 6 — DÉONTOLOGIE & ÉTHIQUE PROFESSIONNELLE  (240 min = 4h)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "deontologie",
    title: "Module 6 — Déontologie & éthique professionnelle",
    summary: "Code de déontologie, non-discrimination, conflits d'intérêts, éthique pratique.",
    description:
      "Maîtrisez le cadre éthique et légal de votre métier : Code de déontologie (décret 2015-1090), obligations en matière de non-discrimination à l'accès au logement, gestion des conflits d'intérêts et mises en situation réelles. Un module indispensable pour exercer avec intégrité et sécurité juridique.",
    lessons: [
      {
        slug: "non-discrimination",
        title: "Non-discrimination — obligations et conformité",
        scriptFile: "module1-juridique/scripts/08-non-discrimination.md",
        videoUrl: null,
        audioUrl: "/audio/08-non-discrimination.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Connaître les 25 critères de discrimination prohibés",
          "Identifier la discrimination directe, indirecte et les instructions",
          "Mettre en place une grille de sélection locataire conforme",
          "Répondre professionnellement à une demande discriminatoire",
        ],
      },
      {
        slug: "non-discrimination-pratique",
        title: "Non-discrimination à l'accès au logement — pratiques et prévention",
        scriptFile: "module6-deontologie/scripts/01-non-discrimination-pratique.md",
        videoUrl: null,
        audioUrl: "/audio/01-non-discrimination-pratique.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Maîtriser les 25 critères de l'art. 225-1 du Code pénal",
          "Distinguer discrimination directe, indirecte et systémique",
          "Comprendre la procédure de testing et sa valeur de preuve",
          "Appliquer des scripts d'entretien non-discriminants",
          "Répondre à un bailleur qui demande une pratique discriminatoire",
        ],
      },
      {
        slug: "code-deontologie",
        title: "Le Code de déontologie des professionnels de l'immobilier",
        scriptFile: "module6-deontologie/scripts/02-code-deontologie.md",
        videoUrl: null,
        audioUrl: "/audio/02-code-deontologie.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Connaître le décret 2015-1090 et son périmètre d'application",
          "Maîtriser les 10 principes fondamentaux du Code de déontologie",
          "Comprendre le rôle de la CNTGI et la procédure disciplinaire",
          "Identifier les responsabilités civile, disciplinaire et pénale",
        ],
      },
      {
        slug: "ethique-pratique",
        title: "Éthique pratique — conflits d'intérêts et situations à risque",
        scriptFile: "module6-deontologie/scripts/03-ethique-pratique.md",
        videoUrl: null,
        audioUrl: "/audio/03-ethique-pratique.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Identifier et gérer les situations de conflits d'intérêts",
          "Appliquer les règles du secret professionnel et du RGPD",
          "Reconnaître les pratiques commerciales trompeuses",
          "Résoudre des dilemmes éthiques réels par la mise en situation",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MODULE AUTONOME — TRACFIN & LCB-FT  (180 min = 3h)  ·  add-on 49€, hors pack, bonus
  // Ce n'est PAS un "module 7" de la séquence : c'est un module indépendant.
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "tracfin",
    title: "TRACFIN & LCB-FT — Lutte anti-blanchiment",
    summary: "Cadre légal LCB-FT, vigilance client, bénéficiaire effectif, déclaration de soupçon à TRACFIN.",
    description:
      "Module autonome dédié à vos obligations anti-blanchiment (LCB-FT). Maîtrisez le cadre juridique (Code monétaire et financier, directives européennes), la vigilance client et l'identification du bénéficiaire effectif, la détection par le faisceau d'indices, et la déclaration de soupçon à TRACFIN via ERMES. Cas pratiques concrets et réflexes de conformité pour protéger votre agence.",
    lessons: [
      {
        slug: "cadre-legal-obligations",
        title: "Cadre légal & obligations LCB-FT",
        scriptFile: "module-tracfin/scripts/01-cadre-legal-obligations.md",
        videoUrl: null,
        audioUrl: "/audio/01-cadre-legal-obligations.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Comprendre le rôle de TRACFIN et le circuit de la déclaration de soupçon",
          "Situer le cadre juridique (art. L.561-1 s. du Code monétaire et financier)",
          "Identifier les professionnels de l'immobilier assujettis",
          "Connaître les trois grandes obligations : vigilance, approche par les risques, déclaration",
          "Savoir que la DGCCRF contrôle et la CNS sanctionne dans l'immobilier",
        ],
      },
      {
        slug: "vigilance-detection",
        title: "Vigilance client & détection (KYC, faisceau d'indices)",
        scriptFile: "module-tracfin/scripts/02-vigilance-detection.md",
        videoUrl: null,
        audioUrl: "/audio/02-vigilance-detection.mp3",
        duration: 60,
        difficulty: "intermediaire",
        objectives: [
          "Identifier et vérifier l'identité du client (personne physique et morale)",
          "Remonter au bénéficiaire effectif réel (sociétés écrans, SCI)",
          "Appliquer l'approche par les risques (vigilance allégée, standard, renforcée)",
          "Reconnaître les PPE et les pays à risque (GAFI/UE)",
          "Détecter une opération suspecte grâce au faisceau d'indices",
        ],
      },
      {
        slug: "declaration-soupcon-pratique",
        title: "Déclaration de soupçon à TRACFIN & cas pratiques",
        scriptFile: "module-tracfin/scripts/03-declaration-soupcon-pratique.md",
        videoUrl: null,
        audioUrl: "/audio/03-declaration-soupcon-pratique.mp3",
        duration: 60,
        difficulty: "avance",
        objectives: [
          "Savoir quand déclarer : le soupçon motivé suffit, la preuve n'est pas exigée",
          "Rédiger et transmettre une déclaration de soupçon via ERMES",
          "Respecter la confidentialité absolue (interdiction du tipping off)",
          "Connaître l'immunité du déclarant de bonne foi",
          "Appliquer les réflexes sur des cas pratiques concrets",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FORMATION AUTONOME — MURS & FONDS DE COMMERCE  (420 min = 7h)  ·  59€
  // Vendue uniquement à l'unité, PAS incluse au pack, hors parcours certifiant —
  // voir STANDALONE_MODULE_SLUGS ci-dessous. Attestation propre de 7h.
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "murs-fonds-commerce",
    title: "Murs & fonds de commerce",
    summary:
      "Baux commerciaux, cession de fonds, renouvellement, indemnité d'éviction, murs de boutique et fiscalité.",
    description:
      "Maîtrisez l'immobilier commercial de bout en bout : statut des baux commerciaux (art. L.145-1 et s. du Code de commerce), rédaction et négociation du bail, cession de fonds de commerce (publicité et opposition des créanciers, art. L.141-12 et s.), renouvellement, congé et indemnité d'éviction, et investissement en murs de boutique avec sa fiscalité. Une formation autonome de 7h pour conseiller commerçants, bailleurs et investisseurs en toute sécurité juridique.",
    lessons: [
      {
        slug: "bail-commercial",
        title: "Le bail commercial — fondamentaux",
        scriptFile: "module7-murs-fonds/scripts/01-bail-commercial-fondamentaux.md",
        videoUrl: null,
        audioUrl: "/audio/01-bail-commercial-fondamentaux.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Qualifier un bail commercial : les conditions cumulatives de l'art. L.145-1",
          "Maîtriser le mécanisme 3/6/9 : durée, congés triennaux, tacite prolongation",
          "Distinguer bail commercial, bail professionnel et bail dérogatoire (L.145-5)",
          "Identifier les clauses essentielles et les clauses à risque d'un bail",
          "Comprendre fixation, révision et réévaluation du loyer commercial",
        ],
      },
      {
        slug: "cession-fonds",
        title: "La cession de fonds de commerce",
        scriptFile: "module7-murs-fonds/scripts/02-cession-fonds-commerce.md",
        videoUrl: null,
        audioUrl: "/audio/02-cession-fonds-commerce.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Définir le fonds de commerce : éléments corporels et incorporels (L.142-2, pas de définition légale)",
          "Dérouler la procédure de cession : clauses du bail (agrément, intervention), information des salariés, publicité",
          "Sécuriser le délai d'opposition des créanciers et le séquestre du prix",
          "Évaluer un fonds : barèmes (% du CA), rentabilité (EBE), clientèle, droit au bail",
          "Accompagner cédant et repreneur jusqu'à l'acte de cession",
        ],
      },
      {
        slug: "renouvellement-conge",
        title: "Renouvellement, congé & indemnité d'éviction",
        scriptFile: "module7-murs-fonds/scripts/03-renouvellement-conge-droits.md",
        videoUrl: null,
        audioUrl: "/audio/03-renouvellement-conge-droits.mp3",
        duration: 105,
        difficulty: "avance",
        objectives: [
          "Faire valoir le droit au renouvellement du preneur (L.145-8 et s.)",
          "Rédiger et qualifier un congé : avec offre, sans offre, délais de 6 mois",
          "Calculer une indemnité d'éviction : valeur du fonds, transfert, réinstallation",
          "Connaître les recours du preneur et les délais pour agir",
          "Identifier les motifs graves et légitimes de refus de renouvellement sans indemnité (L.145-17)",
        ],
      },
      {
        slug: "murs-boutique",
        title: "Murs de boutique — investissement & fiscalité",
        scriptFile: "module7-murs-fonds/scripts/04-murs-boutique-investissement.md",
        videoUrl: null,
        audioUrl: "/audio/04-murs-boutique-investissement.mp3",
        duration: 105,
        difficulty: "avance",
        objectives: [
          "Évaluer un investissement en murs de boutique : rendement, emplacement, bail attaché",
          "Maîtriser la fiscalité : plus-values, droits d'enregistrement, TVA, IS vs IR",
          "Choisir le bon montage : détention directe, SCI, holding",
          "Vérifier conformité ERP et accessibilité avant l'achat",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FORMATION AUTONOME — RÉNOVATION ÉNERGÉTIQUE & PHOTOVOLTAÏQUE (420 min = 7h)
  // Vendue uniquement à l'unité (59 €), PAS incluse au pack — voir
  // STANDALONE_MODULE_SLUGS ci-dessous. Attestation propre de 7h.
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "renovation-energetique",
    title: "Rénovation énergétique & photovoltaïque",
    summary:
      "DPE, interdictions de location, travaux, MaPrimeRénov', CEE et solaire : conseiller vos clients sur la transition énergétique.",
    description:
      "Le DPE et le calendrier de la loi Climat & Résilience redessinent le marché : passoires interdites à la location, audit obligatoire à la vente, valeur verte qui creuse les écarts de prix. Cette formation autonome de 7h donne aux professionnels de l'immobilier les clés techniques (isolation, chauffage, ventilation, photovoltaïque) et financières (MaPrimeRénov', CEE, éco-PTZ) pour conseiller vendeurs, acquéreurs et bailleurs en toute crédibilité.",
    lessons: [
      {
        slug: "dpe-cadre-reglementaire",
        title: "Le DPE & le cadre réglementaire",
        scriptFile: "module8-renovation-energetique/scripts/01-dpe-cadre-reglementaire.md",
        videoUrl: null,
        audioUrl: "/audio/01-dpe-cadre-reglementaire.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Expliquer la méthode et les classes du DPE opposable à un client",
          "Maîtriser le calendrier des interdictions de location (loi Climat & Résilience)",
          "Identifier quand l'audit énergétique est obligatoire à la vente",
          "Respecter les mentions obligatoires dans les annonces immobilières",
          "Argumenter la valeur verte et la décote d'une passoire thermique",
        ],
      },
      {
        slug: "solutions-techniques",
        title: "Les solutions techniques de rénovation",
        scriptFile: "module8-renovation-energetique/scripts/02-solutions-techniques.md",
        videoUrl: null,
        audioUrl: "/audio/02-solutions-techniques.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Hiérarchiser les postes de travaux : isolation, ventilation, chauffage",
          "Comparer rénovation d'ampleur et rénovation par gestes",
          "Estimer les ordres de grandeur de coûts et les sauts de classes DPE",
          "Lire un devis de rénovation et repérer les points de vigilance",
        ],
      },
      {
        slug: "aides-financement",
        title: "Les aides de l'État & le financement",
        scriptFile: "module8-renovation-energetique/scripts/03-aides-financement.md",
        videoUrl: null,
        audioUrl: "/audio/03-aides-financement.mp3",
        duration: 105,
        difficulty: "avance",
        objectives: [
          "Orienter un client entre MaPrimeRénov' par geste et rénovation d'ampleur",
          "Mobiliser CEE, éco-PTZ, TVA réduite et aides locales — et leurs cumuls",
          "Exiger le bon intervenant : RGE, Mon Accompagnateur Rénov'",
          "Détecter les arnaques et le démarchage illégal en rénovation énergétique",
          "Construire un plan de financement de travaux crédible",
        ],
      },
      {
        slug: "photovoltaique",
        title: "Photovoltaïque — technique, rentabilité & démarches",
        scriptFile: "module8-renovation-energetique/scripts/04-photovoltaique.md",
        videoUrl: null,
        audioUrl: "/audio/04-photovoltaique.mp3",
        duration: 105,
        difficulty: "avance",
        objectives: [
          "Dimensionner un projet : kWc, orientation, autoconsommation vs revente",
          "Connaître les démarches : déclaration préalable, Consuel, Enedis",
          "Calculer une rentabilité et un temps de retour réalistes",
          "Sécuriser le photovoltaïque dans une transaction (contrats, DPE, valeur)",
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // FORMATION AUTONOME — IMMOBILIER & INTELLIGENCE ARTIFICIELLE (420 min = 7h)
  // Vendue uniquement à l'unité (59 €), PAS incluse au pack — voir
  // STANDALONE_MODULE_SLUGS ci-dessous. Attestation propre de 7h.
  // ═══════════════════════════════════════════════════════════════════════════
  {
    slug: "immobilier-ia",
    title: "Immobilier & intelligence artificielle",
    summary:
      "ChatGPT, estimation, annonces, RGPD : mettre l'IA au service de votre activité immobilière — efficacement et légalement.",
    description:
      "L'IA générative est déjà dans les agences : annonces, prospection, analyse de documents, estimation. Cette formation autonome de 7h apprend aux professionnels de l'immobilier à en tirer un gain de temps réel — méthode de prompt, cas d'usage transaction par transaction — tout en évitant les pièges : hallucinations, RGPD, AI Act, discrimination involontaire et loyauté des annonces.",
    lessons: [
      {
        slug: "comprendre-ia",
        title: "Comprendre l'IA sans jargon",
        scriptFile: "module9-immobilier-ia/scripts/01-comprendre-ia.md",
        videoUrl: null,
        audioUrl: "/audio/01-comprendre-ia.mp3",
        duration: 105,
        difficulty: "debutant",
        objectives: [
          "Expliquer simplement ce qu'est (et n'est pas) une IA générative",
          "Identifier les forces et les faiblesses : rédaction, synthèse… et hallucinations",
          "Appliquer la règle d'or : l'IA propose, le professionnel dispose",
          "Choisir ses outils et repérer les usages immobiliers rentables",
        ],
      },
      {
        slug: "rediger-vendre-ia",
        title: "Rédiger et vendre avec l'IA",
        scriptFile: "module9-immobilier-ia/scripts/02-rediger-vendre-ia.md",
        videoUrl: null,
        audioUrl: "/audio/02-rediger-vendre-ia.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Maîtriser une méthode de prompt réutilisable (Contexte, Rôle, Tâche, Exemple)",
          "Produire des annonces différenciantes et conformes",
          "Personnaliser prospection, relances et réseaux sociaux à grande échelle",
          "Servir une clientèle étrangère grâce à la traduction assistée",
        ],
      },
      {
        slug: "ia-transaction",
        title: "L'IA dans la transaction",
        scriptFile: "module9-immobilier-ia/scripts/03-ia-transaction.md",
        videoUrl: null,
        audioUrl: "/audio/03-ia-transaction.mp3",
        duration: 105,
        difficulty: "intermediaire",
        objectives: [
          "Situer les estimations automatisées : ce qu'elles valent, où l'humain tranche",
          "Analyser des documents longs (PV d'AG, baux, diagnostics) avec méthode",
          "Automatiser comptes-rendus de visite et préparation de rendez-vous",
          "Brancher l'IA sur le quotidien de l'agence sans dérive",
        ],
      },
      {
        slug: "cadre-legal-ia",
        title: "Le cadre légal et les pièges",
        scriptFile: "module9-immobilier-ia/scripts/04-cadre-legal-ia.md",
        videoUrl: null,
        audioUrl: "/audio/04-cadre-legal-ia.mp3",
        duration: 105,
        difficulty: "avance",
        objectives: [
          "Protéger les données clients : RGPD et réflexes d'agence face aux chatbots",
          "Connaître les obligations pratiques de l'AI Act européen",
          "Prévenir la discrimination involontaire générée par l'IA (25 critères)",
          "Rester loyal dans les annonces : images générées, home staging virtuel",
          "Écrire la charte IA de son agence en 8 points",
        ],
      },
    ],
  },
];

/**
 * Modules "autonomes" (add-ons) : hors parcours ET hors pack. TRACFIN est
 * inclus dans le pack et dans le parcours ; MURS & FONDS DE COMMERCE et
 * RÉNOVATION ÉNERGÉTIQUE se vendent uniquement à l'unité (59 €). Source
 * unique dont dérive PACK_EXCLUDED_MODULES (entitlements).
 */
export const STANDALONE_MODULE_SLUGS = new Set<string>([
  "murs-fonds-commerce",
  "renovation-energetique",
  "immobilier-ia",
]);

/** Modules composant le parcours de formation principal (hors add-ons autonomes). */
export const FORMATION_MODULES: CourseModule[] = COURSE.filter(
  (m) => !STANDALONE_MODULE_SLUGS.has(m.slug)
);

// ─── Fonctions d'accès ────────────────────────────────────────────────────────
export function getLesson(moduleSlug: string, lessonSlug: string) {
  const mod = COURSE.find((m) => m.slug === moduleSlug);
  if (!mod) return null;
  const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) return null;
  return { module: mod, lesson };
}

export function lessonId(moduleSlug: string, lessonSlug: string) {
  return `${moduleSlug}/${lessonSlug}`;
}

export function getPrevNext(
  moduleSlug: string,
  lessonSlug: string,
  accessibleModuleSlugs?: readonly string[],
) {
  const modules = accessibleModuleSlugs === undefined
    ? COURSE
    : COURSE.filter((mod) => accessibleModuleSlugs.includes(mod.slug));
  const modIndex = modules.findIndex((m) => m.slug === moduleSlug);
  if (modIndex < 0) return null;
  const mod = modules[modIndex];
  const lIndex = mod.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lIndex < 0) return null;

  let prev: { href: string; label: string } | null = null;
  if (lIndex > 0) {
    const l = mod.lessons[lIndex - 1];
    prev = { href: `/formation/${mod.slug}/${l.slug}`, label: `← ${l.title}` };
  } else if (modIndex > 0) {
    const pm = modules[modIndex - 1];
    const l = pm.lessons[pm.lessons.length - 1];
    prev = { href: `/formation/${pm.slug}/${l.slug}`, label: `← ${l.title}` };
  }

  let next: { href: string; label: string } | null = null;
  if (lIndex < mod.lessons.length - 1) {
    const l = mod.lessons[lIndex + 1];
    next = { href: `/formation/${mod.slug}/${l.slug}`, label: `${l.title} →` };
  } else if (modIndex < modules.length - 1) {
    const nm = modules[modIndex + 1];
    const l = nm.lessons[0];
    next = { href: `/formation/${nm.slug}/${l.slug}`, label: `${l.title} →` };
  }

  return { prev, next };
}
