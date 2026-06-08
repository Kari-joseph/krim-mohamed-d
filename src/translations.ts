/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationDict {
  navAbout: string;
  navSkills: string;
  navExperience: string;
  navSoftware: string;
  navEducation: string;
  navCerts: string;
  navLab: string;
  contactBtn: string;
  heroSub: string;
  heroLoc: string;
  aboutTitle: string;
  aboutSub: string;
  aboutBio1: string;
  aboutBio2: string;
  aboutBio3: string;
  aboutProfileTitle: string;
  skillsTitle: string;
  expTitle: string;
  swTitle: string;
  swSub: string;
  eduTitle: string;
  eduInternTitle: string;
  certsTitle: string;
  labTitle: string;
  labSub: string;
  equipmentsTitle: string;
  brandsTitle: string;
  projectFocusTitle: string;
  contactMeTitle: string;
  contactSubtitle: string;
  contactNameLabel: string;
  contactEmailLabel: string;
  contactMsgLabel: string;
  contactSendBtn: string;
  thesisTitle: string;
  alignmentSimTitle: string;
  alignmentSimSub: string;
}

export const translations: Record<'en' | 'fr', TranslationDict> = {
  en: {
    navAbout: 'About',
    navSkills: 'Skills',
    navExperience: 'Experience',
    navSoftware: 'Software',
    navEducation: 'Education/Internships',
    navCerts: 'Certificates',
    navLab: '3D Lab',
    contactBtn: 'Contact Me',
    heroSub: 'EPC · Commissioning · Mechanical QA/QC · Plant Methods',
    heroLoc: 'Oran / El Taref, Algeria',
    aboutTitle: 'About Me',
    aboutSub: 'Profile',
    aboutBio1: 'With deep experience in mechanical equipment—both rotative and static—in high-pressure hydraulic processes, desalination and wastewater infrastructure, I acquire knowledge from different technology providers to provide both conceptual and on-site support: analyzing machinery, leveling, commissioning, diagnosing, and repairing and issuing corresponding quality documentation.',
    aboutBio2: 'I supervise the site mechanical execution and coordination of heavy supply packages, acting as the key technical interface between engineering divisions, procurement houses, external manufacturers, and end-user representatives.',
    aboutBio3: 'Graduated from the prestegious Faculty of Hydrocarbons and Chemistry in Boumerdès with a Master\'s degree in petrochemical mechanical engineering. Familiar with advanced CAD tools, finite elements (CFD, FEA), and site methodologies. Fluent in English, French, and Arabic.',
    aboutProfileTitle: 'Core Capabilities',
    skillsTitle: 'Skills & Capabilities',
    expTitle: 'Work Experience',
    swTitle: 'Software & Key Specs',
    swSub: 'Industry specific drawing, analysis & simulation platforms',
    eduTitle: 'Academic Education',
    eduInternTitle: 'Industrial Internships',
    certsTitle: 'Certificates & Licenses',
    labTitle: '3D Desalination Lab',
    labSub: 'Explore an interactive virtualized layout of the 300,000 m³/day El Taref desalination plant (Pretreatment, 10 RO vessel tubes, energy recovery exchangers). Turn on water animations to preview hydraulic loops.',
    equipmentsTitle: 'Core Equipment Handled',
    brandsTitle: 'Main Technical Brands',
    projectFocusTitle: 'Project Focus & Performance',
    contactMeTitle: 'Get in Touch',
    contactSubtitle: 'Send a message to KRIM Mohammed Diyaa Eddine regarding engineering operations and field opportunities.',
    contactNameLabel: 'Full Name',
    contactEmailLabel: 'Email Address',
    contactMsgLabel: 'Message Details',
    contactSendBtn: 'Send Inquiries',
    thesisTitle: 'GRADUATION THESIS',
    alignmentSimTitle: 'Simulate Shaft Alignment',
    alignmentSimSub: 'Accurate pump-shaft leveling is vital for heavy-duty rotary units (e.g. Torishima split-case centrifugal groups). Adjust the interactive 3D sliders below to correct offsets within API-610 limits.',
  },
  fr: {
    navAbout: 'Profil',
    navSkills: 'Compétences',
    navExperience: 'Expérience',
    navSoftware: 'Logiciels',
    navEducation: 'Études/Stages',
    navCerts: 'Certificats',
    navLab: 'Labo 3D',
    contactBtn: 'Me Contacter',
    heroSub: 'EPC · Commissioning · Assurance Qualité (QA/QC) · Méthodes de Maintenance',
    heroLoc: 'Oran / El Taref, Algérie',
    aboutTitle: 'À Propos',
    aboutSub: 'Profil',
    aboutBio1: 'Fort d\'une solide expérience dans les équipements mécaniques—statiques et rotatifs—au sein d\'infrastructures hydrauliques haute pression (stations de dessalement), je maîtrise les technologies de nombreux constructeurs mondiaux. J\'assure un support complet, allant de l\'analyse technique préliminaire aux opérations de chantier : lignage, mise en route, diagnostic et supervision des réparations, tout en produisant le dossier de réception qualité.',
    aboutBio2: 'Je gère l\'exécution mécanique sur site et la coordination des packages d\'équipements, agissant comme le point d\'interface technique entre les bureaux d\'études, les achats, les fournisseurs, le contrôle qualité et les équipes terrain.',
    aboutBio3: 'Diplômé de la Faculté des Hydrocarbures et de la Chimie de Boumerdès (FHC) avec un Master en ingénierie mécanique des raffineries. Familier de la CAO 3D et des calculs par éléments finis (CFD). Trilingue Anglais, Français, Arabe.',
    aboutProfileTitle: 'Qualités & Langues',
    skillsTitle: 'Compétences Techniques',
    expTitle: 'Parcours Professionnel',
    swTitle: 'Logiciels et Maîtrise',
    swSub: 'Outils de CAO, d\'analyse numérique et de gestion de projets',
    eduTitle: 'Enseignement Académique',
    eduInternTitle: 'Stages Industriels',
    certsTitle: 'Certificats & Habilitations',
    labTitle: 'Simulateur 3D Station',
    labSub: 'Visualisez interactivement la station de dessalement d\'El Taref (300 000 m³/j). Interagissez avec les cuves, les 10 tubes RO, les échangeurs d\'énergie, et activez les flux d\'une simple commande.',
    equipmentsTitle: 'Équipements Principaux',
    brandsTitle: 'Constructeurs Maîtrisés',
    projectFocusTitle: 'Focus Projet & Performance',
    contactMeTitle: 'Contactez-moi',
    contactSubtitle: 'Envoyer une demande professionnelle ou un message technique à KRIM Mohammed Diyaa Eddine.',
    contactNameLabel: 'Nom Complet',
    contactEmailLabel: 'Adresse Email',
    contactMsgLabel: 'Détails du Message',
    contactSendBtn: 'Envoyer',
    thesisTitle: 'PROJET DE FIN D\'ÉTUDES',
    alignmentSimTitle: 'Simulateur de Lignage 3D',
    alignmentSimSub: 'Un lignage d\'arbre parfait est vital pour les grands équipements (pompes split-case Torishima). Ajustez les cales et l\'inclinaison de ce moteur 3D interactif pour respecter les tolérances API-610.',
  },
};
