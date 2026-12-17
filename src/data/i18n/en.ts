export interface UiDictionary {
  lang: 'en' | 'id';
  siteName: string;
  siteSubtitle: string;
  siteTitleSuffix: string;
  nav: {
    home: string;
    about: string;
    expertise: string;
    exploration: string;
    initiatives: string;
    journal: string;
    journey: string;
    contact: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    openMenuLabel: string;
  };
  themeToggle: {
    toDarkLabel: string;
    toLightLabel: string;
    toDarkText: string;
    toLightText: string;
  };
  languageToggle: {
    label: string;
  };
  seo: {
    ogImageAlt: string;
  };
  common: {
    skipToContent: string;
    readMore: string;
    viewAll: string;
    all: string;
    open: string;
    read: string;
    directionLabel: string;
    sectionsLabel: string;
    publicChannelsLabel: string;
    builtNote: string;
  };
  home: {
    heroEyebrow: string;
    roleSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    identityPanelAria: string;
    identityLinks: {
      buildLabel: string;
      exploreLabel: string;
      exploreDetail: string;
      thinkLabel: string;
    };
    dimensionsEyebrow: string;
    dimensionsTitle: string;
    dimensionsDesc: string;
    nowEyebrow: string;
    nowTitle: string;
    nowAction: string;
    workEyebrow: string;
    workTitle: string;
    workDesc: string;
    workAction: string;
    workItemAction: string;
    exploreEyebrow: string;
    exploreTitle: string;
    exploreDesc: string;
    exploreAction: string;
    techCorridorTag: string;
    crossCorridorTag: string;
    visionEyebrow: string;
    journalEyebrow: string;
    journalTitle: string;
    journalDesc: string;
    journalAction: string;
    journalItemAction: string;
    collabEyebrow: string;
    collabTitle: string;
    collabDesc: string;
    collabCta: string;
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    asidePrefix: string;
    valuesEyebrow: string;
    valuesTitle: string;
    valuesDesc: string;
    orientationsTitle: string;
    thinkingEyebrow: string;
    thinkingTitle: string;
    thinkingDesc: string;
    appliedAcross: string;
    groundedInPractice: string;
    backgroundEyebrow: string;
    educationTitle: string;
    orgEyebrow: string;
    orgTitle: string;
    directionEyebrow: string;
    visionMissionTitle: string;
    boundariesEyebrow: string;
    boundariesTitle: string;
  };
  expertise: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    capEyebrow: string;
    capTitle: string;
    capDesc: string;
    supportingEvidence: string;
    stackEyebrow: string;
    stackTitle: string;
    stackDesc: string;
    additionalTechTitle: string;
    workEyebrow: string;
    workTitle: string;
    workDesc: string;
    viewCaseStudy: string;
    caseStudiesEyebrow: string;
    caseStudiesTitle: string;
    caseStudiesAction: string;
  };
  exploration: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    corridorAEyebrow: string;
    corridorATitle: string;
    corridorADesc: string;
    corridorBEyebrow: string;
    corridorBTitle: string;
    corridorBDesc: string;
    crossTag: string;
    casePrefix: string;
    notePrefix: string;
  };
  initiatives: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    standardEyebrow: string;
    standardTitle: string;
    standardDesc: string;
    filterAria: string;
    filters: {
      all: string;
      caseStudy: string;
      project: string;
      experiment: string;
      research: string;
    };
    emptyTitle: string;
    emptyDesc: string;
    backLink: string;
    periodLabel: string;
    orgLabel: string;
    updatedLabel: string;
    editorialNoteLabel: string;
    evidenceTitle: string;
    techTitle: string;
    connectionsTitle: string;
    connectedTopicsLabel: string;
    connectedJournalLabel: string;
    conceptualFlowCaption: string;
  };
  journal: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    filterAria: string;
    formats: {
      article: { title: string; desc: string };
      insight: { title: string; desc: string };
      learningNote: { title: string; desc: string };
      openQuestion: { title: string; desc: string };
    };
    emptyTitle: string;
    emptyDesc: string;
    backLink: string;
    categoryPrefix: string;
    connectionsTitle: string;
    connectedTopicsLabel: string;
    connectedInitiativesLabel: string;
  };
  journey: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    aside: string;
    capEyebrow: string;
    capTitle: string;
    capDesc: string;
    timelineEyebrow: string;
    timelineTitle: string;
    nowEyebrow: string;
    nowTitle: string;
    aheadEyebrow: string;
    aheadTitle: string;
    changelogEyebrow: string;
    changelogTitle: string;
  };
  contact: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    alignmentEyebrow: string;
    alignmentTitle: string;
    channelsEyebrow: string;
    channelsTitle: string;
    locationPrefix: string;
    privacyNote: string;
  };
}

