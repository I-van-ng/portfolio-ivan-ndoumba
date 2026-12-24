/**
 * Configuration du portfolio d'Ivan Ndoumba Nguia
 * ------------------------------------------------
 * Modifiez simplement ce fichier pour mettre à jour vos coordonnées,
 * liens sociaux et vrais projets sans toucher au HTML ni au CSS.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Ivan Ndoumba Nguia",
    initials: "IN",
    photo: "assets/portrait.jpg",
    location: {
      fr: "Gabon · Présentiel et à distance",
      en: "Gabon · On-site et remote"
    },
    availability: {
      fr: "Disponible pour projets et opportunités",
      en: "Open to projects et opportunities"
    },
    // Vos coordonnées :
    email: "ivanndoumbanguia@gmail.com",
    secondaryEmail: "terance2025@outlook.fr",
    phone: "+241 76360649",
    whatsapp: "+241 76360649",
    linkedin: "",     // ex: "https://www.linkedin.com/in/votre-profil"
    github: "",       // ex: "https://github.com/votre-pseudo"
    website: ""       // ex: "https://ivan-ndoumba.dev"
  },

  /**
   * Certifications vérifiées (issues des fichiers fournis).
   * Chaque entrée génère une carte interactive avec aperçu plein écran.
   */
  certifications: [
    {
      id: "cs50p",
      category: "engineering",
      issuer: "Harvard University",
      program: "CS50P",
      year: "2026",
      dateLabel: { fr: "2026 · Cambridge, MA", en: "2026 · Cambridge, MA" },
      title: {
        fr: "CS50's Introduction to Programming with Python",
        en: "CS50's Introduction to Programming with Python"
      },
      summary: {
        fr: "Programme intensif validé : 9 séries d'exercices pratiques (problem sets) et 1 projet final complet en Python.",
        en: "Completed rigorous curriculum: 9 hands-on problem sets and 1 final Python project."
      },
      signatory: "David J. Malan · Harvard University",
      credentialId: "40ed5ec9-37db-4080-865a-19891aff8b41",
      verifyUrl: "https://cs50.harvard.edu/certificates/40ed5ec9-37db-4080-865a-19891aff8b41",
      previewImage: "assets/cert-cs50p.png",
      originalFile: "assets/CS50P.pdf",
      fileLabel: "PDF",
      accent: "#9B1B30",
      tags: ["Python", "POO", "Tests unitaires", "APIs et Regex"]
    },
    {
      id: "hackerrank-se",
      category: "engineering",
      issuer: "HackerRank",
      program: "Role Certification",
      year: "2026",
      dateLabel: { fr: "20 déc. 2026", en: "Dec 20, 2026" },
      title: {
        fr: "Software Engineer Certificate of Accomplishment",
        en: "Software Engineer Certificate of Accomplishment"
      },
      summary: {
        fr: "Certification de rôle obtenue suite à l'examen technique évaluant la résolution de problèmes et l'ingénierie logicielle.",
        en: "Role certification earned by passing the technical Software Engineer assessment."
      },
      signatory: "Harishankaran K · CTO, HackerRank",
      credentialId: "2AFC58943EFD",
      verifyUrl: "",
      previewImage: "assets/cert-hackerrank.png",
      originalFile: "assets/software-engineer-cert.pdf",
      fileLabel: "PDF",
      accent: "#00B556",
      tags: ["Algorithmique", "Architecture", "SQL", "Problem Solving"]
    },
    {
      id: "hubspot-inbound",
      category: "marketing",
      issuer: "HubSpot Academy",
      program: "Inbound Marketing",
      year: "2026",
      dateLabel: { fr: "Sept. 2026 – Oct. 2028", en: "Sep 2026 – Oct 2028" },
      title: {
        fr: "Certifié en Inbound Marketing",
        en: "Inbound Marketing Certified"
      },
      summary: {
        fr: "Maîtrise des meilleures pratiques inbound : création de contenu, promotion sur les réseaux sociaux, conversion et traitement des leads.",
        en: "Validated mastery of inbound methodology: content creation, social media promotion, lead conversion and nurturing."
      },
      signatory: "Yamini Rangan · CEO, HubSpot",
      credentialId: "76163298a0aa4ba4a437748656ae786f",
      verifyUrl: "",
      previewImage: "assets/cert-hubspot.png",
      originalFile: "assets/cert-hubspot.png",
      fileLabel: "PNG",
      accent: "#FF5C35",
      tags: ["Contenu", "Réseaux sociaux", "Conversion", "Leads"]
    }
  ],

  /**
   * Compétences structurées autour de votre parcours académique et vos certifications.
   */
  skills: [
    {
      category: "engineering",
      title: { fr: "Web, Mobile et Génie logiciel", en: "Web, Mobile et Software Eng." },
      description: {
        fr: "Conception d'applications web et mobiles modernes fondée sur une Licence professionnelle en Génie logiciel (UNG) et certifiée HackerRank.",
        en: "Building modern web and mobile apps backed by a Professional Bachelor's in Software Engineering (UNG) and HackerRank certification."
      },
      items: ["Développement Web", "Développement Mobile", "Architecture logicielle", "Bases de données et SQL", "Algorithmique", "Git et bonnes pratiques"]
    },
    {
      category: "python",
      title: { fr: "Python, IA et Automatisation", en: "Python, AI et Automation" },
      description: {
        fr: "Code Python propre, modulaire et testé (Harvard CS50P) orienté vers les solutions intelligentes et l'innovation numérique.",
        en: "Clean, modular, tested Python (Harvard CS50P) focused on intelligent solutions and digital innovation."
      },
      items: ["Python 3", "Programmation Orientée Objet", "pytest / Tests unitaires", "APIs et données (CSV/JSON)", "Expressions régulières", "Intelligence Artificielle"]
    },
    {
      category: "marketing",
      title: { fr: "Inbound Marketing et Impact", en: "Inbound Marketing et Impact" },
      description: {
        fr: "Alignement produit–audience pour concevoir des expériences digitales utiles qui génèrent de l'engagement durable.",
        en: "Aligning product and audience to craft useful digital experiences that drive lasting engagement."
      },
      items: ["Stratégie de contenu", "Réseaux sociaux", "Parcours de conversion", "Génération de leads", "Qualification et nurturing", "Transformation numérique"]
    }
  ],

  /**
   * Projets réalisés et déployés en production.
   * Vous pouvez ajouter d'autres réalisations ou votre lien GitHub ici à tout moment.
   */
  projects: [
    {
      id: "gabdev",
      isTemplate: false,
      category: "engineering",
      year: "2026",
      badge: { fr: "Plateforme Web · Tech et Services", en: "Web Platform · Tech et Services" },
      title: {
        fr: "GABDev La Plateforme de l'Élite Tech Gabonaise",
        en: "GABDev Gabonese Tech Elite Platform"
      },
      summary: {
        fr: "Plateforme web et communauté tech dédiée aux prestations Web et Mobile, au design UI/UX et à la transformation numérique au Gabon, avec formations, forum, chat et assistant IA intégré.",
        en: "Web platform and tech community hub offering custom Web et Mobile development, UI/UX design, training, forum, community chat, and a built-in AI assistant for digital transformation in Gabon."
      },
      stack: ["Web et Mobile", "UI/UX et Figma", "Assistant IA", "Vercel"],
      highlights: {
        fr: [
          "Présentation des services Développement Web et Mobile, Design UI/UX Figma et Identité Visuelle",
          "Espaces communautaires : Formations, Projets, Forum, Chat et recherche rapide (⌘K)",
          "Interface bithème clair/sombre responsive avec accès direct WhatsApp et assistant IA"
        ],
        en: [
          "Showcases Web et Mobile Development, Figma UI/UX Design, and Visual Identity services",
          "Community hubs including Training, Projects, Forum, Chat, and quick search (⌘K)",
          "Responsive light/dark interface with direct WhatsApp channels and built-in AI assistant"
        ]
      },
      previewImage: "assets/project-gabdev.png",
      repoUrl: "",
      liveUrl: "https://gabdev-self.vercel.app/#/home",
      visual: "code"
    },
    {
      id: "elam-sante",
      isTemplate: false,
      category: "engineering",
      year: "2026",
      badge: { fr: "Site Web et Mobile · E-Santé", en: "Web et Mobile App · HealthTech" },
      title: {
        fr: "ELAM Santé La santé plus simple, plus proche au Gabon",
        en: "ELAM Santé Simpler, Closer Healthcare in Gabon"
      },
      summary: {
        fr: "Application web mobile de santé publique au Gabon facilitant la recherche de médicaments en stock, la localisation des pharmacies de garde 24h/24, la prise de RDV médecins et les consignes d'urgence 1488.",
        en: "Mobile-first public health web application in Gabon simplifying real-time medication search, 24/7 on-call pharmacy discovery, doctor appointment booking, and 1488 emergency guidance."
      },
      stack: ["Web Mobile-First", "E-Santé", "Recherche et Carte", "Vercel"],
      highlights: {
        fr: [
          "Recherche instantanée de médicaments en stock, spécialistes et pharmacies de garde",
          "Module Assistance Premiers Secours connecté aux numéros SAMU Social 1488 et Pompiers 18",
          "Expérience mobile dédiée avec barre dock flottante (Explorer, Pharmacies, Urgences, Médecins, RDV)"
        ],
        en: [
          "Instant search for stocked medications, specialists, and 24/7 on-call pharmacies",
          "First-Aid Emergency module connected to SAMU Social 1488 and Fire Brigade 18",
          "Mobile-first experience with floating dock navigation (Explore, Pharmacies, Emergencies, Doctors, Appointments)"
        ]
      },
      previewImage: "assets/project-elam.png",
      repoUrl: "",
      liveUrl: "https://elam-cpkl.vercel.app/",
      visual: "python"
    }
  ]
};
