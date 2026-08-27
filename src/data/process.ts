import type { ProcessItem } from '../types';

export const processData: ProcessItem[] = [
  {
    step: '01',
    title: 'Discover & Assess',
    subtitle: 'Free Initial Diagnostic',
    description:
      'We evaluate your current CEFR level, identify core friction points (vocabulary gaps, pronunciation or anxiety), and understand your exact personal or professional target.',
    keyDeliverable: 'Level Diagnostic & Needs Analysis',
    iconName: 'SearchCheck',
  },
  {
    step: '02',
    title: 'Tailored Plan',
    subtitle: 'Customized Curriculum',
    description:
      'I build a modular learning roadmap with actionable milestones, selected materials, and a frequency tailored to your weekly availability and deadline.',
    keyDeliverable: 'Personalized Roadmap & Resource Kit',
    iconName: 'Compass',
  },
  {
    step: '03',
    title: 'Dynamic Practice',
    subtitle: 'Active Communication',
    description:
      'Engage in high-energy interactive sessions where you speak from day one. You receive immediate phonetics corrections and structured conversational drills.',
    keyDeliverable: 'Live Sessions & Structured Feedback',
    iconName: 'Zap',
  },
  {
    step: '04',
    title: 'Fluency & Achieve',
    subtitle: 'Measurable Outcomes',
    description:
      'Track your progress through objective milestone evaluations, unlock confident spontaneous communication, and succeed in your interviews, exams, or meetings.',
    keyDeliverable: 'Fluency Mastery & Certification',
    iconName: 'Trophy',
  },
];
