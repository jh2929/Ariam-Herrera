export type Language = 'en' | 'es';

export interface TranslationSchema {
  nav: {
    home: string;
    about: string;
    experience: string;
    services: string;
    process: string;
    plans: string;
    testimonials: string;
    faq: string;
    bookLesson: string;
    englishTeacher: string;
  };
  hero: {
    badge: string;
    badgeExp: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    bookFree: string;
    viewExp: string;
    indicator1: string;
    indicator2: string;
    indicator3: string;
    indicator4: string;
    ratingReviews: string;
    lessonsDelivered: string;
    lessonsGoalRate: string;
    liveAvailable: string;
  };
  trusted: {
    tag: string;
    items: { label: string; sub: string }[];
  };
  about: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    p1: string;
    p2: string;
    cltTitle: string;
    cltQuote: string;
    highlights: string[];
    disciplinesTag: string;
    disciplines: string[];
  };
  experience: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    items: {
      year: string;
      role: string;
      place: string;
      description: string;
    }[];
  };
  stats: {
    items: {
      value: number;
      suffix: string;
      label: string;
      description: string;
    }[];
  };
  services: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    popularBadge: string;
    bookProgram: string;
    items: {
      id: string;
      title: string;
      subtitle: string;
      description: string;
      iconName: string;
      level: string;
      isPopular?: boolean;
      features: string[];
    }[];
  };
  process: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    items: {
      step: string;
      title: string;
      subtitle: string;
      description: string;
      keyDeliverable: string;
    }[];
  };
  whyChooseMe: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    guaranteeText: string;
    items: {
      id: string;
      title: string;
      description: string;
      highlight: string;
    }[];
  };
  pricingPlans: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    customPriceNote: string;
    bannerTitle: string;
    bannerText: string;
    chatPricingBtn: string;
    bookFreeDiagnostic: string;
    cards: {
      badge: string;
      title: string;
      description: string;
      feat1: string;
      feat2: string;
      feat3: string;
    }[];
  };
  testimonials: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    verifiedResult: string;
    verifiedReviewsText: string;
    globalRatingText: string;
    items: {
      id: string;
      name: string;
      role: string;
      company?: string;
      avatar: string;
      rating: number;
      quote: string;
      outcome: string;
      programTaken: string;
    }[];
  };
  faq: {
    tag: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    customQuestionTitle: string;
    customQuestionSubtitle: string;
    askWhatsApp: string;
    items: {
      id: string;
      question: string;
      answer: string;
    }[];
  };
  cta: {
    limitedBadge: string;
    title: string;
    subtitle: string;
    bookBtn: string;
    chatBtn: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
  };
  modal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    levelLabel: string;
    goalLabel: string;
    scheduleLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    privacyNote: string;
    successTitle: string;
    successMsg: string;
    openWhatsAppBtn: string;
    levels: string[];
    goals: string[];
    schedules: string[];
  };
  footer: {
    bio: string;
    acceptingBadge: string;
    modalityText: string;
    navTitle: string;
    connectTitle: string;
    connectDesc: string;
    backToTop: string;
    rights: string;
  };
  floatingWhatsApp: {
    tooltip: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      services: 'Services',
      process: 'Methodology',
      plans: 'Plans',
      testimonials: 'Reviews',
      faq: 'FAQ',
      bookLesson: 'Book Free Lesson',
      englishTeacher: 'English Educator',
    },
    hero: {
      badge: 'Certified English Educator & Language Coach',
      badgeExp: '• Certified A1-A2 at Setacademy.CA (2+ Years Experience)',
      titleStart: 'Helping You Speak English with',
      titleHighlight: 'Confidence',
      titleEnd: '.',
      subtitle:
        'Transform your English from hesitant to spontaneous. 100% online personalized coaching, conversation practice, and commercial communication designed to lead you to natural fluency and help you communicate with the world in the most commercial language on Earth: English.',
      bookFree: 'Book a Free Lesson',
      viewExp: 'View Experience',
      indicator1: 'Personalized Lessons',
      indicator2: '100% Online',
      indicator3: 'Monday to Sunday (Flexible)',
      indicator4: 'Practical Learning',
      ratingReviews: '50+ Verified Student Reviews',
      lessonsDelivered: '500+ Lessons',
      lessonsGoalRate: 'Delivered with 98% goal achievement rate',
      liveAvailable: 'Live Slots Available',
    },
    trusted: {
      tag: 'Teaching Credentials & Experience',
      items: [
        { label: 'A1 & A2 Certified', sub: 'Accredited by Setacademy.CA' },
        { label: 'Setacademy.CA', sub: 'Tinaquillo, Cojedes (RIF 506495066)' },
        { label: 'Commercial English', sub: 'The World’s Main Business Language' },
        { label: 'Path to Fluency', sub: 'Communicate with the World' },
        { label: 'Proven Methodology', sub: 'Communicative CLT' },
      ],
    },
    about: {
      tag: 'About Ariam Herrera',
      titleStart: 'Passionate About Empowering',
      titleHighlight: 'Every Voice',
      titleEnd: '.',
      p1: 'Hello! I am Ariam, an experienced English educator certified in A1 & A2 levels by Setacademy.CA (RIF J-506495066, Tinaquillo, Cojedes), where I have imparted knowledge for over 2+ years and continue teaching to this day. My mission is to guide you toward true language fluency so you can confidently communicate with the world in the most commercial language on Earth: English.',
      p2: 'Lessons are conducted 100% online worldwide. If you are located in Venezuela, Cojedes State and prefer in-person sessions, we can coordinate it directly via WhatsApp message. I tailor every session to your exact cognitive style and schedule.',
      cltTitle: 'Communicative CLT',
      cltQuote: '"We don\'t memorize endless grammar charts; we use English naturally from day one."',
      highlights: [
        'Student-Centered Active Learning',
        'Real-Time Gentle Error Correction',
        'Phonetics & Accent Reduction Mastery',
        'Personalized Digital Resources & Progress Tracking',
      ],
      disciplinesTag: 'Core Specialized Disciplines',
      disciplines: [
        'Conversation & Fluency',
        'Practical Grammar & Structure',
        'Commercial & Workplace English',
        'Adults & Personal Growth',
        'Kids & Teens Mentorship',
        'A1 & A2 Certified Coaching',
      ],
    },
    experience: {
      tag: 'Track Record & Pedagogy',
      titleStart: 'Academic & Teaching',
      titleHighlight: 'Experience',
      subtitle:
        'Proven dedication at Setacademy.CA (Tinaquillo, Cojedes), language mentorship programs, and international private coaching.',
      items: [
        {
          year: '2023 - Present',
          role: 'English Instructor (A1 & A2 Certified)',
          place: 'Setacademy.CA (Tinaquillo, Cojedes)',
          description:
            'Active certified instructor at Setacademy.CA (RIF J-506495066), shaping bilingual leaders with over 2+ continuous years of teaching experience.',
        },
        {
          year: '2024 - Present',
          role: 'Conversation & Commercial English Coach',
          place: 'Private Online Practice',
          description:
            'Personalized 100% online coaching designed to lead students and professionals to real fluency in the world’s most commercial language.',
        },
        {
          year: '2022 - 2023',
          role: 'Language Mentor & Phonetics Coach',
          place: 'Practical Mentorship Programs',
          description:
            'Conversational workshops, accent reduction, and confidence coaching for real-world speaking situations.',
        },
      ],
    },
    stats: {
      items: [
        {
          value: 200,
          suffix: '+',
          label: 'Successful Students',
          description: 'Empowered with fluent speaking & confidence',
        },
        {
          value: 2,
          suffix: '+',
          label: 'Years of Experience',
          description: 'Teaching at Setacademy.CA and private coaching',
        },
        {
          value: 500,
          suffix: '+',
          label: 'Lessons Delivered',
          description: 'Dynamic 1-on-1 and interactive live sessions',
        },
        {
          value: 98,
          suffix: '%',
          label: 'Satisfaction Rate',
          description: 'Verified positive reviews from active learners',
        },
      ],
    },
    services: {
      tag: 'Tailored Learning Programs',
      titleStart: 'Focused Services for',
      titleHighlight: 'Real Results',
      subtitle:
        'Essential language pathways designed to accelerate your speaking confidence, commercial fluency, and ability to communicate with the world.',
      popularBadge: '★ Most Popular',
      bookProgram: 'Inquire / Book This Program',
      items: [
        {
          id: 'private-lessons',
          title: 'Private 1-on-1 Coaching',
          subtitle: 'Tailored 100% to your pace, schedule, and cognitive learning style.',
          description:
            'High-impact individualized sessions designed around your specific career or personal goals with real-time feedback and customized digital guidance.',
          iconName: 'UserCheck',
          level: 'A1 - A2 & Fluency',
          isPopular: true,
          features: [
            'Diagnostic assessment & custom roadmap',
            'Monday to Sunday flexible scheduling',
            'Session notes, vocabulary exercises & audio guides',
            'Continuous personalized progress evaluation',
          ],
        },
        {
          id: 'conversation-practice',
          title: 'Conversation & Natural Fluency',
          subtitle: 'Overcome fear, eliminate mental translation, and master real idioms.',
          description:
            'Dynamic discussion-driven classes focused on pronunciation, spontaneous rhythm, vocabulary expansion, and real-world situational dialogue to communicate with the world.',
          iconName: 'MessageSquare',
          level: 'Conversational Fluency',
          isPopular: false,
          features: [
            'Contemporary debate & real-world situational topics',
            'Accent reduction and phonetics coaching',
            'Idioms, phrasal verbs & colloquial expressions',
            '80% student talk time for fast confidence',
          ],
        },
        {
          id: 'business-and-exams',
          title: 'Business & Commercial English',
          subtitle: 'Excel in global job interviews, meetings, and workplace communication.',
          description:
            'Targeted coaching for developers, entrepreneurs, and professionals needing crisp workplace communication, interview readiness, and commercial fluency.',
          iconName: 'Briefcase',
          level: 'Commercial English',
          isPopular: false,
          features: [
            'Job interview simulations & resume / portfolio review',
            'Commercial dialogue & workplace scenario practice',
            'Executive presentations & meeting communication skills',
            'Professional emails & cross-cultural communication',
          ],
        },
      ],
    },
    process: {
      tag: 'Roadmap to Fluency',
      titleStart: 'A Streamlined 4-Step',
      titleHighlight: 'Learning Process',
      subtitle:
        'A tested, goal-oriented pedagogical framework designed to turn language theory into second nature.',
      items: [
        {
          step: '01',
          title: 'Discover & Assess',
          subtitle: 'Free Initial Diagnostic',
          description:
            'We evaluate your starting level, identify core friction points (vocabulary gaps, pronunciation or anxiety), and understand your exact target.',
          keyDeliverable: 'Level Diagnostic & Needs Analysis',
        },
        {
          step: '02',
          title: 'Tailored Plan',
          subtitle: 'Customized Curriculum',
          description:
            'I build a modular learning roadmap with actionable milestones, selected materials, and a frequency tailored to your weekly availability.',
          keyDeliverable: 'Personalized Roadmap & Resource Kit',
        },
        {
          step: '03',
          title: 'Dynamic Practice',
          subtitle: 'Active Communication',
          description:
            'Engage in high-energy interactive sessions where you speak from day one. You receive immediate phonetics corrections and structured conversational drills.',
          keyDeliverable: 'Live Sessions & Structured Feedback',
        },
        {
          step: '04',
          title: 'Fluency & Achieve',
          subtitle: 'Measurable Outcomes',
          description:
            'Track your progress through objective milestone evaluations, unlock confident spontaneous communication, and succeed in your commercial and daily interactions.',
          keyDeliverable: 'Fluency Mastery & Confidence',
        },
      ],
    },
    whyChooseMe: {
      tag: 'Why Learn With Ariam',
      titleStart: 'The Distinctive Edge in',
      titleHighlight: 'Language Coaching',
      subtitle:
        'Experience an empathetic, ultra-structured educational journey where every minute is invested in your personal growth.',
      guaranteeText: 'Guaranteed Personal Care',
      items: [
        {
          id: 'personalized-learning',
          title: 'Personalized Learning',
          description:
            'Every syllabus is customized to your exact goals, learning speed, and professional industry, combining high-quality structured textbooks with dynamic conversational practice.',
          highlight: 'Structured & Tailored Curriculum',
        },
        {
          id: 'flexible-schedule',
          title: 'Monday to Sunday Schedule',
          description:
            'Choose the time slot that best fits your routine from Monday to Sunday, with total personalization and flexible rescheduling.',
          highlight: 'Monday to Sunday Flexibility',
        },
        {
          id: 'continuous-feedback',
          title: 'Continuous Feedback',
          description:
            'Receive actionable, real-time error corrections, phonetics guidance, and curated post-class summaries without feeling judged or interrupted.',
          highlight: 'Direct Progress Tracking',
        },
        {
          id: 'interactive-lessons',
          title: 'Interactive Modern Tools',
          description:
            'Utilize digital whiteboards, real-time collaborative docs, podcasts, curated video snippets, and contemporary articles for stimulating learning.',
          highlight: 'Engaging Multimedia',
        },
        {
          id: 'real-communication',
          title: 'Real Communication',
          description:
            'Focus 80% of class time on active speaking. You learn English by using it in realistic dialogues, debates, and commercial simulations.',
          highlight: '80% Student Talk Time',
        },
        {
          id: 'friendly-environment',
          title: 'Supportive & Friendly',
          description:
            'A warm, encouraging atmosphere where making mistakes is welcomed as the fastest stepping stone to natural confidence.',
          highlight: 'Zero Pressure & High Empathy',
        },
      ],
    },
    pricingPlans: {
      tag: 'Investment & Flexibility',
      titleStart: 'Study Plans',
      titleHighlight: 'Tailored to You',
      subtitle:
        'The investment for each program depends on the weekly hours and course intensity. We coordinate your plan directly with you to fit your schedule and budget.',
      customPriceNote: 'Custom rate tailored to your frequency',
      bannerTitle: 'How do we coordinate your final lesson pricing?',
      bannerText:
        'Every student has unique goals and availability. Therefore, the final pricing is discussed and agreed upon via direct WhatsApp message, where we evaluate your ideal hours and intensity to guarantee a fair budget tailored to your needs.',
      chatPricingBtn: 'Inquire About Plans via WhatsApp',
      bookFreeDiagnostic: 'Schedule Free Diagnostic Lesson',
      cards: [
        {
          badge: '3 - 4 Hours / Week',
          title: 'Base Plan',
          description:
            'Ideal for learners who want to improve their English steadily and solidly without overloading their weekly routine.',
          feat1: 'Flexible scheduling from Monday to Sunday',
          feat2: 'Structured textbooks & learning materials included',
          feat3: 'Continuous conversational practice',
        },
        {
          badge: '5 - 6 Hours / Week',
          title: 'Intensive Training',
          description:
            'Acceleration for those preparing for job interviews, upcoming trips, or unlocking fluency in record time.',
          feat1: 'Daily immersion and conversational drills',
          feat2: 'Real-world scenarios and pronunciation refinement',
          feat3: 'Priority schedule availability',
        },
        {
          badge: 'Custom Tailored',
          title: 'Personalized Plan',
          description:
            'Crafted according to client needs: corporate commercial English, tech English for developers, or 1-on-1 focus.',
          feat1: '100% customized topics and milestones',
          feat2: 'Coordinated schedule from Monday to Sunday',
          feat3: 'Continuous individual progress tracking',
        },
      ],
    },
    testimonials: {
      tag: 'Verified Student Feedback',
      titleStart: 'Real Stories, Real',
      titleHighlight: 'Fluency Results',
      subtitle:
        'Discover how ambitious professionals and students transformed their confidence and opened international opportunities.',
      verifiedResult: '5.0 Verified Result',
      verifiedReviewsText: '100% Verified Student Reviews',
      globalRatingText: '4.98 / 5.0 Global Rating',
      items: [
        {
          id: '1',
          name: 'Carlos Mendoza',
          role: 'Senior Software Engineer',
          company: 'Fintech Remote',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Thanks to Ariam, I was able to pass my technical interviews with a US tech company and land a $65k/year remote role. Her focus on professional vocabulary and mock interviews was game-changing.',
          outcome: 'Landed US Senior Developer Job',
          programTaken: 'Business English & Tech Interviews',
        },
        {
          id: '2',
          name: 'Valeria Sotomayor',
          role: 'Marketing Lead',
          company: 'BrandLab Global',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'I was always afraid of speaking in client meetings because of my accent. Ariam created such a safe space that within 3 months I was leading international syncs with native English speakers.',
          outcome: 'Leads Global Team Meetings Flawlessly',
          programTaken: 'Fluency & Pronunciation Masterclass',
        },
        {
          id: '3',
          name: 'Dr. Alejandro Peña',
          role: 'Medical Resident & Researcher',
          company: 'Hospital',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'I needed to master fluent medical communication in English. Ariam helped me speak naturally and with precision. I presented my medical fellowship work with absolute confidence!',
          outcome: 'Presented Research Internationally in English',
          programTaken: 'English for Medical Professionals',
        },
        {
          id: '4',
          name: 'Camila Rodriguez',
          role: 'Architecture Student',
          company: 'Design Practice',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Her lessons are never boring. We analyze architectural case studies, TED talks, and everyday topics. Learning with Ariam feels like talking to a friend who happens to be an expert pedagogue.',
          outcome: 'Communicates Fluently in Global Workshops',
          programTaken: 'Conversational Fluency & Writing',
        },
        {
          id: '5',
          name: 'Gabriel Morales',
          role: 'Product Manager',
          company: 'E-commerce Scaleup',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'The flexibility and structured tracking she offers is unmatched. Every week I get a summary with new idioms, phrasal verbs, and error notes. The ROI on these classes is incredible.',
          outcome: 'Promoted to International PM',
          programTaken: 'Commercial & Workplace English',
        },
      ],
    },
    faq: {
      tag: 'Frequently Asked Questions',
      titleStart: 'Everything You Need to',
      titleHighlight: 'Know',
      subtitle:
        'Clear answers regarding class logistics, materials, scheduling, and personalized learning roadmaps.',
      customQuestionTitle: 'Have a specific question not covered here?',
      customQuestionSubtitle: 'Chat directly with Ariam via WhatsApp (+58 414 597 3481) for instant answers.',
      askWhatsApp: 'Ask on WhatsApp',
      items: [
        {
          id: 'modality',
          question: 'How are lessons conducted (Online vs. In-Person)?',
          answer:
            'Lessons are conducted 100% online live via Google Meet or Zoom, utilizing interactive digital whiteboards, real-time shared documents, and session recordings. If you are located in Venezuela, Cojedes State and prefer in-person sessions, we can coordinate it directly via WhatsApp message.',
        },
        {
          id: 'schedule',
          question: 'What days and hours are available?',
          answer:
            'Sessions are available from Monday to Sunday with fully customized schedules adapted to your time zone and availability. If you need to reschedule a session, you can do so easily by giving advance notice.',
        },
        {
          id: 'duration',
          question: 'How long is each lesson and what is the recommended frequency?',
          answer:
            'Standard sessions last 60 minutes. For immersion or intensive interview preparation, 90-minute sessions are also available. We typically recommend 2 to 3 sessions per week for steady, rapid fluency progression.',
        },
        {
          id: 'materials',
          question: 'Do I need to purchase expensive books or materials?',
          answer:
            'No extra book purchases are necessary! All learning materials, tailored slide decks, audio tracks, digital worksheets, and personalized digital notes are included completely free with your program.',
        },
        {
          id: 'level-assessment',
          question: 'How do I know my current English level before starting?',
          answer:
            'We begin with a complimentary 20-minute diagnostic session. We evaluate your speaking, listening, grammar, and vocabulary, and design your tailored roadmap toward real conversational fluency.',
        },
        {
          id: 'pricing',
          question: 'What payment methods and lesson plans are available?',
          answer:
            'We offer personalized monthly plans tailored to your learning frequency and goals. Payments are accepted smoothly via Zelle, PayPal, Wise, Bank Transfer, or Binance (USDT).',
        },
      ],
    },
    cta: {
      limitedBadge: 'Limited Slots Available This Month',
      title: 'Ready to Speak English with Unshakable Confidence?',
      subtitle:
        'Book your complimentary 20-minute diagnostic session today. We will assess your current level, identify key areas for growth, and map out your personalized path to fluency in the world’s most commercial language.',
      bookBtn: 'Book Your First Lesson',
      chatBtn: 'Chat on WhatsApp',
      benefit1: 'Free 20-min Diagnostic',
      benefit2: 'Zero Long-term Lock-in',
      benefit3: '100% Tailored Syllabus',
    },
    modal: {
      title: 'Book Free Assessment Lesson',
      subtitle: '20-Minute Level Diagnostic • Zero Obligation',
      nameLabel: 'Full Name *',
      emailLabel: 'Email Address *',
      phoneLabel: 'WhatsApp / Phone *',
      levelLabel: 'Current Level',
      goalLabel: 'Primary Goal',
      scheduleLabel: 'Preferred Schedule (Mon - Sun)',
      notesLabel: "Anything specific you'd like to work on? (Optional)",
      notesPlaceholder: 'e.g. Preparing for an interview in 3 weeks, fear of speaking in meetings...',
      submitBtn: 'Confirm Free Lesson via WhatsApp',
      privacyNote: 'Your information is 100% private. Instant reply via WhatsApp (+58 414 597 3481).',
      successTitle: 'Awesome!',
      successMsg:
        'Opening WhatsApp to connect directly with Ariam. If the chat did not open automatically, click the button below:',
      openWhatsAppBtn: 'Open WhatsApp Chat Now',
      levels: [
        'A0 - Absolute Beginner',
        'A1 - Basic (Foundations)',
        'A2 - Elementary (Basic Dialogue)',
        'Intermediate (Seeking Real Fluency)',
        'Professional (Commercial & Business English)',
      ],
      goals: [
        'Fluency & Spontaneous Speaking',
        'Commercial & Business English',
        'Job Interview & Career Preparation',
        'Grammar Mastery & Practical Dialogue',
        'Start from Zero (A1-A2 Foundations)',
      ],
      schedules: [
        'Monday to Friday - Mornings (8:00am - 12:00pm)',
        'Monday to Friday - Afternoons (1:00pm - 5:00pm)',
        'Monday to Friday - Evenings (6:00pm - 9:00pm)',
        'Weekends (Saturday & Sunday)',
        'Custom Schedule / Discuss via WhatsApp',
      ],
    },
    footer: {
      bio: 'Empowering professionals, students, and ambitious learners worldwide to master English with fluency, precision, and natural confidence.',
      acceptingBadge: 'Slots Available',
      modalityText: '100% Online',
      navTitle: 'Navigation',
      connectTitle: 'Connect & Inquiries',
      connectDesc: 'Ready to level up your English? Direct inquiries and personalized lesson bookings:',
      backToTop: 'Back to Top',
      rights: 'All rights reserved.',
    },
    floatingWhatsApp: {
      tooltip: 'Chat with Ariam (+58 414 597 3481)',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      experience: 'Experiencia',
      services: 'Servicios',
      process: 'Metodología',
      plans: 'Planes',
      testimonials: 'Opiniones',
      faq: 'Preguntas',
      bookLesson: 'Reservar Clase Gratis',
      englishTeacher: 'Profesora de Inglés',
    },
    hero: {
      badge: 'Profesora de Inglés & Coach de Idiomas',
      badgeExp: '• Certificación A1-A2 & Docente en Setacademy.CA (2+ Años)',
      titleStart: 'Te ayudo a hablar inglés con',
      titleHighlight: 'Confianza',
      titleEnd: '.',
      subtitle:
        'Transforma tu inglés de la duda a la espontaneidad. Clases personalizadas 100% online y práctica conversacional diseñadas para llevarte a la fluidez del idioma y ayudarte a comunicarte con el mundo a través del idioma más comercial que existe: el inglés.',
      bookFree: 'Reservar Clase Gratis',
      viewExp: 'Ver Experiencia',
      indicator1: 'Clases Personalizadas',
      indicator2: '100% Online',
      indicator3: 'Lunes a Domingo (Personalizado)',
      indicator4: 'Aprendizaje Práctico',
      ratingReviews: '50+ Reseñas Verificadas de Alumnos',
      lessonsDelivered: '500+ Clases',
      lessonsGoalRate: 'Impartidas con 98% de éxito en metas',
      liveAvailable: 'Cupos Disponibles',
    },
    trusted: {
      tag: 'Experiencia Docente & Formación en Idiomas',
      items: [
        { label: 'Certificación A1 & A2', sub: 'Acreditada por Setacademy.CA' },
        { label: 'Setacademy.CA', sub: 'Tinaquillo, Edo. Cojedes (RIF 506495066)' },
        { label: 'Inglés Comercial & Laboral', sub: 'El Idioma Más Comercial del Mundo' },
        { label: 'Ruta Hacia la Fluidez', sub: 'Comunícate con el Mundo' },
        { label: 'Metodología Comprobada', sub: 'Enfoque Comunicativo CLT' },
      ],
    },
    about: {
      tag: 'Sobre Ariam Herrera',
      titleStart: 'Apasionada por empoderar',
      titleHighlight: 'Cada Voz',
      titleEnd: '.',
      p1: '¡Hola! Soy Ariam, una profesional de la enseñanza con amplia experiencia en Setacademy.CA (RIF J-506495066, Tinaquillo, Cojedes), donde he impartido conocimientos por más de 2 años y sigo activa como docente certificada A1 y A2. Mi objetivo es guiarte hacia la fluidez del idioma para que puedas comunicarte con el mundo a través del idioma más comercial del planeta: el inglés.',
      p2: 'Las clases se imparten 100% online. Si te encuentras en Venezuela, Estado Cojedes y deseas una modalidad presencial, podemos coordinarlo directamente por mensaje de WhatsApp. Diseño cada sesión a la medida de tu ritmo y estilo de aprendizaje.',
      cltTitle: 'Metodología Comunicativa CLT',
      cltQuote: '"No memorizamos listas eternas de reglas; usamos el inglés de forma práctica y real desde el primer día."',
      highlights: [
        'Aprendizaje Activo Centrado en el Alumno',
        'Corrección Amable y Continua en Tiempo Real',
        'Fonética y Reducción de Acento',
        'Seguimiento Continuo & Recursos Digitales',
      ],
      disciplinesTag: 'Áreas de Especialización',
      disciplines: [
        'Conversación & Fluidez',
        'Gramática Práctica & Estructura',
        'Inglés Comercial & Laboral',
        'Adultos & Crecimiento Personal',
        'Niños & Adolescentes',
        'Certificación A1 & A2 (Setacademy)',
      ],
    },
    experience: {
      tag: 'Trayectoria & Pedagogía',
      titleStart: 'Experiencia Académica &',
      titleHighlight: 'Docente',
      subtitle:
        'Dedicación comprobada en Setacademy.CA (Tinaquillo, Edo. Cojedes), tutorías de idiomas y coaching privado internacional.',
      items: [
        {
          year: '2023 - Presente',
          role: 'Instructora de Inglés (A1 y A2)',
          place: 'Setacademy.CA (Tinaquillo, Cojedes)',
          description:
            'Docente activa y certificada en Setacademy.CA (RIF J-506495066), formando líderes bilingües con más de 2 años de experiencia continua.',
        },
        {
          year: '2024 - Presente',
          role: 'Coach de Conversación & Inglés Comercial',
          place: 'Práctica Privada Online',
          description:
            'Clases personalizadas 100% online para llevar a estudiantes y profesionales a la fluidez real en el idioma más comercial del mundo.',
        },
        {
          year: '2022 - 2023',
          role: 'Mentora de Idiomas & Fonética',
          place: 'Programas de Mentoría Práctica',
          description:
            'Práctica conversacional, reducción de acento y desarrollo de seguridad al hablar en situaciones reales.',
        },
      ],
    },
    stats: {
      items: [
        {
          value: 200,
          suffix: '+',
          label: 'Alumnos Exitosos',
          description: 'Hablando con fluidez y avanzando en sus metas',
        },
        {
          value: 2,
          suffix: '+',
          label: 'Años de Experiencia',
          description: 'Docente en Setacademy.CA y mentoría privada',
        },
        {
          value: 500,
          suffix: '+',
          label: 'Clases Impartidas',
          description: 'Sesiones personalizadas 1 a 1 y dinámicas en vivo',
        },
        {
          value: 98,
          suffix: '%',
          label: 'Satisfacción',
          description: 'Opiniones y resultados positivos verificados',
        },
      ],
    },
    services: {
      tag: 'Programas de Aprendizaje a Medida',
      titleStart: 'Servicios Clave para',
      titleHighlight: 'Resultados Reales',
      subtitle:
        'Rutas de aprendizaje diseñadas para acelerar tu confianza al hablar, tu fluidez y tu capacidad para comunicarte con el mundo en el idioma más comercial que existe.',
      popularBadge: '★ Más Popular',
      bookProgram: 'Consultar / Reservar Este Programa',
      items: [
        {
          id: 'private-lessons',
          title: 'Clases Privadas 1 a 1',
          subtitle: 'Adaptadas 100% a tu ritmo, horarios y estilo personal de aprendizaje.',
          description:
            'Sesiones individuales de alto impacto diseñadas en torno a tus objetivos profesionales o personales, con retroalimentación instantánea y notas digitales personalizadas.',
          iconName: 'UserCheck',
          level: 'A1 - A2 & Fluidez Real',
          isPopular: true,
          features: [
            'Diagnóstico inicial y ruta de aprendizaje a medida',
            'Horarios flexibles de lunes a domingo',
            'Notas de sesión, ejercicios de vocabulario y grabaciones',
            'Evaluación continua del progreso real',
          ],
        },
        {
          id: 'conversation-practice',
          title: 'Conversación & Fluidez Real',
          subtitle: 'Supera el miedo, elimina la traducción mental y domina modismos.',
          description:
            'Clases prácticas basadas en debates contemporáneos, corrección fonética, pronunciación natural y diálogos para comunicarte con el mundo.',
          iconName: 'MessageSquare',
          level: 'Fluidez Conversacional',
          isPopular: false,
          features: [
            'Temas de debate actuales y simulaciones situacionales',
            'Entrenamiento en fonética y reducción de acento',
            'Phrasal verbs, modismos y expresiones comerciales',
            '80% del tiempo de clase dedicado a tu conversación',
          ],
        },
        {
          id: 'business-and-exams',
          title: 'Inglés Comercial & Laboral',
          subtitle: 'Destaca en entrevistas de trabajo, reuniones y comunicación internacional.',
          description:
            'Especialización para profesionales, programadores y emprendedores que necesitan comunicarse con precisión en el trabajo con el idioma comercial del mundo.',
          iconName: 'Briefcase',
          level: 'Inglés Comercial',
          isPopular: false,
          features: [
            'Simulacros de entrevistas laborales y revisión de CV',
            'Práctica de situaciones y diálogos del entorno comercial',
            'Presentaciones de impacto y comunicación en reuniones',
            'Redacción de correos ejecutivos y etiqueta profesional',
          ],
        },
      ],
    },
    process: {
      tag: 'Ruta hacia la Fluidez',
      titleStart: 'Un Proceso de 4 Pasos',
      titleHighlight: 'Estructurado y Claro',
      subtitle:
        'Un marco pedagógico probado para transformar la teoría del inglés en una habilidad natural y espontánea.',
      items: [
        {
          step: '01',
          title: 'Diagnóstico Inicial',
          subtitle: 'Evaluación Gratuita',
          description:
            'Evaluamos tu punto de partida, identificamos áreas de mejora (vocabulario, pronunciación o inseguridad) y definimos tu ruta hacia la fluidez.',
          keyDeliverable: 'Diagnóstico de Nivel & Análisis de Necesidades',
        },
        {
          step: '02',
          title: 'Plan Personalizado',
          subtitle: 'Plan de Estudio a Medida',
          description:
            'Diseño una ruta de aprendizaje modular con hitos claros, materiales seleccionados y una frecuencia ajustada a tu disponibilidad semanal.',
          keyDeliverable: 'Ruta Personalizada & Materiales Incluidos',
        },
        {
          step: '03',
          title: 'Práctica Dinámica',
          subtitle: 'Comunicación Activa',
          description:
            'Participas en clases interactivas donde hablas desde el primer día, recibiendo correcciones fonéticas en tiempo real y dinámicas prácticas.',
          keyDeliverable: 'Sesiones en Vivo & Retroalimentación Directa',
        },
        {
          step: '04',
          title: 'Fluidez & Logro',
          subtitle: 'Resultados Medibles',
          description:
            'Monitorea tu evolución mediante evaluaciones periódicas, habla con espontaneidad y comunícate con el mundo sin barreras.',
          keyDeliverable: 'Dominio de Fluidez & Confianza',
        },
      ],
    },
    whyChooseMe: {
      tag: 'Por Qué Aprender Con Ariam',
      titleStart: 'El Valor Diferencial de mi',
      titleHighlight: 'Método de Enseñanza',
      subtitle:
        'Disfruta de una experiencia educativa empática, flexible y estructurada donde cada minuto está enfocado en tu desarrollo.',
      guaranteeText: 'Atención 100% Personalizada',
      items: [
        {
          id: 'personalized-learning',
          title: 'Aprendizaje Personalizado',
          description:
            'Cada plan se adapta a tus metas, velocidad de aprendizaje y sector profesional, integrando libros estructurados de alta calidad con práctica conversacional dinámica.',
          highlight: 'Plan 100% a tu Medida',
        },
        {
          id: 'flexible-schedule',
          title: 'Horarios de Lunes a Domingo',
          description:
            'Elige el horario que mejor se adapte a tu rutina de lunes a domingo, con personalización total y flexibilidad para reprogramar.',
          highlight: 'Lunes a Domingo con Personalización',
        },
        {
          id: 'continuous-feedback',
          title: 'Retroalimentación Continua',
          description:
            'Recibe correcciones claras y constructivas en pronunciación y gramática en tiempo real, en un espacio de total confianza.',
          highlight: 'Seguimiento Constante',
        },
        {
          id: 'interactive-lessons',
          title: 'Herramientas Digitales Modernas',
          description:
            'Pizarras interactivas, documentos compartidos en vivo, podcasts, videos actuales y artículos reales para un aprendizaje dinámico.',
          highlight: 'Multimedia Interactivo',
        },
        {
          id: 'real-communication',
          title: 'Comunicación Real',
          description:
            'El 80% del tiempo de clase hablas tú. Aprendes a pensar en inglés a través de conversaciones y debates prácticos.',
          highlight: '80% Tiempo de Habla del Alumno',
        },
        {
          id: 'friendly-environment',
          title: 'Ambiente Cercano y Cálido',
          description:
            'Un espacio amigable y seguro donde equivocarse es bienvenido como la mejor herramienta para ganar confianza.',
          highlight: 'Cero Presión & Total Empatía',
        },
      ],
    },
    pricingPlans: {
      tag: 'Inversión & Flexibilidad',
      titleStart: 'Planes de Estudio',
      titleHighlight: 'Adaptados a Ti',
      subtitle:
        'El valor de cada programa depende del número de horas semanales y de la intensidad del curso. Coordinamos el plan directamente contigo para ajustarlo a tu ritmo y presupuesto.',
      customPriceNote: 'Tarifa personalizada según frecuencia',
      bannerTitle: '¿Cómo coordinamos el precio final de tus clases?',
      bannerText:
        'Cada persona tiene objetivos y disponibilidad diferentes. Por eso, el precio final se discute y acuerda a través de mensaje directo de WhatsApp, donde evaluamos tu número de horas y la intensidad ideal para ti, garantizando un presupuesto justo y a tu medida.',
      chatPricingBtn: 'Consultar Planes por WhatsApp',
      bookFreeDiagnostic: 'Agendar Clase Diagnóstico Gratis',
      cards: [
        {
          badge: '3 - 4 Horas / Semana',
          title: 'Plan Base',
          description:
            'Ideal para estudiantes o profesionales que desean aprender o perfeccionar su inglés de manera constante y sólida cada semana.',
          feat1: 'Horarios flexibles de Lunes a Domingo',
          feat2: 'Material estructurado y libros pedagógicos',
          feat3: 'Práctica conversacional continua',
        },
        {
          badge: '5 - 6 Horas / Semana',
          title: 'Entrenamiento Intensivo',
          description:
            'Aceleración para quienes necesitan prepararse para entrevistas laborales, viajes inmediatos o desbloquear la fluidez en tiempo récord.',
          feat1: 'Inmersión y práctica conversacional diaria',
          feat2: 'Simulacros reales y corrección fonética',
          feat3: 'Prioridad en disponibilidad de agenda',
        },
        {
          badge: 'A Tu Medida',
          title: 'Plan Personalizado',
          description:
            'Diseñado según los requerimientos del cliente: inglés comercial corporativo, preparación técnica para desarrolladores o clases individuales específicas.',
          feat1: 'Objetivos y temas 100% personalizados',
          feat2: 'Horarios a coordinar de Lunes a Domingo',
          feat3: 'Seguimiento individualizado continuo',
        },
      ],
    },
    testimonials: {
      tag: 'Opiniones Verificadas',
      titleStart: 'Historias Reales,',
      titleHighlight: 'Resultados Reales',
      subtitle:
        'Descubre cómo estudiantes y profesionales transformaron su seguridad al hablar y abrieron nuevas puertas en el mundo.',
      verifiedResult: '5.0 Resultado Verificado',
      verifiedReviewsText: '100% Reseñas Verificadas de Alumnos',
      globalRatingText: '4.98 / 5.0 Calificación Global',
      items: [
        {
          id: '1',
          name: 'Carlos Mendoza',
          role: 'Senior Software Engineer',
          company: 'Fintech Remote',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Gracias a Ariam aprobé las entrevistas técnicas con una empresa de software en EE.UU. y conseguí mi rol remoto de $65k/año. Su preparación en entrevistas técnicas y vocabulario profesional marcó la diferencia.',
          outcome: 'Contratado como Senior Dev en EE.UU.',
          programTaken: 'Business English & Tech Interviews',
        },
        {
          id: '2',
          name: 'Valeria Sotomayor',
          role: 'Marketing Lead',
          company: 'BrandLab Global',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Siempre me daba miedo hablar en reuniones con clientes por mi acento. Ariam creó un espacio tan seguro que en 3 meses ya estaba liderando reuniones con clientes angloparlantes nativos.',
          outcome: 'Lidera Reuniones Globales con Fluidez',
          programTaken: 'Fluency & Pronunciation Masterclass',
        },
        {
          id: '3',
          name: 'Dr. Alejandro Peña',
          role: 'Médico Residente e Investigador',
          company: 'Hospital',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Necesitaba dominar la comunicación médica en inglés. Ariam me ayudó a expresarme con fluidez y precisión para presentar investigaciones internacionales.',
          outcome: 'Presentó Investigación Médica en Inglés',
          programTaken: 'Inglés para Profesionales Médicos',
        },
        {
          id: '4',
          name: 'Camila Rodriguez',
          role: 'Estudiante de Arquitectura',
          company: 'Estudio de Diseño',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'Las clases son súper amenas. Analizamos casos reales, charlas TED y temas del día a día. Aprender con Ariam es como conversar con una amiga que es una experta pedagoga.',
          outcome: 'Se Comunica con Fluidez en Talleres Globales',
          programTaken: 'Fluidez Conversacional & Redacción',
        },
        {
          id: '5',
          name: 'Gabriel Morales',
          role: 'Product Manager',
          company: 'E-commerce Scaleup',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
          rating: 5,
          quote:
            'El seguimiento y la flexibilidad que ofrece no tienen comparación. Cada semana tengo un resumen con nuevos modismos, phrasal verbs y notas. El retorno de inversión es total.',
          outcome: 'Promovido a PM Internacional',
          programTaken: 'Inglés Comercial & Laboral',
        },
      ],
    },
    faq: {
      tag: 'Preguntas Frecuentes',
      titleStart: 'Todo lo que Necesitas',
      titleHighlight: 'Saber',
      subtitle:
        'Respuestas claras sobre la dinámica de las clases, materiales, horarios y planes personalizados.',
      customQuestionTitle: '¿Tienes alguna pregunta específica no listada aquí?',
      customQuestionSubtitle: 'Escríbele directamente a Ariam por WhatsApp (+58 414 597 3481) para resolver cualquier duda.',
      askWhatsApp: 'Preguntar por WhatsApp',
      items: [
        {
          id: 'modality',
          question: '¿Cómo se imparten las clases (Online vs. Presencial)?',
          answer:
            'Las clases se imparten 100% online en vivo vía Google Meet o Zoom, con pizarras digitales interactivas, material en tiempo real y notas personalizadas. Si te encuentras en Venezuela, Estado Cojedes y deseas una modalidad presencial, podemos discutirlo y coordinarlo directamente por mensaje de WhatsApp.',
        },
        {
          id: 'schedule',
          question: '¿Cuáles son los horarios y días disponibles?',
          answer:
            'Las sesiones están disponibles de lunes a domingo con horarios totalmente personalizados y adaptados a tu zona horaria y disponibilidad. Si necesitas reprogramar alguna sesión, puedes hacerlo avisando con anticipación.',
        },
        {
          id: 'duration',
          question: '¿Cuánto dura cada clase y cuál es la frecuencia recomendada?',
          answer:
            'Las clases estándar duran 60 minutos (también hay sesiones de 90 minutos para preparación intensiva de entrevistas laborales). La frecuencia recomendada para un avance rápido y constante es de 2 a 3 clases por semana.',
        },
        {
          id: 'materials',
          question: '¿Debo comprar libros o pagar materiales adicionales?',
          answer:
            '¡No tienes que comprar libros costosos! Todo el material didáctico, guías personalizadas, audios, ejercicios prácticos y resúmenes digitales están 100% incluidos en tu programa.',
        },
        {
          id: 'level-assessment',
          question: '¿Cómo se evalúa mi nivel de inglés antes de iniciar?',
          answer:
            'Comenzamos con una sesión de diagnóstico gratuita de 20 minutos donde evaluamos tu punto de partida en fluidez, comprensión, gramática y vocabulario, y definimos tu plan hacia la fluidez comunicativa.',
        },
        {
          id: 'pricing',
          question: '¿Cuáles son los métodos de pago y planes de clases?',
          answer:
            'Ofrecemos planes mensuales adaptados a tu frecuencia de aprendizaje y objetivos. Los pagos se reciben de manera cómoda vía Zelle, Pago Móvil, Transferencia Bancaria, PayPal, Wise o Binance (USDT).',
        },
      ],
    },
    cta: {
      limitedBadge: 'Cupos Limitados Disponibles Este Mes',
      title: '¿Listo para Hablar Inglés con Total Seguridad?',
      subtitle:
        'Reserva tu sesión de diagnóstico gratuita de 20 minutos hoy. Evaluaremos tu nivel actual, identificaremos tus áreas de mejora y trazaremos tu camino hacia la fluidez en el idioma más comercial del mundo.',
      bookBtn: 'Reservar Mi Primera Clase',
      chatBtn: 'Conversar por WhatsApp',
      benefit1: 'Diagnóstico Gratuito de 20 min',
      benefit2: 'Sin Contratos de Permanencia',
      benefit3: 'Plan 100% Personalizado',
    },
    modal: {
      title: 'Reservar Clase de Diagnóstico Gratuita',
      subtitle: 'Evaluación de Nivel de 20 Minutos • Sin Compromiso',
      nameLabel: 'Nombre Completo *',
      emailLabel: 'Correo Electrónico *',
      phoneLabel: 'WhatsApp / Teléfono *',
      levelLabel: 'Nivel Actual',
      goalLabel: 'Objetivo Principal',
      scheduleLabel: 'Horario Preferido (Lunes a Domingo)',
      notesLabel: '¿Algo específico en lo que quieras enfocarte? (Opcional)',
      notesPlaceholder: 'Ej: Preparación de entrevista en 3 semanas, mejorar pronunciación...',
      submitBtn: 'Confirmar Clase Gratis por WhatsApp',
      privacyNote: 'Tu información es 100% confidencial. Respuesta rápida por WhatsApp (+58 414 597 3481).',
      successTitle: '¡Excelente!',
      successMsg:
        'Abriendo WhatsApp para comunicarte directamente con Ariam. Si el chat no abrió automáticamente, presiona el botón:',
      openWhatsAppBtn: 'Abrir Chat de WhatsApp',
      levels: [
        'A0 - Principiante Absoluto',
        'A1 - Básico (Bases Iniciales)',
        'A2 - Elemental (Diálogo Básico)',
        'Intermedio (Busco Fluidez Real)',
        'Profesional (Inglés Comercial & Trabajo)',
      ],
      goals: [
        'Fluidez & Conversación Espontánea',
        'Inglés Comercial & de Negocios',
        'Entrevistas de Trabajo & Empleo',
        'Bases y Gramática Práctica (A1-A2)',
        'Empezar desde Cero',
      ],
      schedules: [
        'Lunes a Viernes - Mañanas (8:00am - 12:00pm)',
        'Lunes a Viernes - Tardes (1:00pm - 5:00pm)',
        'Lunes a Viernes - Noches (6:00pm - 9:00pm)',
        'Fines de Semana (Sábados y Domingos)',
        'Horario Personalizado / Acordar por WhatsApp',
      ],
    },
    footer: {
      bio: 'Ayudando a profesionales, estudiantes y aprendices de todo el mundo a dominar el inglés con fluidez, precisión y confianza natural.',
      acceptingBadge: 'Cupos Disponibles',
      modalityText: '100% Online',
      navTitle: 'Navegación',
      connectTitle: 'Contacto & Redes',
      connectDesc: '¿Listo para llevar tu inglés al siguiente nivel? Consultas directas y reservas personalizadas:',
      backToTop: 'Volver Arriba',
      rights: 'Todos los derechos reservados.',
    },
    floatingWhatsApp: {
      tooltip: 'Escríbele a Ariam (+58 414 597 3481)',
    },
  },
};