export const en: UiDictionary = {
  lang: 'en',
  siteName: 'Rahmat Ilyas',
  siteSubtitle: 'Identity & Growth',
  siteTitleSuffix: "Full Stack Developer, Work & Exploration",
  nav: {
    home: 'Home',
    about: 'About',
    expertise: 'Expertise',
    exploration: 'Exploration',
    initiatives: 'Initiatives',
    journal: 'Journal',
    journey: 'Journey',
    contact: 'Contact',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
    openMenuLabel: 'Open navigation menu',
  },
  themeToggle: {
    toDarkLabel: 'Switch to dark theme',
    toLightLabel: 'Switch to light theme',
    toDarkText: 'Dark',
    toLightText: 'Light',
  },
  languageToggle: {
    label: 'Language selection',
  },
  seo: {
    ogImageAlt: 'Rahmat Ilyas — Work, exploration and personal growth',
  },
  common: {
    skipToContent: 'Skip to main content',
    readMore: 'Read more',
    viewAll: 'View all',
    all: 'All',
    open: 'Open',
    read: 'Read',
    directionLabel: 'Direction:',
    sectionsLabel: 'Sections',
    publicChannelsLabel: 'Public Channels',
    builtNote: 'Built as a living personal space.',
  },
  home: {
    heroEyebrow: 'Personal Identity & Growth',
    roleSubtitle: 'Full Stack Developer · Systems, Technology & Real-World Exploration',
    heroPrimaryCta: "Get to know me",
    heroSecondaryCta: "View my work",
    identityPanelAria: 'Identity and focus',
    identityLinks: {
      buildLabel: 'Build',
      exploreLabel: 'Explore',
      exploreDetail: 'AI · IoT · Agriculture',
      thinkLabel: 'Think',
    },
    dimensionsEyebrow: "Identity",
    dimensionsTitle: 'Three interconnected dimensions',
    dimensionsDesc:
      "Three ways to get to know me: my experience, curiosity, and how I think.",
    nowEyebrow: 'Now',
    nowTitle: "What I’m working on",
    nowAction: "View my journey",
    workEyebrow: "Selected work",
    workTitle: 'Production systems & case studies',
    workDesc:
      "Selected web systems I have worked on in government and education.",
    workAction: "All work & experiments",
    workItemAction: 'Read case study',
    exploreEyebrow: 'Exploration',
    exploreTitle: "What I’m learning",
    exploreDesc:
      "Topics I’m learning and experimenting with, not claims of expertise.",
    exploreAction: "Explore all topics",
    techCorridorTag: 'Technology Ecosystem',
    crossCorridorTag: 'Real-World & Cross-Disciplinary',
    visionEyebrow: 'Personal Vision',
    journalEyebrow: 'Journal & Knowledge',
    journalTitle: 'Writing, insights & open questions',
    journalDesc:
      "Learning notes, articles, perspectives, and open questions.",
    journalAction: 'Open journal',
    journalItemAction: 'Read entry',
    collabEyebrow: 'Collaboration',
    collabTitle: "Let’s talk and build something together.",
    collabDesc:
      "I’m open to conversations about software engineering, automation, agriculture, and independent initiatives.",
    collabCta: 'Connect & collaborate',
  },
  about: {
    metaTitle: 'About & Thinking',
    metaDesc:
      'Who Rahmat Ilyas is beyond a job title—background, education, personal principles, systems thinking approach, and evolving vision.',
    eyebrow: 'Identity · Principles · Thinking',
    title: 'Beyond a single professional title.',
    asidePrefix: 'Based in',
    valuesEyebrow: 'Philosophy & Values',
    valuesTitle: 'What guides my work and learning',
    valuesDesc:
      'I value understanding how things work, why they work, what limitations they carry, and how knowledge from different disciplines translates into practical action.',
    orientationsTitle: 'Core Personal Orientations',
    thinkingEyebrow: '03 · How I Think',
    thinkingTitle: 'Systems thinking & practical problem solving',
    thinkingDesc:
      'Understanding dependencies, evaluating real-world constraints, and testing assumptions across both software systems and physical industries.',
    appliedAcross: 'Applied across',
    groundedInPractice: 'Grounded in practice',
    backgroundEyebrow: 'Background',
    educationTitle: 'Education',
    orgEyebrow: 'Community & Discipline',
    orgTitle: 'Organizational Experience',
    directionEyebrow: 'Long-Term Direction',
    visionMissionTitle: 'Vision & Mission',
    boundariesEyebrow: 'Personal Boundaries',
    boundariesTitle: 'Three information layers',
  },
  expertise: {
    metaTitle: 'Expertise',
    metaDesc:
      'Established full-stack engineering capabilities, production experience, technical skills, and verified project case studies.',
    eyebrow: '01 · What I Know',
    title: 'Established engineering expertise.',
    description:
      'Capabilities grounded in 5+ years of building production web applications across government, education, and commercial environments—presented with project evidence rather than arbitrary skill percentages.',
    aside: 'CV-verified employment & stack',
    capEyebrow: 'Capabilities',
    capTitle: 'Applied engineering capabilities',
    capDesc: 'How technical knowledge has been used to solve real organizational and system problems.',
    supportingEvidence: 'Supporting evidence',
    stackEyebrow: 'Technical Stack',
    stackTitle: 'Primary & additional technologies',
    stackDesc: 'Distinguished by practical depth in production environments.',
    additionalTechTitle: 'Additional Technologies',
    workEyebrow: 'Work History',
    workTitle: 'Professional experience',
    workDesc: 'Chronological record aligned directly with verified employment history.',
    viewCaseStudy: 'View project case study',
    caseStudiesEyebrow: 'Case Studies',
    caseStudiesTitle: 'Documented production projects',
    caseStudiesAction: 'All initiatives & experiments',
  },
  exploration: {
    metaTitle: 'Exploration',
    metaDesc:
      'Curiosity beyond established software development: AI, automation, infrastructure, IoT, agriculture as a real-world industry, entrepreneurship, and knowledge communication.',
    eyebrow: '02 · What I Explore',
    title: 'Curiosity across digital & physical systems.',
    description:
      'These domains represent active learning, experimentation, and long-term direction. Every topic carries an explicit stage label so curiosity is never misrepresented as established mastery.',
    aside: 'Exploring · Learning · Experimenting · Aspiring',
    corridorAEyebrow: 'Corridor A',
    corridorATitle: 'Broader technology ecosystems',
    corridorADesc:
      'Expanding beyond conventional application code into intelligent workflows, infrastructure, hardware telemetry, and decision-support data.',
    corridorBEyebrow: 'Corridor B',
    corridorBTitle: 'Real-world systems & cross-disciplinary interests',
    corridorBDesc:
      'Understanding agriculture as an end-to-end economic system, independent business building, structured knowledge communication, and technology in society.',
    crossTag: 'Cross-Disciplinary Exploration',
    casePrefix: 'Case:',
    notePrefix: 'Note:',
  },
  initiatives: {
    metaTitle: 'Initiatives & Experiments',
    metaDesc:
      'Independent projects, verified production case studies, and structured 10-step experiments documenting both outcomes and process.',
    eyebrow: 'Building · Testing · Documenting',
    title: 'Initiatives, case studies & experiments.',
    description:
      'A modular record of production engineering work, independent builds, and real-world experiments—separating verified results from active exploration.',
    aside: 'Authenticity over polished claims',
    standardEyebrow: 'Experimentation Standard',
    standardTitle: 'Documenting process, constraints & failed hypotheses',
    standardDesc:
      'Unsuccessful approaches, delays, and pivots are treated as valid learning documentation. New experiments follow a 10-step log structure:',
    filterAria: 'Filter initiatives by type',
    filters: {
      all: 'All',
      caseStudy: 'Case Studies',
      project: 'Projects',
      experiment: 'Experiments',
      research: 'Independent Research',
    },
    emptyTitle: 'No published entries in this category yet.',
    emptyDesc:
      'New experiments, agricultural observations, and independent builds are added incrementally as they reach verifiable milestones.',
    backLink: 'Back to initiatives & experiments',
    periodLabel: 'Period',
    orgLabel: 'Organization / Context',
    updatedLabel: 'Updated',
    editorialNoteLabel: 'Editorial Note:',
    evidenceTitle: 'Supporting Evidence',
    techTitle: 'Technologies & Tools',
    connectionsTitle: 'Knowledge Connections',
    connectedTopicsLabel: 'Exploration Topics',
    connectedJournalLabel: 'Related Journal Entries',
    conceptualFlowCaption: 'Conceptual workflow (not a production architecture diagram)',
  },
  journal: {
    metaTitle: 'Journal & Knowledge',
    metaDesc:
      'Published articles, insights & perspectives, learning notes, and open questions across software systems, agriculture, entrepreneurship, and intellectual growth.',
    eyebrow: 'Writing · Notes · Questions',
    title: 'Journal & knowledge organization.',
    description:
      'Not every thought needs to become a formal essay. Entries are intentionally separated by maturity so raw learning notes stay distinct from developed perspectives.',
    aside: 'Draft & Private notes stay unpublished',
    filterAria: 'Filter journal entries by format',
    formats: {
      article: {
        title: 'Published Articles',
        desc: 'Developed ideas and structured essays ready to share publicly.',
      },
      insight: {
        title: 'Insights & Perspectives',
        desc: 'Personal analysis, industry observations, and cross-disciplinary syntheses.',
      },
      learningNote: {
        title: 'Learning Notes',
        desc: 'Concepts, research summaries, and mental models currently under study.',
      },
      openQuestion: {
        title: 'Open Questions',
        desc: 'Unfinished hypotheses, questions worth investigating, and early ideas.',
      },
    },
    emptyTitle: 'No published entries in this format yet.',
    emptyDesc:
      'Notes and questions remain in private or draft state in the repository until ready to publish.',
    backLink: 'Back to journal & knowledge',
    categoryPrefix: 'Category:',
    connectionsTitle: 'Connected Knowledge',
    connectedTopicsLabel: 'Exploration Areas',
    connectedInitiativesLabel: 'Related Initiatives',
  },
  journey: {
    metaTitle: 'Journey & Evolution',
    metaDesc:
      'Professional timeline, capability development, milestones, current focus, and personal evolution changelog.',
    eyebrow: 'Growth · Evolution · Direction',
    title: 'A continuous record of becoming.',
    description:
      'Not just a chronological job list—this timeline tracks how engineering capabilities, systems thinking, communication, and cross-disciplinary curiosity evolve over time.',
    aside: 'Factual · Reflective · Evolving',
    capEyebrow: 'Capability Progression',
    capTitle: 'How personal capabilities are developing',
    capDesc:
      'Tracking deliberate growth across technical craft, analytical thinking, communication, and independent building.',
    timelineEyebrow: 'Timeline',
    timelineTitle: 'Education, work & key milestones',
    nowEyebrow: 'Now',
    nowTitle: 'Current Focus',
    aheadEyebrow: 'Ahead',
    aheadTitle: 'Future Direction',
    changelogEyebrow: 'Evolution Changelog',
    changelogTitle: 'Shifts in direction, discoveries & capability updates',
  },
  contact: {
    metaTitle: 'Contact & Collaboration',
    metaDesc:
      'Connect with Rahmat Ilyas for meaningful software engineering, AI/automation exploration, cross-disciplinary research, and product-building collaborations.',
    eyebrow: 'Connect · Collaborate',
    title: 'Meaningful conversations & collaborations.',
    description:
      'Rather than positioning myself as available for every type of engagement, I welcome collaborations aligned with thoughtful engineering, real-world problem solving, and durable building.',
    alignmentEyebrow: 'Alignment',
    alignmentTitle: 'Areas I am open to collaborating on',
    channelsEyebrow: 'Direct & Public Channels',
    channelsTitle: 'Where to reach me',
    locationPrefix: 'Location:',
    privacyNote:
      'Private contact numbers and residential details are intentionally omitted in accordance with public identity boundaries.',
  },
};
