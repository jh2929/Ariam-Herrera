import type { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'private-lessons',
    title: 'Private 1-on-1 Coaching',
    subtitle: 'Tailored 100% to your pace, schedule, and learning style.',
    description:
      'High-impact individualized sessions designed around your specific career, personal goals, and natural fluency with real-time feedback and customized digital guidance.',
    iconName: 'UserCheck',
    tags: ['Personalized', 'All Levels', 'Fast Progress'],
    features: [
      'Diagnostic assessment & custom roadmap',
      'Monday to Sunday flexible scheduling',
      'Session notes, vocabulary exercises & audio guides',
      'Continuous personalized progress evaluation',
    ],
    level: 'A1 - A2 & Fluidez',
    isPopular: true,
  },
  {
    id: 'conversation-practice',
    title: 'Conversation & Natural Fluency',
    subtitle: 'Overcome fear, eliminate mental translation, and master real idioms.',
    description:
      'Dynamic discussion-driven classes focused on pronunciation, spontaneous rhythm, vocabulary expansion, and communicating with the world in the most commercial language.',
    iconName: 'MessageSquare',
    tags: ['Fluency', 'Pronunciation', 'Confidence'],
    features: [
      'Contemporary debate & real-world situational topics',
      'Accent reduction and phonetics coaching',
      'Idioms, phrasal verbs & colloquial expressions',
      '80% student talk time for fast confidence',
    ],
    level: 'Fluidez Conversacional',
    isPopular: false,
  },
  {
    id: 'business-and-exams',
    title: 'Business & Commercial English',
    subtitle: 'Excel in job interviews, work meetings, and international communication.',
    description:
      'Targeted coaching for developers, entrepreneurs, and professionals needing crisp workplace communication, interview readiness, and commercial fluency.',
    iconName: 'Briefcase',
    tags: ['Career Growth', 'Commercial English', 'Interviews'],
    features: [
      'Job interview simulations & resume / portfolio review',
      'Commercial dialogue & workplace scenario practice',
      'Presentations & meeting communication skills',
      'Professional emails & cross-cultural communication',
    ],
    level: 'Inglés Comercial',
    isPopular: false,
  },
];
